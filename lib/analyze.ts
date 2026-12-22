export type Finding = { label: string; evidence: string };
export type Analysis = {
  score: number;
  skills: { matched: Finding[]; missing: string[] };
  categories: { label: string; score: number; detail: string }[];
  suggestions: string[];
  strengths: string[];
};

const SKILL_GROUPS: Record<string, string[]> = {
  "Programming": ["python", "java", "javascript", "typescript", "c++", "sql"],
  "Frontend": ["react", "next.js", "nextjs", "html", "css", "tailwind", "redux"],
  "Backend": ["node.js", "nodejs", "express", "fastapi", "spring boot", "rest api", "graphql"],
  "AI & Data": ["machine learning", "deep learning", "nlp", "llm", "rag", "langchain", "pytorch", "tensorflow", "pandas", "numpy"],
  "Engineering": ["git", "github", "docker", "kubernetes", "aws", "vercel", "ci/cd", "testing", "system design"],
};

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9+#.\s/-]/g, " ").replace(/\s+/g, " ");

function evidenceFor(resume: string, term: string): string {
  const source = resume.replace(/\s+/g, " ");
  const index = source.toLowerCase().indexOf(term.toLowerCase());
  if (index < 0) return "";
  const start = Math.max(0, index - 48);
  const end = Math.min(source.length, index + term.length + 72);
  return (start > 0 ? "…" : "") + source.slice(start, end).trim() + (end < source.length ? "…" : "");
}

export function analyzeResume(resume: string, job: string): Analysis {
  const r = normalize(resume);
  const j = normalize(job);
  const terms = Object.values(SKILL_GROUPS).flat();
  const required = [...new Set(terms.filter((term) => j.includes(term)))];
  const matched = required.filter((term) => r.includes(term));
  const missing = required.filter((term) => !r.includes(term));
  const matchedFindings = matched.map((term) => ({ label: term, evidence: evidenceFor(resume, term) }));

  const skillScore = required.length ? Math.round((matched.length / required.length) * 100) : 50;
  const jobWords = [...new Set(j.split(" ").filter((word) => word.length > 4))];
  const overlap = jobWords.filter((word) => r.includes(word));
  const languageScore = jobWords.length ? Math.min(100, Math.round((overlap.length / Math.min(jobWords.length, 30)) * 100)) : 50;
  const evidenceScore = matched.length ? Math.min(100, Math.round((matchedFindings.filter((item) => item.evidence.length > 24).length / matched.length) * 100)) : 0;
  const score = Math.round(skillScore * 0.65 + languageScore * 0.2 + evidenceScore * 0.15);

  const categories = [
    { label: "Required skills", score: skillScore, detail: required.length ? `${matched.length} of ${required.length} detected` : "No common skills detected" },
    { label: "Role language", score: languageScore, detail: "Overlap in role-specific wording" },
    { label: "Evidence quality", score: evidenceScore, detail: "Skills supported by surrounding resume context" },
  ];
  const suggestions = [
    ...(missing.length ? [`Address ${missing.slice(0, 3).join(", ")} with a project, course, or honest transferable example.`] : ["Your listed skills cover the detected requirements. Add measurable project outcomes to strengthen the evidence."]),
    "Rewrite two experience bullets using action + technical approach + measurable result.",
    "Move the most relevant project and its technology stack closer to the top of your resume.",
  ];
  const strengths = matched.slice(0, 5).map((term) => `Your resume mentions ${term}.`);
  return { score, skills: { matched: matchedFindings, missing }, categories, suggestions, strengths };
}

export const SAMPLE_RESUME = `Sanjivani Raj
Computer Science student | Software Engineering

PROJECTS
Built a React and TypeScript dashboard with reusable components and responsive CSS.
Developed a Python NLP prototype using pandas and NumPy to analyze text data.
Created REST API services with Node.js and Express; used SQL for persistence.
Used GitHub, Docker, and Vercel for version control, packaging, and deployment.

SKILLS
JavaScript, TypeScript, React, Next.js, Python, SQL, Node.js, Git, Docker, NLP`;

export const SAMPLE_JOB = `Software Engineer Intern
We are looking for a developer with strong JavaScript or TypeScript fundamentals, React and Next.js experience, REST API development, SQL, Git, testing, and problem-solving skills. Familiarity with Python, NLP, Docker, and cloud deployment on AWS or Vercel is a plus. Candidates should communicate clearly and demonstrate ownership through projects.`;