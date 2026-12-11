import { describe, expect, it } from "vitest";
import { isTimeoutPage } from "../src/gradescope-bridge";

describe("isTimeoutPage", () => {
    it("recognizes Gradescope's LTI timeout page", () => {
        expect(isTimeoutPage("https://www.gradescope.ca/?reason=timeout&lti_timeout=true")).toBe(true);
        expect(isTimeoutPage("https://www.gradescope.ca/?lti_timeout=true")).toBe(true);
    });
    it("leaves other pages alone", () => {
        expect(isTimeoutPage("https://www.gradescope.ca/courses/17541/assignments/84276/grade")).toBe(false);
        expect(isTimeoutPage("https://www.gradescope.ca/")).toBe(false);
        expect(isTimeoutPage("not a url")).toBe(false);
    });
});
