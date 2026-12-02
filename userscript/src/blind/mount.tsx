/**
 * Add the "Blinded PDF" button to Gradescope's "Manage Submissions" page.
 *
 * Like the Rubric JSON tool (see ../rubric/mount.tsx), it is rendered into a shadow root attached
 * to <body>, with the rubric tool's styles and a few of its own.
 */
import React from "react";
import { createRoot, type Root } from "react-dom/client";
import rubricCss from "../rubric/rubric-tool.css?inline";
import css from "./blind-tool.css?inline";
import { styleShadowRoot } from "../shadow-styles";
import { BlindClient, readSubmissionsPage } from "./blind";
import { BlindTool } from "./BlindTool";

const HOST_ID = "canvas-quiz-stats-blind-tool";

/** The course and assignment of a "Manage Submissions" URL, or null for any other page. */
export function submissionsRoute(pathname: string) {
    const m = pathname.match(/^\/courses\/(\d+)\/assignments\/(\d+)\/submissions\/?$/);
    return m ? { courseId: Number(m[1]), assignmentId: Number(m[2]) } : null;
}

let mounted: { root: Root; host: HTMLElement; path: string } | null = null;

/** Show the tool if the current page is "Manage Submissions"; remove it otherwise. */
export function updateBlindTool(options: { fetch?: typeof fetch } = {}) {
    const route = submissionsRoute(window.location.pathname);
    if (mounted && mounted.path !== window.location.pathname) {
        mounted.root.unmount();
        mounted.host.remove();
        mounted = null;
    }
    if (!route || mounted || !document.body) {
        return;
    }
    const page = readSubmissionsPage(document);
    if (!page) {
        return; // not the instructors' page, or not loaded
    }

    const host = document.createElement("div");
    host.id = HOST_ID;
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    styleShadowRoot(shadow, rubricCss + css);
    const container = document.createElement("div");
    shadow.appendChild(container);

    const client = new BlindClient({ origin: window.location.origin, submissionPath: page.submissionPath, fetch: options.fetch });
    // For reading the outline and rubric to attach (only read: the token goes with every request).
    const csrfToken = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? "";
    const gradescope = { origin: window.location.origin, courseId: route.courseId, csrfToken, fetch: options.fetch };
    const root = createRoot(container);
    root.render(<BlindTool client={client} page={page} gradescope={gradescope} />);
    mounted = { root, host, path: window.location.pathname };
}
