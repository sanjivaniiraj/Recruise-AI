"use client";

import { useMemo, useState } from "react";
import { analyzeResume, SAMPLE_JOB, SAMPLE_RESUME } from "@/lib/analyze";

export default function Home() {
  const [resume, setResume] = useState(SAMPLE_RESUME);
  const [job, setJob] = useState(SAMPLE_JOB);
  const [analyzed, setAnalyzed] = useState(true);
  const result = useMemo(() => analyzeResume(resume, job), [resume, job]);

  function runAnalysis() {
    if (resume.trim().length < 40 || job.trim().length < 40) {
      setAnalyzed(false);
      return;
    }
    setAnalyzed(true);
  }

  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">R</span> recruise<span className="brand-ai">.ai</span></a>
        <div className="nav-right"><span className="privacy"><i /> Private by design</span><a className="nav-link" href="https://github.com/sanjivaniiraj/Recruise-AI" target="_blank" rel="noreferrer">View source ↗</a></div>
      </nav>

      <section className="hero wrap">
        <div className="eyebrow"><span className="eyebrow-line" /> CAREER CLARITY, NOT GUESSWORK</div>
        <h1>Your next move,<br /><em>made clearer.</em></h1>
        <p className="hero-copy">See how your experience lines up with a role. Find the gaps, surface your strengths, and make your next application more intentional.</p>
        <div className="hero-meta"><span>01 / Paste your details</span><span>02 / Review the evidence</span><span>03 / Improve with intent</span></div>
      </section>

      <section className="workspace wrap">
        <div className="section-heading"><div><div className="eyebrow">THE WORKSPACE</div><h2>Let’s look at the fit.</h2></div><span className="local-pill"><i /> Analysis stays in this browser</span></div>
        <div className="input-grid">
          <label className="input-card"><span className="input-label"><b>01</b> YOUR RESUME <small>{resume.length.toLocaleString()} characters</small></span><textarea value={resume} onChange={(e) => { setResume(e.target.value); setAnalyzed(false); }} spellCheck={false} aria-label="Resume text" /></label>
          <label className="input-card"><span className="input-label"><b>02</b> TARGET JOB DESCRIPTION <small>{job.length.toLocaleString()} characters</small></span><textarea value={job} onChange={(e) => { setJob(e.target.value); setAnalyzed(false); }} spellCheck={false} aria-label="Job description" /></label>
        </div>
        <div className="action-row"><button className="analyze-button" onClick={runAnalysis}>Analyze my fit <span>↗</span></button><button className="text-button" onClick={() => { setResume(SAMPLE_RESUME); setJob(SAMPLE_JOB); setAnalyzed(true); }}>Restore sample</button><span className="hint">No account. No upload. No saved text.</span></div>
        {!analyzed && <p className="validation" role="alert">Add at least 40 characters to both fields, then analyze again.</p>}
      </section>

      {analyzed && <section className="results wrap">
        <div className="results-top"><div><div className="eyebrow">YOUR ROLE SNAPSHOT</div><h2>A clearer picture.</h2></div><span className="result-tag">EXPLAINABLE MATCH</span></div>
        <div className="results-grid">
          <article className="score-card"><div className="card-kicker">OVERALL ALIGNMENT</div><div className="score-ring" style={{ "--score": `${result.score * 3.6}deg` } as React.CSSProperties}><div><strong>{result.score}</strong><small>/ 100</small></div></div><h3>{result.score >= 75 ? "Strong alignment" : result.score >= 50 ? "Promising foundation" : "Room to build"}</h3><p>A directional writing signal, not a hiring prediction.</p><div className="score-foot"><span>SKILL + LANGUAGE + EVIDENCE</span><span>65 / 20 / 15</span></div></article>
          <article className="breakdown-card"><div className="card-kicker">WHAT MAKES UP THE SCORE</div>{result.categories.map((item) => <div className="metric" key={item.label}><div className="metric-head"><b>{item.label}</b><strong>{item.score}%</strong></div><div className="track"><span style={{ width: `${item.score}%` }} /></div><small>{item.detail}</small></div>)}</article>
        </div>
        <div className="insight-grid">
          <article className="insight-card"><div className="insight-title"><span className="insight-icon good">✓</span><div><h3>Skills detected</h3><p>Found in your resume text</p></div><b>{result.skills.matched.length.toString().padStart(2, "0")}</b></div>{result.skills.matched.length ? <div className="chips">{result.skills.matched.map((skill) => <span className="chip" key={skill.label} title={skill.evidence}>{skill.label}</span>)}</div> : <p className="empty">No listed skills matched the detected requirements yet.</p>}</article>
          <article className="insight-card"><div className="insight-title"><span className="insight-icon gap">＋</span><div><h3>Potential gaps</h3><p>Requirements not found in the text</p></div><b>{result.skills.missing.length.toString().padStart(2, "0")}</b></div>{result.skills.missing.length ? <div className="chips">{result.skills.missing.map((skill) => <span className="chip chip-gap" key={skill}>{skill}</span>)}</div> : <p className="empty">No missing skills from the built-in skill list.</p>}</article>
        </div>
        <article className="suggestions-card"><div><div className="eyebrow">NEXT BEST MOVES</div><h3>Make the story stronger.</h3><p>Small, honest improvements can make relevant experience easier to see.</p></div><ol>{result.suggestions.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol></article>
        <p className="method-note"><b>How to read this:</b> The score is a transparent heuristic based on a small built-in skill dictionary and text overlap. It can miss synonyms, context, seniority, and skills outside its dictionary. Always review the evidence yourself.</p>
      </section>}

      <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">R</span> recruise<span className="brand-ai">.ai</span></a><span>Built for thoughtful applications. © 2026</span><a href="https://github.com/sanjivaniiraj/Recruise-AI" target="_blank" rel="noreferrer">Open-source project ↗</a></footer>
    </main>
  );
}