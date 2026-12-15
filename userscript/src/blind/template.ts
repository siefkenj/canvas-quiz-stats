/**
 * The assignment's blank exam (Gradescope's template), as a PDF to attach to a blinded PDF with the
 * grading: the printed questions without any student's writing, for whoever grades from it. Made
 * from the template's page images (the outline's `template.pages`), as Gradescope shows them.
 */
import { PdfWriter, type PdfAttachment } from "./pdf";
import { jpegInfo, stripJpegMetadata } from "./jpeg";
import { mapLimit, redrawn, type BlindClient } from "./blind";
import type { GsTemplatePage } from "../outline/types";

export const TEMPLATE_ATTACHMENT_NAME = "template.pdf";

/** A US letter page's width, in points: each page is as wide (its height in proportion). */
const PAGE_WIDTH = 612;

/** The blank exam's pages, in order, with their images as Gradescope has them. */
export interface TemplateImages {
    pages: GsTemplatePage[];
    images: Uint8Array[];
}

/** The blank exam's pages (`pages`) and their images, in order. */
export async function templateImages(client: Pick<BlindClient, "image">, pages: GsTemplatePage[], signal?: AbortSignal): Promise<TemplateImages> {
    const sorted = [...pages].sort((a, b) => a.number - b.number);
    return { pages: sorted, images: await mapLimit(sorted, 4, (p) => client.image(p.url, signal)) };
}

/** The blank exam (its pages, `template`) as a PDF, in order. Its images are JPEGs as Gradescope has them (without their metadata), or drawn again as JPEGs. */
export async function templatePdf({ pages: sorted, images }: TemplateImages): Promise<Uint8Array> {
    const pdf = new PdfWriter();
    for (const [k, page] of sorted.entries()) {
        const jpeg = stripJpegMetadata(images[k]) ?? (await redrawn(images[k], () => null));
        const info = jpegInfo(jpeg);
        if (!info) {
            throw new Error(`The template's page ${page.number} is not an image the PDF can hold.`);
        }
        pdf.addJpegPage(jpeg, info, PAGE_WIDTH, (PAGE_WIDTH * page.height) / page.width);
    }
    return new Uint8Array(await pdf.finish().arrayBuffer());
}

export function templateAttachment(data: Uint8Array): PdfAttachment {
    return { name: TEMPLATE_ATTACHMENT_NAME, data, type: "application/pdf", description: "The assignment's blank exam (Gradescope's template): the printed questions, without any student's writing" };
}
