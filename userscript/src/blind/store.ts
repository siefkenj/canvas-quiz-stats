/**
 * Blinded submissions' pages, kept in the browser (IndexedDB) as a blinded PDF is made, while the
 * dialog is open: so that a build that stops (cancelled, failed) goes on where it was, so that
 * downloading again or another range uses them too, and so that a big PDF waits on disk rather
 * than in memory (the browser keeps what IndexedDB holds in files, and the PDF is put together
 * from them).
 *
 * Only blinded pages are kept: never a page with the name on it. They are forgotten when the
 * dialog closes; any left by a tab closed with it open, when it opens again, or after `KEEP_DAYS`.
 */
import type { PageStore, StoredPage } from "./blind";

const DB_NAME = "canvas-quiz-stats-blind";
const DB_VERSION = 1;
const SUBMISSIONS = "submissions";
/** How long pages left by a tab closed with the dialog open last. */
export const KEEP_DAYS = 7;

interface Row {
    assignment: number;
    submission: number;
    signature: string;
    pages: StoredPage[];
    bytes: number;
    /** When it was kept (ms since 1970). */
    saved: number;
}

/** The result of `request`, once it has one. */
function done<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

/** Once the transaction `tx` is over (all its writes made). */
function finished(tx: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new Error("The browser stopped keeping the pages."));
    });
}

let opened: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
    opened ??= new Promise<IDBDatabase>((resolve, reject) => {
        if (typeof indexedDB === "undefined") {
            reject(new Error("This browser can't keep pages (no IndexedDB)."));
            return;
        }
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
            request.result.createObjectStore(SUBMISSIONS, { keyPath: ["assignment", "submission"] });
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
        request.onblocked = () => reject(new Error("The browser's kept pages are in use by another tab."));
    }).catch((e) => {
        opened = null;
        throw e;
    });
    return opened;
}

/** Assignment `assignment`'s kept pages. */
export class IdbPageStore implements PageStore {
    constructor(private readonly assignment: number) {}

    async get(submission: number, signature: string): Promise<StoredPage[] | null> {
        const db = await openDb();
        const row = (await done(db.transaction(SUBMISSIONS).objectStore(SUBMISSIONS).get([this.assignment, submission]))) as Row | undefined;
        return row && row.signature === signature ? row.pages : null;
    }

    async put(submission: number, signature: string, pages: StoredPage[]): Promise<StoredPage[]> {
        const db = await openDb();
        const tx = db.transaction(SUBMISSIONS, "readwrite");
        const row: Row = { assignment: this.assignment, submission, signature, pages, bytes: pages.reduce((n, p) => n + p.jpeg.size, 0), saved: Date.now() };
        tx.objectStore(SUBMISSIONS).put(row);
        await finished(tx);
        // Read back: the browser's copies, which it keeps on disk, not the ones in memory.
        return (await this.get(submission, signature)) ?? pages;
    }

    /** Forget the assignment's kept pages. */
    async clear() {
        const db = await openDb();
        const tx = db.transaction(SUBMISSIONS, "readwrite");
        tx.objectStore(SUBMISSIONS).delete(IDBKeyRange.bound([this.assignment, -Infinity], [this.assignment, Infinity]));
        await finished(tx);
    }

    /** Forget every assignment's pages kept longer than `KEEP_DAYS`. */
    static async forgetOld(now = Date.now()) {
        const db = await openDb();
        const tx = db.transaction(SUBMISSIONS, "readwrite");
        const request = tx.objectStore(SUBMISSIONS).openCursor();
        request.onsuccess = () => {
            const cursor = request.result;
            if (cursor) {
                if (now - (cursor.value as Row).saved > KEEP_DAYS * 864e5) {
                    cursor.delete();
                }
                cursor.continue();
            }
        };
        await finished(tx);
    }
}
