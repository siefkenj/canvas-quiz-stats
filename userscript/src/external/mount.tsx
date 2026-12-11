/**
 * Add the "Upload external grading" button to an assignment's "Grade Submissions" page.
 *
 * Like the Rubric JSON tool (see ../rubric/mount.tsx), it is rendered into a shadow root attached
 * to <body>, with the rubric tool's styles and a few of its own.
 */
import React from "react";
import { createRoot, type Root } from "react-dom/client";
import rubricCss from "../rubric/rubric-tool.css?inline";
import css from "./external-tool.css?inline";
import { styleShadowRoot } from "../shadow-styles";
import { ExternalClient } from "./api";
import { ExternalTool } from "./ExternalTool";

const HOST_ID = "canvas-quiz-stats-external-tool";

/** The course and assignment of a "Grade Submissions" URL, or null for any other page. */
export function gradeSubmissionsRoute(pathname: string) {
    const m = pathname.match(/^\/courses\/(\d+)\/assignments\/(\d+)\/grade\/?$/);
    return m ? { courseId: Number(m[1]), assignmentId: Number(m[2]) } : null;
}

let mounted: { root: Root; host: HTMLElement; path: string } | null = null;

/** Show the tool if the current page is "Grade Submissions"; remove it otherwise. */
export function updateExternalTool(options: { fetch?: typeof fetch } = {}) {
    const route = gradeSubmissionsRoute(window.location.pathname);
    if (mounted && mounted.path !== window.location.pathname) {
        mounted.root.unmount();
        mounted.host.remove();
        mounted = null;
    }
    if (!route || mounted || !document.body) {
        return;
    }
    const csrfToken = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content;
    if (!csrfToken) {
        return; // not logged in
    }
    const host = document.createElement("div");
    host.id = HOST_ID;
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    styleShadowRoot(shadow, rubricCss + css);
    const container = document.createElement("div");
    shadow.appendChild(container);
    const client = new ExternalClient({ origin: window.location.origin, ...route, csrfToken, fetch: options.fetch });
    const root = createRoot(container);
    root.render(<ExternalTool client={client} />);
    mounted = { root, host, path: window.location.pathname };
}
