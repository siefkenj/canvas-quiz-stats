/**
 * A minimal PDF writer for pages that are each one JPEG image, filling the page, with bookmarks.
 * The JPEGs go in as they are (a PDF can hold a JPEG as it is: `/DCTDecode`). Pages are written as
 * they are added, as Blobs, so that a large PDF need not be held in memory; the page tree,
 * bookmarks, attached files, and cross-reference table are written at the end. No document
 * information (author, dates, producer) is written.
 */
import type { JpegInfo } from "./jpeg";

/** Object numbers fixed in advance: the catalog, the page tree, the bookmarks. */
const CATALOG = 1;
const PAGES = 2;
const OUTLINES = 3;

/** A PDF text string, as UTF-16 in hex (any characters, nothing to escape). */
function pdfText(s: string) {
    let hex = "FEFF";
    for (let k = 0; k < s.length; k++) {
        hex += s.charCodeAt(k).toString(16).toUpperCase().padStart(4, "0");
    }
    return `<${hex}>`;
}

/** A PDF string of ASCII text, as a literal: `(text)`, its parentheses and backslashes escaped. */
const pdfAscii = (s: string) => `(${s.replace(/[\\()]/g, (c) => `\\${c}`)})`;

/** A PDF name of a media type: "application/json" is `/application#2Fjson`. */
const pdfName = (s: string) => "/" + s.replace(/[^A-Za-z0-9.+-]/g, (c) => `#${c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`);

/** A file to attach to the PDF. */
export interface PdfAttachment {
    /** Its file name (ASCII). */
    name: string;
    data: string | Uint8Array;
    /** Its media type, e.g. "application/json". */
    type: string;
    /** What it is, for PDF readers' attachment lists. */
    description?: string;
}

/** A number for a PDF: at most two decimals. */
const num = (n: number) => String(Math.round(n * 100) / 100);

const COLOR_SPACE: Record<number, string> = { 1: "/DeviceGray", 3: "/DeviceRGB", 4: "/DeviceCMYK" };

export class PdfWriter {
    private readonly parts: Blob[] = [];
    private size = 0;
    /** Where each object starts, by its number. */
    private readonly offsets: number[] = [];
    private nextObject = OUTLINES + 1;
    /** Each page's object number. */
    private readonly pages: number[] = [];
    private readonly bookmarks: { title: string; page: number }[] = [];
    private readonly attachments: PdfAttachment[] = [];

    constructor() {
        // The second line's bytes above 127 mark the file as binary.
        this.write(new Uint8Array([...new TextEncoder().encode("%PDF-1.7\n%"), 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
    }

    /** The number of pages so far. */
    get pageCount() {
        return this.pages.length;
    }

    /** The size of the PDF so far, in bytes. */
    get byteLength() {
        return this.size;
    }

    // Not by `instanceof`: in Greasemonkey, arrays and Blobs (from the page's fetch, or IndexedDB)
    // can be the page's, not this script's.
    private write(data: string | Uint8Array | Blob) {
        const blob = typeof data === "string" ? new Blob([new TextEncoder().encode(data)]) : ArrayBuffer.isView(data) ? new Blob([data as Uint8Array<ArrayBuffer>]) : data;
        this.parts.push(blob);
        this.size += blob.size;
    }

    /** Write object `n`: `dict`, and its stream `stream`, if any. */
    private object(n: number, dict: string, stream?: Uint8Array | Blob) {
        this.offsets[n] = this.size;
        if (stream === undefined) {
            this.write(`${n} 0 obj\n${dict}\nendobj\n`);
            return;
        }
        this.write(`${n} 0 obj\n${dict}\nstream\n`);
        this.write(stream);
        this.write("\nendstream\nendobj\n");
    }

    /**
     * Add a page that is the JPEG `jpeg` (of size and components `info`), `width` by `height`
     * points. Returns the page's index, from 0.
     */
    addJpegPage(jpeg: Uint8Array | Blob, info: JpegInfo, width: number, height: number): number {
        const colorSpace = COLOR_SPACE[info.components];
        if (!colorSpace) {
            throw new Error(`A JPEG with ${info.components} color components can't go in the PDF.`);
        }
        const length = ArrayBuffer.isView(jpeg) ? jpeg.length : jpeg.size;
        const image = this.nextObject++;
        const content = this.nextObject++;
        const page = this.nextObject++;
        // An Adobe CMYK JPEG stores its colors inverted.
        const decode = info.components === 4 ? " /Decode [1 0 1 0 1 0 1 0]" : "";
        this.object(
            image,
            `<< /Type /XObject /Subtype /Image /Width ${info.width} /Height ${info.height} /ColorSpace ${colorSpace} /BitsPerComponent 8${decode} /Filter /DCTDecode /Length ${length} >>`,
            jpeg
        );
        const draw = new TextEncoder().encode(`q ${num(width)} 0 0 ${num(height)} 0 0 cm /Im Do Q`);
        this.object(content, `<< /Length ${draw.length} >>`, draw);
        this.object(
            page,
            `<< /Type /Page /Parent ${PAGES} 0 R /MediaBox [0 0 ${num(width)} ${num(height)}] /Resources << /XObject << /Im ${image} 0 R >> >> /Contents ${content} 0 R >>`
        );
        this.pages.push(page);
        return this.pages.length - 1;
    }

    /** Add a bookmark `title` that goes to page `page` (an index from `addJpegPage`). */
    bookmark(title: string, page: number) {
        this.bookmarks.push({ title, page });
    }

    /** Attach a file to the PDF (as an embedded file, which PDF readers list as an attachment). */
    attach(file: PdfAttachment) {
        if (!/^[\x20-\x7e]+$/.test(file.name)) {
            throw new Error(`An attachment's name must be ASCII: ${file.name}`);
        }
        this.attachments.push(file);
    }

    /** Write the attachments; the catalog's `/Names` entry for them, if any. */
    private writeAttachments(): string {
        if (!this.attachments.length) {
            return "";
        }
        // A name tree's names are in order.
        const files = [...this.attachments].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
        const specs = files.map((f) => {
            const data = typeof f.data === "string" ? new TextEncoder().encode(f.data) : f.data;
            const stream = this.nextObject++;
            const spec = this.nextObject++;
            this.object(stream, `<< /Type /EmbeddedFile /Subtype ${pdfName(f.type)} /Length ${data.length} /Params << /Size ${data.length} >> >>`, data);
            const description = f.description ? ` /Desc ${pdfText(f.description)}` : "";
            this.object(spec, `<< /Type /Filespec /F ${pdfAscii(f.name)} /UF ${pdfText(f.name)} /EF << /F ${stream} 0 R /UF ${stream} 0 R >>${description} /AFRelationship /Data >>`);
            return { name: f.name, spec };
        });
        return ` /Names << /EmbeddedFiles << /Names [${specs.map((f) => `${pdfAscii(f.name)} ${f.spec} 0 R`).join(" ")}] >> >>`;
    }

    /** The finished PDF. */
    finish(): Blob {
        const names = this.writeAttachments();
        const marks = this.bookmarks.map((b) => ({ ...b, n: this.nextObject++ }));
        marks.forEach((b, k) => {
            const prev = k > 0 ? ` /Prev ${marks[k - 1].n} 0 R` : "";
            const next = k + 1 < marks.length ? ` /Next ${marks[k + 1].n} 0 R` : "";
            this.object(b.n, `<< /Title ${pdfText(b.title)} /Parent ${OUTLINES} 0 R${prev}${next} /Dest [${this.pages[b.page]} 0 R /Fit] >>`);
        });
        this.object(
            OUTLINES,
            marks.length ? `<< /Type /Outlines /First ${marks[0].n} 0 R /Last ${marks[marks.length - 1].n} 0 R /Count ${marks.length} >>` : "<< /Type /Outlines /Count 0 >>"
        );
        this.object(PAGES, `<< /Type /Pages /Kids [${this.pages.map((p) => `${p} 0 R`).join(" ")}] /Count ${this.pages.length} >>`);
        this.object(CATALOG, `<< /Type /Catalog /Pages ${PAGES} 0 R /Outlines ${OUTLINES} 0 R${names}${marks.length ? " /PageMode /UseOutlines" : ""} >>`);

        const xref = this.size;
        const count = this.nextObject;
        let table = `xref\n0 ${count}\n0000000000 65535 f \n`;
        for (let n = 1; n < count; n++) {
            table += `${String(this.offsets[n]).padStart(10, "0")} 00000 n \n`;
        }
        this.write(`${table}trailer\n<< /Size ${count} /Root ${CATALOG} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
        return new Blob(this.parts, { type: "application/pdf" });
    }
}
