"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, CircleAlert, Clipboard, FileText, LoaderCircle, LockKeyhole, Sparkles, Upload, X } from "lucide-react";
import type { Analysis } from "@/lib/analyzer";

const sampleResume = `PROJECTS
Queue analytics dashboard — Built a React and TypeScript dashboard with reusable components, filtering, and responsive layouts. Integrated REST APIs and handled loading and error states.
Document intelligence prototype — Built a Python text-processing pipeline with pandas and NumPy. Evaluated extraction quality against a manually reviewed sample.
Hotel management system — Implemented Spring Boot REST endpoints, MySQL persistence, and role-based admin workflows.

SKILLS
TypeScript, JavaScript, React, Next.js, Python, Java, Spring Boot, SQL, MySQL, REST APIs, Git, Docker`;

const sampleJob = `Software Engineering Intern
What you'll do:
- Build and maintain user-facing features using TypeScript and React.
- Design and integrate REST APIs and work with relational databases.
- Write readable, tested code and participate in code reviews.
- Debug issues and communicate technical trade-offs.

Required:
- Strong programming fundamentals and JavaScript or TypeScript.
- Experience building projects with React.
- Familiarity with APIs, SQL, Git, and testing.

Preferred:
- Exposure to Next.js, Python, Docker, and cloud deployment.
- Clear written communication and ownership of project work.`;

export function Analyzer() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function importTextFile(file?: File) {
    if (!file) return;
    if (!/\\.(txt|md)$/i.test(file.name)) { setError("Import a .txt or .md resume for now, or paste the text directly."); return; }
    if (file.size > 250000) { setError("Keep text files under 250 KB."); return; }
    setResumeText(await file.text());
    setFileName(file.name);
    setAnalysis(null);
    setError("");
  }

  async function runAnalysis() {
    setError("");
    setAnalysis(null);
    setLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jobDescription }),
      });
      const data = await response.json();
      if (!response.ok || !data.analysis) throw new Error(data.error || "Analysis failed.");
      setAnalysis(data.analysis as Analysis);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Please retry.");
    } finally { setLoading(false); }
  }

  function loadSample() { setResumeText(sampleResume); setJobDescription(sampleJob); setFileName("sample-resume.txt"); setAnalysis(null); setError(""); }
  function clearAll() { setResumeText(""); setJobDescription(""); setFileName(""); setAnalysis(null); setError(""); if (fileRef.current) fileRef.current.value = ""; }

  const supported = analysis?.evidence.filter((item) => item.status === "supported").length ?? 0;
  const partial = analysis?.evidence.filter((item) => item.status === "partial").length ?? 0;
  const missing = analysis?.evidence.filter((item) => item.status === "missing").length ?? 0;

  return <main className="shell">
    <header className="topbar">
      <a className="wordmark" href="/"><span className="mark">r.</span><span>recruise</span></a>
      <div className="topbar-right"><span className="top-note"><i className="status-dot" /> EVIDENCE-FIRST CAREER WORKSPACE</span><a className="source-link" href="https://github.com/sanjivaniiraj/Recruise-AI" target="_blank" rel="noreferrer">Source <ArrowUpRight size={14}/></a></div>
    </header>
    <section className="intro">
      <div className="intro-kicker"><span>01</span> / CAREER DOCUMENT INTELLIGENCE</div>
      <div className="intro-grid"><h1>Make your experience<br/><em>easy to believe.</em></h1><div className="intro-aside"><p>Compare what a role asks for with what your resume actually demonstrates. Every finding should point back to evidence — not a mystery score.</p><div className="intro-rule"><span>BUILT AROUND PROOF</span><span>NOT PROMISES ↗</span></div></div></div>
    </section>
    <section className="workspace">
      <div className="workspace-head"><div><span className="eyebrow">THE INPUTS</span><h2>Start with the documents.</h2></div><button className="sample-button" onClick={loadSample}>Load example <ArrowDown size={14}/></button></div>
      <div className="document-grid">
        <section className="document-panel">
          <div className="panel-head"><div><span className="panel-index">A</span><div><h3>Your resume</h3><p>Paste the text you want reviewed</p></div></div><button className="icon-button" onClick={() => fileRef.current?.click()} aria-label="Import text file"><Upload size={16}/></button></div>
          <input ref={fileRef} className="hidden-input" type="file" accept=".txt,.md,text/plain,text/markdown" onChange={(e) => importTextFile(e.target.files?.[0])}/>
          <textarea value={resumeText} onChange={(e) => {setResumeText(e.target.value);setFileName("");setAnalysis(null);}} placeholder="Paste your resume here — projects, experience, education, and skills..." aria-label="Resume text" maxLength={20000}/>
          <div className="panel-foot"><span>{fileName ? <><FileText size={12}/> {fileName}</> : "TEXT ONLY · UP TO 20,000 CHARACTERS"}</span><span>{resumeText.length.toLocaleString()} / 20,000</span></div>
        </section>
        <section className="document-panel">
          <div className="panel-head"><div><span className="panel-index">B</span><div><h3>Target role</h3><p>Paste the complete job description</p></div></div><span className="required-tag">REQUIRED</span></div>
          <textarea value={jobDescription} onChange={(e) => {setJobDescription(e.target.value);setAnalysis(null);}} placeholder="Paste the job description here — responsibilities, requirements, and preferred qualifications..." aria-label="Job description" maxLength={12000}/>
          <div className="panel-foot"><span>JOB DESCRIPTION · UP TO 12,000 CHARACTERS</span><span>{jobDescription.length.toLocaleString()} / 12,000</span></div>
        </section>
      </div>
      <div className="run-row"><div className="privacy-note"><LockKeyhole size={14}/><span>Not saved. Text is sent to the AI provider only when you run an analysis.</span></div><button className="run-button" onClick={runAnalysis} disabled={loading || resumeText.trim().length < 100 || jobDescription.trim().length < 100}>{loading ? <><LoaderCircle className="spin" size={16}/> Reviewing evidence</> : <><Sparkles size={15}/> Review my evidence <ArrowUpRight size={15}/></>}</button></div>
      {error && <div className="error-banner" role="alert"><CircleAlert size={16}/>{error}<button onClick={() => setError("")} aria-label="Dismiss error"><X size={14}/></button></div>}
    </section>

    {loading && <section className="loading-state"><div className="loader-mark"><Sparkles size={22}/></div><p>Reading the role requirements against your resume.</p><span>Checking evidence, not guessing a score.</span></section>}

    {analysis && <section className="report" aria-live="polite">
      <div className="report-header"><div><span className="eyebrow">02 / YOUR REVIEW</span><h2>The evidence, laid out.</h2></div><button className="clear-button" onClick={clearAll}><X size={14}/> Clear documents</button></div>
      <div className="summary-card"><div className="summary-label">ROLE IN PLAIN ENGLISH <span>{analysis.senioritySignal.replace("-", " ").toUpperCase()}</span></div><p>{analysis.roleSummary}</p></div>
      <div className="report-stats"><div><strong>{supported.toString().padStart(2,"0")}</strong><span>SUPPORTED</span></div><div><strong>{partial.toString().padStart(2,"0")}</strong><span>PARTIAL</span></div><div><strong>{missing.toString().padStart(2,"0")}</strong><span>NOT SHOWN</span></div><p>Evidence states, not a candidate score or hiring prediction.</p></div>
      <div className="section-title"><div><span className="eyebrow">REQUIREMENT-BY-REQUIREMENT</span><h3>What your resume demonstrates</h3></div><span className="count-label">{analysis.evidence.length} ITEMS REVIEWED</span></div>
      <div className="evidence-list">{analysis.evidence.map((item,index) => <article className="evidence-item" key={item.requirement+index}><div className="evidence-number">{String(index+1).padStart(2,"0")}</div><div className="evidence-main"><div className="evidence-title"><h4>{item.requirement}</h4><span className={"importance "+item.importance}>{item.importance}</span></div><p>{item.explanation}</p>{item.evidenceQuote && <blockquote>“{item.evidenceQuote}”</blockquote>}</div><span className={"state state-"+item.status}>{item.status==="supported"?"Supported":item.status==="partial"?"Partial":"Not shown"}</span></article>)}</div>
      <div className="insight-columns">
        <section className="insight-panel"><span className="eyebrow">WHAT ALREADY WORKS</span><h3>Strengths to make visible</h3>{analysis.strengths.length ? analysis.strengths.map((item,index)=><div className="insight-row" key={index}><Check size={15}/><div><b>{item.title}</b>{item.evidenceQuote && <blockquote>“{item.evidenceQuote}”</blockquote>}<p>{item.whyItMatters}</p></div></div>):<p className="empty-copy">No strengths could be tied to a direct resume quote yet.</p>}</section>
        <section className="insight-panel gaps-panel"><span className="eyebrow">WHAT NEEDS WORK</span><h3>Gaps & unclear areas</h3>{analysis.gaps.length ? analysis.gaps.map((item,index)=><div className="gap-row" key={index}><b>{item.title}</b><p>{item.explanation}</p><small>NEXT STEP · {item.nextStep}</small></div>):<p className="empty-copy">No material gaps were identified from the supplied text.</p>}</section>
      </div>
      <section className="recommendations"><div><span className="eyebrow">03 / PRACTICAL NEXT STEPS</span><h3>Improve the application, honestly.</h3><p>Prioritised actions based on the evidence above.</p></div><div className="recommendation-list">{analysis.recommendations.map((item,index)=><article key={index}><span className={"priority priority-"+item.priority}>{item.priority}</span><div><b>{item.action}</b><p>{item.reason}</p></div></article>)}</div></section>
      {analysis.interviewPrompts.length>0 && <section className="interview-section"><span className="eyebrow">PREPARE TO EXPLAIN YOUR WORK</span><h3>Questions worth practising</h3><ol>{analysis.interviewPrompts.map((item,index)=><li key={index}><span>{String(index+1).padStart(2,"0")}</span>{item}</li>)}</ol></section>}
      {analysis.limitations.length>0 && <details className="limitations"><summary><ChevronDown size={15}/> What this review cannot know</summary><ul>{analysis.limitations.map((item,index)=><li key={index}>{item}</li>)}</ul></details>}
      <div className="report-footer"><span>AI-GENERATED REVIEW · VERIFY EVERY CLAIM BEFORE EDITING YOUR RESUME</span><button onClick={() => navigator.clipboard.writeText(JSON.stringify(analysis,null,2))}><Clipboard size={13}/> Copy report data</button></div>
    </section>}
    <footer className="footer"><div className="footer-brand"><span className="mark">r.</span><span>recruise</span></div><p>Good applications are built on real evidence.</p><a href="https://github.com/sanjivaniiraj/Recruise-AI" target="_blank" rel="noreferrer">Open source <ArrowUpRight size={13}/></a></footer>
  </main>;
}