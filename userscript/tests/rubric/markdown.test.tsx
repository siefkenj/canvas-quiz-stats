import { describe, expect, it } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GsMarkdown, latexToText } from "../../src/rubric/markdown";

const html = (text: string) => renderToStaticMarkup(<GsMarkdown text={text} />);

describe("latexToText", () => {
    it.each([
        ["\\{x \\in \\mathbb{Z} : x > 0\\}", "{x ∈ ℤ : x > 0}"],
        ["A \\subseteq B \\Rightarrow B \\not\\subseteq A", "A ⊆ B ⇒ B \\not⊆ A"],
        ["\\frac{a}{b} + \\frac{2m}{3}", "a/b + (2m)/3"],
        ["x^{2} + y^3 - a_{n} + a_{i+1}", "x² + y³ - aₙ + aᵢ₊₁"],
        ["x^{ab}", "x^(ab)"],
        ["\\text{for some } k \\in \\mathbb{Z}", "for some k ∈ ℤ"],
        ["\\left\\{ 1, -1 \\right\\}", "{ 1, -1 }"],
        ["\\mathbb{R} \\setminus \\{0\\}", "ℝ ∖ {0}"],
        ["k'", "k′"],
        ["\\sqrt{2} \\le \\pi", "√(2) ≤ π"],
    ])("%s → %s", (tex, text) => {
        expect(latexToText(tex)).toBe(text);
    });
});

describe("GsMarkdown", () => {
    it("renders bold, italics, code and inline math", () => {
        const out = html("**Claim**: *you* show `x` with $$x \\in \\mathbb{Z}$$.");
        expect(out).toContain("<strong>Claim</strong>");
        expect(out).toContain("<em>you</em>");
        expect(out).toContain("<code>x</code>");
        expect(out).toContain('<span class="math typeset" title="LaTeX: x \\in \\mathbb{Z}"><math><mrow><mi>x</mi><mo>∈</mo>');
    });

    it("renders paragraphs, line breaks and lists", () => {
        const out = html("First line\nsecond line\n\n* one $$a$$\n* two\n\nAfter");
        expect(out).toContain("<p>First line<br/>second line</p>");
        expect(out).toContain('<ul><li>one <span class="math typeset"');
        expect(out).toContain("<li>two</li></ul>");
        expect(out).toContain("<p>After</p>");
    });

    it("renders display math and keeps math out of emphasis parsing", () => {
        const out = html("$$$a * b * c$$$ and **bold $$x_1$$ here**");
        expect(out).toContain('<span class="math display typeset"');
        expect(out).toContain('<math display="block"');
        expect(out).toMatch(/<strong>bold <span class="math typeset"[^>]*><math><msub><mi>x<\/mi><mn>1<\/mn><\/msub><\/math><\/span> here<\/strong>/);
    });

    it("never produces raw HTML from the text", () => {
        expect(html('<img src=x onerror="alert(1)">')).toContain("&lt;img");
        // (Temml writes the space in \\text as a no-break space.)
        expect(html("$$\\text{<img src=x>}$$")).toMatch(/<mtext>&lt;img.src=x&gt;<\/mtext>/);
        expect(html("$$\\href{javascript:alert(1)}{x}$$")).not.toContain("href=");
    });

    it("shows LaTeX it can't read as Unicode text", () => {
        expect(html("$$\\frac{1}{4$$")).toContain('<span class="math unread" title="LaTeX (not read): \\frac{1}{4">');
    });

    it("unescapes \\$", () => {
        expect(html("costs \\$5")).toContain("costs $5");
    });
});
