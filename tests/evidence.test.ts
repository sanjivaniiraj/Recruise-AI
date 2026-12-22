import { describe, expect, it } from "vitest";
import { verifyEvidence, type Analysis } from "../lib/analyzer";

const fixture: Analysis = {
  roleSummary: "Build web products and contribute to a software engineering team.",
  senioritySignal: "intern",
  evidence: [
    { requirement:"React", importance:"must-have", status:"supported", evidenceQuote:"Built a React dashboard.", explanation:"The resume directly describes a React project." },
    { requirement:"Kubernetes", importance:"preferred", status:"supported", evidenceQuote:"Experienced with Kubernetes.", explanation:"The model claims direct experience." },
  ],
  strengths: [
    { title:"Frontend project", evidenceQuote:"Built a React dashboard.", whyItMatters:"It demonstrates relevant frontend implementation." },
    { title:"Cloud tooling", evidenceQuote:"I deployed on Cloud Nine.", whyItMatters:"The model has supplied a quote." },
  ],
  gaps:[],
  recommendations:[
    { action:"Add measurable outcomes to the project description.", reason:"This makes the scope and impact easier to assess.", priority:"high" },
    { action:"Describe the API integration you implemented.", reason:"The role asks for practical API experience.", priority:"medium" },
  ],
  interviewPrompts:[],
  limitations:[],
};

describe("verifyEvidence", () => {
  it("keeps exact source quotes", () => {
    const result = verifyEvidence(fixture, "Built a React dashboard. Used Git and SQL.");
    expect(result.evidence[0].status).toBe("supported");
    expect(result.evidence[0].evidenceQuote).toBe("Built a React dashboard.");
  });
  it("downgrades invented or untraceable quotes", () => {
    const result = verifyEvidence(fixture, "Built a React dashboard. Used Git and SQL.");
    expect(result.evidence[1].status).toBe("missing");
    expect(result.evidence[1].evidenceQuote).toBeNull();
    expect(result.strengths[1].evidenceQuote).toBeNull();
  });
  it("normalizes whitespace", () => {
    const result = verifyEvidence(fixture, "Built a React\n\ndashboard.");
    expect(result.evidence[0].status).toBe("supported");
    expect(result.evidence[0].evidenceQuote).toBe("Built a React dashboard.");
  });
});