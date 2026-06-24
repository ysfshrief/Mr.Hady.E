import React, { useState, useMemo, createContext, useContext, useEffect } from "react";
import {
  GraduationCap, BookOpen, ClipboardList, Megaphone, Download, LayoutDashboard,
  Users, KeyRound, FileText, LogOut, Search, Plus, Pencil, Trash2, Eye, EyeOff,
  CheckCircle2, Clock, AlertCircle, ChevronRight, Menu, X, Mail, Phone, Award,
  TrendingUp, Star, Quote, ArrowRight, Lock, User, Calendar, Activity, Filter,
  ShieldCheck, Sparkles, BarChart3, BadgeCheck, Copy, RefreshCw, MapPin,
} from "lucide-react";

/* ============================ THEME ============================ */
const C = {
  navy: "#0A1F44",
  navy2: "#0D2A5C",
  royal: "#1E40AF",
  ink: "#0F172A",
  paper: "#F8F7F3",
  white: "#FFFFFF",
  gold: "#C9A227",
  goldSoft: "#E7D7A0",
  slate: "#64748B",
  line: "#E6E3DA",
  mist: "#EEF1F6",
};

/* ============================ APP STATE ============================ */
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

const seedStudents = [
  { id: 1, name: "Amelia Roberts", grade: "Grade 10", group: "Group A — Advanced", email: "amelia.r@special1.com", phone: "+20 100 221 4488", status: "Active", joined: "2025-09-12" },
  { id: 2, name: "Omar El-Sayed", grade: "Grade 11", group: "Group B — Intermediate", email: "omar.es@special1.com", phone: "+20 101 558 9023", status: "Active", joined: "2025-09-15" },
  { id: 3, name: "Sophie Bennett", grade: "Grade 9", group: "Group A — Advanced", email: "sophie.b@special1.com", phone: "+20 102 770 1145", status: "Active", joined: "2025-10-01" },
  { id: 4, name: "Yara Mostafa", grade: "Grade 12", group: "Group C — IELTS Prep", email: "yara.m@special1.com", phone: "+20 106 334 7781", status: "Active", joined: "2025-08-29" },
  { id: 5, name: "Daniel Hughes", grade: "Grade 10", group: "Group B — Intermediate", email: "daniel.h@special1.com", phone: "+20 103 992 0067", status: "Pending", joined: "2026-01-08" },
  { id: 6, name: "Habiba Khaled", grade: "Grade 11", group: "Group A — Advanced", email: "habiba.k@special1.com", phone: "+20 109 118 5520", status: "Active", joined: "2025-09-20" },
  { id: 7, name: "Charlotte Evans", grade: "Grade 9", group: "Group C — IELTS Prep", email: "charlotte.e@special1.com", phone: "+20 100 663 2298", status: "Active", joined: "2025-11-03" },
  { id: 8, name: "Mahmoud Fathy", grade: "Grade 12", group: "Group B — Intermediate", email: "mahmoud.f@special1.com", phone: "+20 102 447 8810", status: "Suspended", joined: "2025-07-14" },
  { id: 9, name: "Isla Thompson", grade: "Grade 10", group: "Group A — Advanced", email: "isla.t@special1.com", phone: "+20 108 220 5567", status: "Active", joined: "2025-10-19" },
  { id: 10, name: "Nour Adel", grade: "Grade 11", group: "Group C — IELTS Prep", email: "nour.a@special1.com", phone: "+20 101 776 3340", status: "Active", joined: "2025-12-02" },
  { id: 11, name: "George Mitchell", grade: "Grade 9", group: "Group B — Intermediate", email: "george.m@special1.com", phone: "+20 106 889 4471", status: "Active", joined: "2025-09-30" },
  { id: 12, name: "Salma Hany", grade: "Grade 12", group: "Group A — Advanced", email: "salma.h@special1.com", phone: "+20 109 553 1102", status: "Pending", joined: "2026-02-11" },
];

const seedLessons = [
  { id: 1, unit: "Unit 1", category: "Grammar", title: "Tenses in Context — Past, Present & Perfect", desc: "A structured walkthrough of the English tense system, with timeline diagrams and twenty graded practice items drawn from real conversation.", pages: 18, level: "Intermediate", updated: "2026-06-10" },
  { id: 2, unit: "Unit 2", category: "Vocabulary", title: "Academic Word List — Foundations", desc: "The first 120 entries of the Academic Word List, grouped by theme with collocations, example sentences and a self-test.", pages: 24, level: "Advanced", updated: "2026-06-05" },
  { id: 3, unit: "Unit 3", category: "Reading", title: "Reading Comprehension — Inference & Tone", desc: "Three full passages with question sets that train students to read between the lines and identify a writer's attitude.", pages: 16, level: "Intermediate", updated: "2026-05-28" },
  { id: 4, unit: "Unit 4", category: "Writing", title: "Writing Skills — The Five-Paragraph Essay", desc: "From thesis statement to conclusion: planning frames, linking phrases and two annotated model essays at band 7 and band 8.", pages: 21, level: "Advanced", updated: "2026-06-12" },
  { id: 5, unit: "Unit 5", category: "Listening", title: "Listening Practice — Lectures & Dialogues", desc: "Six audio-style transcripts with note-taking grids and gap-fill exercises modelled on Cambridge listening papers.", pages: 14, level: "Intermediate", updated: "2026-06-01" },
  { id: 6, unit: "Unit 6", category: "Grammar", title: "Conditionals & Modal Verbs", desc: "Zero to mixed conditionals plus modals of deduction, advice and obligation, with error-correction drills.", pages: 19, level: "Advanced", updated: "2026-06-15" },
];

const seedAssignments = [
  { id: 1, title: "Homework 1 — Tense Review", due: "2026-06-27", status: "Pending", desc: "Complete exercises 1–20 from the Unit 1 worksheet. Focus on present perfect vs. past simple.", group: "Group A — Advanced" },
  { id: 2, title: "Homework 2 — Vocabulary in Use", due: "2026-06-30", status: "Pending", desc: "Write ten sentences using new Academic Word List entries. Underline each target word.", group: "Group A — Advanced" },
  { id: 3, title: "Grammar Practice — Conditionals", due: "2026-06-22", status: "Submitted", desc: "Finish the mixed-conditionals quiz and bring your answers to class for peer marking.", group: "Group B — Intermediate" },
  { id: 4, title: "Writing Task — Opinion Essay", due: "2026-07-03", status: "Pending", desc: "Write a 250-word opinion essay on the prompt provided. Use at least three linking phrases.", group: "Group C — IELTS Prep" },
  { id: 5, title: "Reading Log — Weekly", due: "2026-06-20", status: "Graded", desc: "Read one short article and summarise it in 80 words. Note three new words.", group: "Group A — Advanced" },
];

const seedAnnouncements = [
  { id: 1, title: "Midterm Examination Schedule Released", date: "2026-06-23", tag: "Examinations", body: "The midterm written paper will take place on Saturday 5 July, 10:00–12:00. Speaking assessments run the following week by appointment. Please arrive fifteen minutes early with your candidate number." },
  { id: 2, title: "New Lesson Uploaded — Conditionals & Modals", date: "2026-06-15", tag: "Lessons", body: "Unit 6 is now available in the Lessons library. It covers all conditional forms and the modal verbs of deduction. Download the PDF before Thursday's session." },
  { id: 3, title: "Homework Reminder — Writing Task", date: "2026-06-13", tag: "Homework", body: "A gentle reminder that your opinion essay is due on 3 July. Submissions after the deadline will be accepted but flagged. Plan before you write." },
  { id: 4, title: "Class Timing Update for Group B", date: "2026-06-10", tag: "Scheduling", body: "From next week, Group B's Tuesday class moves from 18:00 to 17:30 to make room for the new IELTS workshop. Wednesday and Friday timings are unchanged." },
];

const seedCodes = [
  { id: 1, code: "ENG-7K92-XP41", status: "Active", activated: "2025-09-12", student: "Amelia Roberts" },
  { id: 2, code: "ENG-3L91-KM22", status: "Active", activated: "2025-09-15", student: "Omar El-Sayed" },
  { id: 3, code: "ENG-5P73-ZA81", status: "Unused", activated: "—", student: "—" },
  { id: 4, code: "ENG-9M24-QB07", status: "Active", activated: "2025-10-01", student: "Sophie Bennett" },
  { id: 5, code: "ENG-2H66-LV93", status: "Expired", activated: "2024-11-20", student: "Former student" },
  { id: 6, code: "ENG-8T19-RC55", status: "Unused", activated: "—", student: "—" },
];

/* ============================ SHARED UI ============================ */
function Brand({ size = 38, light = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
      <div style={{
        width: size, height: size, borderRadius: 9, flexShrink: 0,
        background: `linear-gradient(150deg, ${C.navy} 0%, ${C.royal} 100%)`,
        display: "grid", placeItems: "center", position: "relative",
        boxShadow: "0 4px 14px rgba(10,31,68,.28)", border: `1px solid ${C.gold}55`,
      }}>
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, color: C.white, fontSize: size * 0.5, lineHeight: 1 }}>S</span>
        <span style={{ position: "absolute", right: 4, bottom: 2, color: C.gold, fontSize: size * 0.26, fontWeight: 800, fontFamily: "Inter,sans-serif" }}>1</span>
      </div>
      <div style={{ lineHeight: 1.05 }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: size * 0.5, letterSpacing: .3, color: light ? C.white : C.navy }}>
          SPECIAL <span style={{ color: C.gold }}>1</span>
        </div>
        <div style={{ fontSize: size * 0.2, letterSpacing: 2.5, color: light ? "#C7D2E8" : C.slate, fontWeight: 600, textTransform: "uppercase" }}>English Academy</div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ background: C.navy, color: "#C7D2E8", padding: "30px 24px", textAlign: "center", borderTop: `2px solid ${C.gold}` }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ display: "inline-flex", marginBottom: 12 }}><Brand size={34} light /></div>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 16, color: C.white, marginBottom: 6 }}>© Special 1 — Mr. Hady Attia</div>
        <div style={{ fontSize: 13, color: "#9DB0D0" }}>Developed &amp; designed by: Youssef Shrief</div>
      </div>
    </footer>
  );
}

function Pill({ status }) {
  const map = {
    Active: ["#0F7B3E", "#E4F4EA"], Pending: ["#9A6B00", "#FBF1D8"], Suspended: ["#B42318", "#FBE7E4"],
    Submitted: ["#1E40AF", "#E6ECFB"], Graded: ["#0F7B3E", "#E4F4EA"], Unused: ["#475569", "#EEF1F6"],
    Expired: ["#B42318", "#FBE7E4"],
  };
  const [fg, bg] = map[status] || ["#475569", "#EEF1F6"];
  return <span style={{ background: bg, color: fg, fontSize: 11.5, fontWeight: 700, padding: "4px 11px", borderRadius: 99, letterSpacing: .3, whiteSpace: "nowrap" }}>{status}</span>;
}

function Btn({ children, onClick, variant = "primary", icon: Icon, full, small, type }) {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    fontWeight: 600, fontSize: small ? 13 : 14.5, padding: small ? "8px 14px" : "11px 20px",
    borderRadius: 9, cursor: "pointer", border: "1px solid transparent", width: full ? "100%" : "auto",
    transition: "transform .15s, box-shadow .15s, background .15s", fontFamily: "Inter,sans-serif", letterSpacing: .2,
  };
  const styles = {
    primary: { background: `linear-gradient(135deg,${C.navy},${C.royal})`, color: C.white, boxShadow: "0 6px 18px rgba(30,64,175,.28)" },
    gold: { background: `linear-gradient(135deg,${C.gold},#B8901F)`, color: C.navy, boxShadow: "0 6px 18px rgba(201,162,39,.32)" },
    ghost: { background: C.white, color: C.navy, border: `1px solid ${C.line}` },
    dark: { background: "rgba(255,255,255,.1)", color: C.white, border: "1px solid rgba(255,255,255,.25)" },
    danger: { background: "#FBE7E4", color: "#B42318", border: "1px solid #F3C9C4" },
  };
  return (
    <button type={type || "button"} onClick={onClick} style={{ ...base, ...styles[variant] }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}>
      {Icon && <Icon size={small ? 15 : 17} />}{children}
    </button>
  );
}

function Card({ children, style, pad = 22, hover }) {
  return (
    <div style={{
      background: C.white, borderRadius: 16, border: `1px solid ${C.line}`, padding: pad,
      boxShadow: "0 2px 10px rgba(10,31,68,.05)", transition: "transform .2s, box-shadow .2s", ...style,
    }}
      onMouseEnter={hover ? (e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 14px 34px rgba(10,31,68,.12)"; } : undefined}
      onMouseLeave={hover ? (e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 10px rgba(10,31,68,.05)"; } : undefined}>
      {children}
    </div>
  );
}

function Eyebrow({ children, center }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: center ? "center" : "flex-start", marginBottom: 14 }}>
      <span style={{ width: 26, height: 2, background: C.gold }} />
      <span style={{ fontSize: 12.5, letterSpacing: 3, fontWeight: 700, color: C.gold, textTransform: "uppercase" }}>{children}</span>
      {center && <span style={{ width: 26, height: 2, background: C.gold }} />}
    </div>
  );
}

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(10,31,68,.55)", backdropFilter: "blur(4px)", zIndex: 200, display: "grid", placeItems: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: C.white, borderRadius: 18, width: "100%", maxWidth: 520, maxHeight: "88vh", overflow: "auto", boxShadow: "0 30px 80px rgba(0,0,0,.4)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", borderBottom: `1px solid ${C.line}` }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 23, color: C.navy, margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: C.mist, border: "none", borderRadius: 8, width: 34, height: 34, cursor: "pointer", display: "grid", placeItems: "center" }}><X size={18} color={C.slate} /></button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <label style={{ display: "block", marginBottom: 14 }}>
      <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>{label}</span>
      <input {...props} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, fontFamily: "Inter,sans-serif", outline: "none", boxSizing: "border-box", background: C.paper }} />
    </label>
  );
}

/* ============================ LANDING ============================ */
function Landing() {
  const { go } = useApp();
  const stats = [
    { n: "1,200+", l: "Students Taught" }, { n: "98%", l: "Pass Rate" },
    { n: "15", l: "Years Teaching" }, { n: "4.9★", l: "Average Rating" },
  ];
  const methods = [
    { icon: BookOpen, t: "Structured Curriculum", d: "Every course follows a clear scope and sequence — from foundation grammar to fluent academic writing — so no skill is left to chance." },
    { icon: Megaphone, t: "Active Speaking", d: "Lessons are built around real conversation. Students speak from day one, with corrective feedback that builds genuine confidence." },
    { icon: BarChart3, t: "Measured Progress", d: "Regular assessment against Cambridge and IELTS bands means you always know exactly where you stand and what to do next." },
  ];
  const reasons = [
    { icon: Award, t: "Examiner-Trained Teaching", d: "Methods refined over fifteen years of preparing students for Cambridge, IELTS and school examinations." },
    { icon: Users, t: "Small, Focused Groups", d: "Classes are kept deliberately small so every student is heard, corrected and encouraged in every session." },
    { icon: ShieldCheck, t: "A Proven Track Record", d: "A 98% pass rate and hundreds of students placed in top programmes speak for the results we deliver." },
    { icon: Sparkles, t: "Materials That Matter", d: "Bespoke worksheets, model answers and recordings — not photocopied generic packs — prepared for each unit." },
  ];
  const testimonials = [
    { name: "Amelia Roberts", role: "IELTS — Band 8.0", text: "Mr. Hady turned writing from my weakest skill into my strongest. The model essays and the feedback on every paragraph made all the difference." },
    { name: "Omar El-Sayed", role: "Grade 11 — Distinction", text: "I finally understand tenses. The way each lesson builds on the last meant nothing ever felt overwhelming, and my marks climbed every term." },
    { name: "Yara Mostafa", role: "University Placement", text: "The speaking practice gave me the confidence to interview in English. I was accepted into my first-choice programme abroad." },
  ];
  return (
    <div style={{ background: C.paper }}>
      <PublicNav />
      {/* HERO */}
      <section style={{ position: "relative", background: `radial-gradient(1200px 600px at 75% -10%, ${C.royal}40, transparent), linear-gradient(160deg,${C.navy} 0%, ${C.navy2} 60%, #0B2350 100%)`, color: C.white, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: .06, backgroundImage: `repeating-linear-gradient(45deg, ${C.gold} 0 1px, transparent 1px 22px)` }} />
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "84px 24px 96px", position: "relative", display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: 50, alignItems: "center" }} className="hero-grid">
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(201,162,39,.14)", border: `1px solid ${C.gold}55`, color: C.goldSoft, padding: "7px 14px", borderRadius: 99, fontSize: 12.5, fontWeight: 600, letterSpacing: 1, marginBottom: 22 }}>
              <Star size={14} fill={C.gold} color={C.gold} /> ESTABLISHED EXCELLENCE IN ENGLISH
            </div>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, fontSize: 60, lineHeight: 1.04, margin: "0 0 18px" }}>
              English Excellence<br /><span style={{ color: C.gold }}>Starts Here.</span>
            </h1>
            <p style={{ fontSize: 18.5, lineHeight: 1.6, color: "#D5DEEF", maxWidth: 520, margin: "0 0 30px" }}>
              Welcome to Special 1, the English academy led by Mr. Hady Attia. We turn careful study into confident fluency — through structured lessons, real practice and results that open doors.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Btn variant="gold" icon={ArrowRight} onClick={() => go("login")}>Enter the Academy</Btn>
              <Btn variant="dark" onClick={() => go("login")}>Student &amp; Teacher Login</Btn>
            </div>
            <div style={{ display: "flex", gap: 26, marginTop: 38, flexWrap: "wrap" }}>
              {stats.slice(0, 3).map((s) => (
                <div key={s.l}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 30, fontWeight: 700, color: C.white }}>{s.n}</div>
                  <div style={{ fontSize: 12.5, color: "#9DB0D0", letterSpacing: .5 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", placeItems: "center" }}>
            <div style={{ width: 290, height: 360, borderRadius: 20, background: "linear-gradient(160deg, rgba(255,255,255,.12), rgba(255,255,255,.03))", border: `1px solid ${C.gold}44`, backdropFilter: "blur(6px)", boxShadow: "0 30px 70px rgba(0,0,0,.45)", padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ width: 70, height: 70, borderRadius: 14, background: `linear-gradient(135deg,${C.gold},#B8901F)`, display: "grid", placeItems: "center", boxShadow: "0 10px 24px rgba(201,162,39,.4)" }}>
                <GraduationCap size={36} color={C.navy} />
              </div>
              <div>
                <div style={{ fontSize: 12.5, letterSpacing: 2.5, color: C.goldSoft, fontWeight: 700, marginBottom: 6 }}>PROSPECTUS 2026</div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 27, lineHeight: 1.15, color: C.white }}>A British standard of English teaching.</div>
              </div>
              <div style={{ borderTop: `1px solid rgba(255,255,255,.16)`, paddingTop: 14, fontSize: 13, color: "#C7D2E8" }}>
                <div style={{ fontWeight: 700, color: C.white }}>Mr. Hady Attia</div>
                Founder &amp; Lead Instructor
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "82px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: ".9fr 1.1fr", gap: 54, alignItems: "center" }} className="two-col">
          <div style={{ position: "relative" }}>
            <div style={{ aspectRatio: "4/5", borderRadius: 18, background: `linear-gradient(160deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", boxShadow: "0 24px 60px rgba(10,31,68,.25)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, opacity: .08, backgroundImage: `repeating-linear-gradient(-45deg, #fff 0 1px, transparent 1px 20px)` }} />
              <div style={{ textAlign: "center", color: C.white, position: "relative" }}>
                <div style={{ width: 120, height: 120, borderRadius: "50%", margin: "0 auto 18px", background: "rgba(255,255,255,.1)", border: `2px solid ${C.gold}`, display: "grid", placeItems: "center" }}>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 46, fontWeight: 700 }}>HA</span>
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26 }}>Mr. Hady Attia</div>
                <div style={{ fontSize: 13, color: C.goldSoft, letterSpacing: 1, marginTop: 4 }}>FOUNDER · LEAD INSTRUCTOR</div>
              </div>
            </div>
            <div style={{ position: "absolute", bottom: -22, right: -10, background: C.white, borderRadius: 14, padding: "16px 20px", boxShadow: "0 16px 40px rgba(10,31,68,.18)", border: `1px solid ${C.line}` }} className="hide-sm">
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 28, fontWeight: 700, color: C.navy }}>15 yrs</div>
              <div style={{ fontSize: 12, color: C.slate }}>Teaching experience</div>
            </div>
          </div>
          <div>
            <Eyebrow>About Mr. Hady Attia</Eyebrow>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 40, color: C.navy, margin: "0 0 18px", lineHeight: 1.12 }}>A teacher who treats every student as a candidate for excellence.</h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.75, color: "#3A475C", marginBottom: 16 }}>
              Mr. Hady Attia has spent fifteen years helping students fall in love with the English language and, just as importantly, master it. A Cambridge-trained examiner and a patient mentor, he founded Special 1 on a simple belief: that with the right structure and genuine encouragement, every learner can reach a standard they once thought beyond them.
            </p>
            <p style={{ fontSize: 16.5, lineHeight: 1.75, color: "#3A475C", marginBottom: 24 }}>
              His classes are known for their clarity, their warmth and their results — from school distinctions to IELTS band eights and places at universities abroad.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {["Cambridge Examiner", "IELTS Specialist", "Academic Writing"].map((b) => (
                <span key={b} style={{ background: C.white, border: `1px solid ${C.line}`, padding: "9px 16px", borderRadius: 99, fontSize: 13.5, fontWeight: 600, color: C.navy, display: "inline-flex", alignItems: "center", gap: 7 }}>
                  <BadgeCheck size={16} color={C.gold} /> {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section style={{ background: C.white, borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "80px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 50 }}>
            <Eyebrow center>Teaching Methodology</Eyebrow>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 40, color: C.navy, margin: 0 }}>How we teach English at Special 1</h2>
            <p style={{ fontSize: 16.5, color: C.slate, maxWidth: 620, margin: "14px auto 0", lineHeight: 1.6 }}>Three principles guide every lesson, from a student's first class to their final examination.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }} className="grid-3">
            {methods.map((m, i) => (
              <Card key={m.t} hover pad={30}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 12, background: `linear-gradient(135deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", flexShrink: 0 }}><m.icon size={24} color={C.white} /></div>
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 38, fontWeight: 700, color: C.line }}>0{i + 1}</span>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 23, color: C.navy, margin: "0 0 10px" }}>{m.t}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.65, color: "#52617A", margin: 0 }}>{m.d}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "82px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <Eyebrow center>Why Choose Special 1</Eyebrow>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 40, color: C.navy, margin: 0 }}>Four reasons families trust us</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 22 }} className="grid-2">
          {reasons.map((r) => (
            <Card key={r.t} hover pad={28} style={{ display: "flex", gap: 18 }}>
              <div style={{ width: 50, height: 50, borderRadius: 12, background: "#F2EEE0", display: "grid", placeItems: "center", flexShrink: 0, border: `1px solid ${C.goldSoft}` }}><r.icon size={23} color={C.gold} /></div>
              <div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 21, color: C.navy, margin: "0 0 8px" }}>{r.t}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "#52617A", margin: 0 }}>{r.d}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* STATISTICS BANNER */}
      <section style={{ background: `linear-gradient(135deg,${C.navy},${C.royal})`, color: C.white }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "60px 24px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }} className="grid-4">
          {stats.map((s) => (
            <div key={s.l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 48, fontWeight: 700, color: C.gold }}>{s.n}</div>
              <div style={{ fontSize: 14, color: "#C7D2E8", letterSpacing: .5 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SUCCESS / TESTIMONIALS */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "82px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <Eyebrow center>Student Success</Eyebrow>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 40, color: C.navy, margin: 0 }}>Results that speak for themselves</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }} className="grid-3">
          {testimonials.map((t) => (
            <Card key={t.name} pad={30} hover>
              <Quote size={32} color={C.goldSoft} />
              <p style={{ fontSize: 15.5, lineHeight: 1.7, color: "#3A475C", margin: "14px 0 22px", fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: `1px solid ${C.line}`, paddingTop: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", color: C.white, fontWeight: 700, fontSize: 15 }}>{t.name.split(" ").map((x) => x[0]).join("")}</div>
                <div>
                  <div style={{ fontWeight: 700, color: C.navy, fontSize: 14.5 }}>{t.name}</div>
                  <div style={{ fontSize: 12.5, color: C.gold, fontWeight: 600 }}>{t.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "0 24px 90px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", background: `radial-gradient(800px 300px at 80% 0%, ${C.royal}55, transparent), linear-gradient(135deg,${C.navy},#0B2350)`, borderRadius: 24, padding: "60px 48px", textAlign: "center", color: C.white, border: `1px solid ${C.gold}44`, boxShadow: "0 30px 70px rgba(10,31,68,.3)" }}>
          <Eyebrow center>Begin Your Journey</Eyebrow>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 42, margin: "0 0 14px" }}>Ready to start with Special 1?</h2>
          <p style={{ fontSize: 17, color: "#D5DEEF", maxWidth: 560, margin: "0 auto 30px", lineHeight: 1.6 }}>Log in to your portal to access lessons, assignments and announcements, or speak to us about joining the next intake.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn variant="gold" icon={ArrowRight} onClick={() => go("login")}>Go to Login</Btn>
            <Btn variant="dark" onClick={() => go("login")}>Request Information</Btn>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function PublicNav() {
  const { go } = useApp();
  const [open, setOpen] = useState(false);
  const links = [["About", "landing"], ["Methodology", "landing"], ["Why Us", "landing"], ["Success", "landing"]];
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(248,247,243,.85)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.line}` }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => go("landing")} style={{ cursor: "pointer" }}><Brand /></div>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="hide-sm">
          {links.map((l, i) => <span key={i} onClick={() => go(l[1])} style={{ fontSize: 14.5, fontWeight: 600, color: C.navy, cursor: "pointer", opacity: .82 }}>{l[0]}</span>)}
          <Btn small icon={Lock} onClick={() => go("login")}>Login</Btn>
        </div>
        <button onClick={() => setOpen(!open)} className="show-sm" style={{ display: "none", background: "none", border: "none", cursor: "pointer" }}>{open ? <X color={C.navy} /> : <Menu color={C.navy} />}</button>
      </div>
      {open && <div className="show-sm" style={{ display: "none", flexDirection: "column", padding: "8px 24px 18px", gap: 14, borderTop: `1px solid ${C.line}` }}>
        {links.map((l, i) => <span key={i} onClick={() => { go(l[1]); setOpen(false); }} style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>{l[0]}</span>)}
        <Btn small icon={Lock} full onClick={() => go("login")}>Login</Btn>
      </div>}
    </nav>
  );
}

/* ============================ LOGIN ============================ */
function Login() {
  const { go, login } = useApp();
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [remember, setRemember] = useState(true);

  const fill = (r) => {
    setRole(r);
    setEmail(r === "teacher" ? "teacher@special1.com" : "student@special1.com");
    setPw("123456");
    setErr("");
  };
  const submit = (e) => {
    e?.preventDefault();
    const ok = login(role, email.trim(), pw);
    if (!ok) setErr("Those details don't match an account. Use the demo credentials below to sign in.");
  };
  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1.1fr 1fr" }} className="login-grid">
      {/* Left brand panel */}
      <div style={{ background: `radial-gradient(900px 500px at 30% 10%, ${C.royal}55, transparent), linear-gradient(160deg,${C.navy},#0B2350)`, color: C.white, padding: "56px 56px", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }} className="hide-sm">
        <div style={{ position: "absolute", inset: 0, opacity: .06, backgroundImage: `repeating-linear-gradient(45deg, ${C.gold} 0 1px, transparent 1px 24px)` }} />
        <div onClick={() => go("landing")} style={{ cursor: "pointer", position: "relative" }}><Brand size={42} light /></div>
        <div style={{ position: "relative" }}>
          <Eyebrow>The Special 1 Portal</Eyebrow>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 46, lineHeight: 1.1, margin: "0 0 16px" }}>Welcome back to<br />your studies.</h1>
          <p style={{ fontSize: 16.5, color: "#D5DEEF", lineHeight: 1.65, maxWidth: 420 }}>Sign in to reach your lessons, track your assignments and stay up to date with every announcement from Mr. Hady Attia.</p>
        </div>
        <div style={{ position: "relative", fontSize: 13.5, color: "#9DB0D0" }}>© Special 1 — Mr. Hady Attia · Designed by Youssef Shrief</div>
      </div>

      {/* Right form */}
      <div style={{ background: C.paper, display: "grid", placeItems: "center", padding: "40px 24px" }}>
        <div style={{ width: "100%", maxWidth: 420 }}>
          <div className="show-sm" style={{ display: "none", justifyContent: "center", marginBottom: 26 }}><Brand /></div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, color: C.navy, margin: "0 0 6px" }}>Sign in</h2>
          <p style={{ color: C.slate, fontSize: 15, margin: "0 0 24px" }}>Choose your role and enter your details.</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, background: C.mist, padding: 5, borderRadius: 12, marginBottom: 22 }}>
            {[["student", "Student", GraduationCap], ["teacher", "Teacher", User]].map(([r, label, Ic]) => (
              <button key={r} onClick={() => setRole(r)} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "11px", borderRadius: 9, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 14.5, background: role === r ? C.white : "transparent", color: role === r ? C.navy : C.slate, boxShadow: role === r ? "0 2px 8px rgba(10,31,68,.1)" : "none" }}>
                <Ic size={17} /> {label}
              </button>
            ))}
          </div>

          <form onSubmit={submit}>
            <Field label="Email address" type="email" value={email} placeholder="you@special1.com" onChange={(e) => setEmail(e.target.value)} />
            <label style={{ display: "block", marginBottom: 12 }}>
              <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Password</span>
              <div style={{ position: "relative" }}>
                <input type={show ? "text" : "password"} value={pw} placeholder="••••••" onChange={(e) => setPw(e.target.value)} style={{ width: "100%", padding: "11px 44px 11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, fontFamily: "Inter,sans-serif", outline: "none", boxSizing: "border-box", background: C.white }} />
                <button type="button" onClick={() => setShow(!show)} style={{ position: "absolute", right: 8, top: 8, background: "none", border: "none", cursor: "pointer", padding: 4 }}>{show ? <EyeOff size={18} color={C.slate} /> : <Eye size={18} color={C.slate} />}</button>
              </div>
            </label>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: C.navy, cursor: "pointer" }}>
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ accentColor: C.royal, width: 16, height: 16 }} /> Remember me
              </label>
              <span style={{ fontSize: 13.5, color: C.royal, fontWeight: 600, cursor: "pointer" }}>Forgot password?</span>
            </div>
            {err && <div style={{ background: "#FBE7E4", color: "#B42318", padding: "11px 14px", borderRadius: 9, fontSize: 13.5, marginBottom: 16, display: "flex", gap: 8, alignItems: "center" }}><AlertCircle size={17} /> {err}</div>}
            <Btn type="submit" full icon={ArrowRight}>Sign in to portal</Btn>
          </form>

          <div style={{ marginTop: 22, padding: 16, background: C.white, borderRadius: 12, border: `1px dashed ${C.goldSoft}` }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, letterSpacing: 1, marginBottom: 10 }}>DEMO ACCOUNTS — TAP TO FILL</div>
            <div style={{ display: "grid", gap: 8 }}>
              <button onClick={() => fill("teacher")} style={{ textAlign: "left", background: C.paper, border: `1px solid ${C.line}`, borderRadius: 8, padding: "9px 12px", cursor: "pointer", fontSize: 13, color: C.navy }}>
                <strong>Teacher</strong> · teacher@special1.com · 123456
              </button>
              <button onClick={() => fill("student")} style={{ textAlign: "left", background: C.paper, border: `1px solid ${C.line}`, borderRadius: 8, padding: "9px 12px", cursor: "pointer", fontSize: 13, color: C.navy }}>
                <strong>Student</strong> · student@special1.com · 123456
              </button>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <span onClick={() => go("landing")} style={{ fontSize: 14, color: C.slate, cursor: "pointer" }}>← Back to homepage</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================ DASHBOARD SHELL ============================ */
function Shell({ children, title, subtitle }) {
  const { role, user, go, logout, route } = useApp();
  const [open, setOpen] = useState(false);
  const studentNav = [
    ["s-dash", "Dashboard", LayoutDashboard], ["s-lessons", "Lessons", BookOpen],
    ["s-assign", "Assignments", ClipboardList], ["s-announce", "Announcements", Megaphone],
    ["s-profile", "My Profile", User],
  ];
  const teacherNav = [
    ["t-dash", "Dashboard", LayoutDashboard], ["t-students", "Students", Users],
    ["t-lessons", "Lessons", BookOpen], ["t-assign", "Assignments", ClipboardList],
    ["t-announce", "Announcements", Megaphone], ["t-codes", "Subscription Codes", KeyRound],
  ];
  const nav = role === "teacher" ? teacherNav : studentNav;
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: C.paper }}>
      {/* Sidebar */}
      <aside style={{ width: 264, background: C.navy, color: C.white, position: "sticky", top: 0, height: "100vh", display: "flex", flexDirection: "column", flexShrink: 0 }} className={open ? "sidebar-open" : "sidebar"}>
        <div style={{ padding: "22px 20px", borderBottom: "1px solid rgba(255,255,255,.1)" }}><div onClick={() => go("landing")} style={{ cursor: "pointer" }}><Brand size={36} light /></div></div>
        <div style={{ padding: "18px 14px", flex: 1, overflow: "auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 2, color: "#7E92B6", fontWeight: 700, padding: "0 10px 10px" }}>{role === "teacher" ? "CONTROL PANEL" : "MY PORTAL"}</div>
          {nav.map(([r, label, Ic]) => {
            const active = route === r;
            return (
              <button key={r} onClick={() => { go(r); setOpen(false); }} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "11px 12px", marginBottom: 4, borderRadius: 10, border: "none", cursor: "pointer", textAlign: "left", fontSize: 14.5, fontWeight: 600, color: active ? C.white : "#B6C3DD", background: active ? `linear-gradient(135deg,${C.royal},${C.navy2})` : "transparent", boxShadow: active ? `inset 3px 0 0 ${C.gold}` : "none", transition: "background .15s" }}>
                <Ic size={18} /> {label}
              </button>
            );
          })}
        </div>
        <div style={{ padding: 14, borderTop: "1px solid rgba(255,255,255,.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 8px", marginBottom: 8 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg,${C.gold},#B8901F)`, display: "grid", placeItems: "center", color: C.navy, fontWeight: 700, fontSize: 15, flexShrink: 0 }}>{user.initials}</div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontSize: 14, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
              <div style={{ fontSize: 12, color: "#7E92B6" }}>{role === "teacher" ? "Instructor" : user.grade}</div>
            </div>
          </div>
          <button onClick={() => { logout(); go("landing"); }} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,.16)", background: "rgba(255,255,255,.06)", color: "#D5DEEF", cursor: "pointer", fontSize: 13.5, fontWeight: 600 }}><LogOut size={16} /> Sign out</button>
        </div>
      </aside>
      {open && <div onClick={() => setOpen(false)} className="show-sm" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.4)", zIndex: 40 }} />}

      {/* Main */}
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <header style={{ background: "rgba(255,255,255,.82)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${C.line}`, padding: "16px 30px", position: "sticky", top: 0, zIndex: 30, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button onClick={() => setOpen(true)} className="show-sm" style={{ display: "none", background: C.mist, border: "none", borderRadius: 8, width: 38, height: 38, cursor: "pointer" }}><Menu size={20} color={C.navy} /></button>
            <div>
              <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, color: C.navy, margin: 0, lineHeight: 1.1 }}>{title}</h1>
              {subtitle && <p style={{ fontSize: 13.5, color: C.slate, margin: "2px 0 0" }}>{subtitle}</p>}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 13, color: C.slate, fontWeight: 600 }} className="hide-sm">{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</div>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", color: C.white, fontWeight: 700, fontSize: 14 }}>{user.initials}</div>
          </div>
        </header>
        <div style={{ padding: "28px 30px", flex: 1 }} className="content-pad">{children}</div>
        <footer style={{ borderTop: `1px solid ${C.line}`, padding: "18px 30px", textAlign: "center", background: C.white }}>
          <div style={{ fontSize: 13, color: C.navy, fontWeight: 600 }}>© Special 1 — Mr. Hady Attia</div>
          <div style={{ fontSize: 12, color: C.slate }}>Developed &amp; designed by: Youssef Shrief</div>
        </footer>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, accent = C.royal }) {
  return (
    <Card hover pad={22}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 13, color: C.slate, fontWeight: 600, marginBottom: 8 }}>{label}</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 38, fontWeight: 700, color: C.navy, lineHeight: 1 }}>{value}</div>
          {sub && <div style={{ fontSize: 12.5, color: "#0F7B3E", fontWeight: 600, marginTop: 8, display: "flex", alignItems: "center", gap: 4 }}><TrendingUp size={14} /> {sub}</div>}
        </div>
        <div style={{ width: 48, height: 48, borderRadius: 12, background: `${accent}14`, display: "grid", placeItems: "center" }}><Icon size={24} color={accent} /></div>
      </div>
    </Card>
  );
}

function SectionHead({ title, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
      <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, color: C.navy, margin: 0 }}>{title}</h2>
      {action}
    </div>
  );
}

/* ============================ STUDENT PAGES ============================ */
function StudentDash() {
  const { go, data } = useApp();
  const cards = [
    { icon: BookOpen, label: "Available Lessons", value: data.lessons.length, accent: C.royal, to: "s-lessons" },
    { icon: ClipboardList, label: "Assignments", value: data.assignments.filter(a => a.status !== "Graded").length, accent: C.gold, to: "s-assign" },
    { icon: Megaphone, label: "Announcements", value: data.announcements.length, accent: "#0F7B3E", to: "s-announce" },
    { icon: Download, label: "Downloads", value: 12, accent: "#7C3AED", to: "s-lessons" },
  ];
  const activity = [
    { icon: Download, t: "Downloaded 'Conditionals & Modal Verbs'", time: "2 hours ago", c: C.royal },
    { icon: CheckCircle2, t: "Submitted Grammar Practice — Conditionals", time: "Yesterday", c: "#0F7B3E" },
    { icon: Megaphone, t: "Read announcement: Midterm Schedule", time: "Yesterday", c: C.gold },
    { icon: BookOpen, t: "Completed Reading Comprehension unit", time: "3 days ago", c: "#7C3AED" },
  ];
  const quick = [
    { icon: BookOpen, t: "Browse Lessons", d: "Open the full lesson library", to: "s-lessons" },
    { icon: ClipboardList, t: "View Assignments", d: "Check what's due this week", to: "s-assign" },
    { icon: User, t: "My Profile", d: "Review your account details", to: "s-profile" },
  ];
  return (
    <Shell title="Welcome back, Amelia" subtitle="Here's what's happening in your studies today.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18, marginBottom: 28 }} className="grid-4">
        {cards.map((c) => <div key={c.label} onClick={() => go(c.to)} style={{ cursor: "pointer" }}><StatCard icon={c.icon} label={c.label} value={c.value} accent={c.accent} /></div>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 22, marginBottom: 28 }} className="two-col">
        <Card pad={24}>
          <SectionHead title="Recent Activity" />
          <div style={{ display: "grid", gap: 4 }}>
            {activity.map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 8px", borderBottom: i < activity.length - 1 ? `1px solid ${C.line}` : "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${a.c}14`, display: "grid", placeItems: "center", flexShrink: 0 }}><a.icon size={19} color={a.c} /></div>
                <div style={{ flex: 1 }}><div style={{ fontSize: 14.5, color: C.navy, fontWeight: 600 }}>{a.t}</div><div style={{ fontSize: 12.5, color: C.slate }}>{a.time}</div></div>
              </div>
            ))}
          </div>
        </Card>
        <Card pad={24}>
          <SectionHead title="Upcoming Tasks" />
          <div style={{ display: "grid", gap: 12 }}>
            {data.assignments.filter(a => a.status === "Pending").slice(0, 4).map((a) => (
              <div key={a.id} style={{ padding: 14, borderRadius: 12, background: C.paper, border: `1px solid ${C.line}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: C.navy }}>{a.title}</span><Pill status={a.status} />
                </div>
                <div style={{ fontSize: 12.5, color: C.slate, display: "flex", alignItems: "center", gap: 6 }}><Calendar size={13} /> Due {new Date(a.due).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <SectionHead title="Quick Navigation" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }} className="grid-3">
        {quick.map((q) => (
          <Card key={q.t} hover pad={24} style={{ cursor: "pointer" }}>
            <div onClick={() => go(q.to)}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: `linear-gradient(135deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", marginBottom: 14 }}><q.icon size={22} color={C.white} /></div>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: C.navy, margin: "0 0 6px" }}>{q.t}</h3>
              <p style={{ fontSize: 13.5, color: C.slate, margin: "0 0 12px" }}>{q.d}</p>
              <span style={{ fontSize: 13.5, color: C.royal, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}>Open <ChevronRight size={15} /></span>
            </div>
          </Card>
        ))}
      </div>
    </Shell>
  );
}

function StudentLessons() {
  const { data } = useApp();
  const [cat, setCat] = useState("All");
  const cats = ["All", "Grammar", "Vocabulary", "Reading", "Writing", "Listening"];
  const list = cat === "All" ? data.lessons : data.lessons.filter(l => l.category === cat);
  return (
    <Shell title="Lessons" subtitle="Your complete library of course materials.">
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}>
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} style={{ padding: "8px 16px", borderRadius: 99, border: `1px solid ${cat === c ? C.navy : C.line}`, background: cat === c ? C.navy : C.white, color: cat === c ? C.white : C.navy, fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>{c}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }} className="grid-2">
        {list.map((l) => (
          <Card key={l.id} hover pad={24}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 1, color: C.gold, background: "#F7F2E2", padding: "5px 11px", borderRadius: 99 }}>{l.unit} · {l.category.toUpperCase()}</span>
              <span style={{ fontSize: 12, color: C.slate, fontWeight: 600 }}>{l.level}</span>
            </div>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 21, color: C.navy, margin: "0 0 10px", lineHeight: 1.2 }}>{l.title}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: "#52617A", margin: "0 0 16px" }}>{l.desc}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${C.line}`, paddingTop: 14 }}>
              <div style={{ fontSize: 12.5, color: C.slate, display: "flex", gap: 14 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><FileText size={13} /> {l.pages} pages</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Calendar size={13} /> {new Date(l.updated).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
              </div>
              <Btn small icon={Download} variant="gold">Download</Btn>
            </div>
          </Card>
        ))}
      </div>
    </Shell>
  );
}

function StudentAssign() {
  const { data } = useApp();
  const [detail, setDetail] = useState(null);
  return (
    <Shell title="Assignments" subtitle="Everything you need to complete, in one place.">
      <div style={{ display: "grid", gap: 16 }}>
        {data.assignments.map((a) => (
          <Card key={a.id} pad={22} hover>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                  <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 21, color: C.navy, margin: 0 }}>{a.title}</h3><Pill status={a.status} />
                </div>
                <p style={{ fontSize: 14, color: "#52617A", margin: "0 0 12px", lineHeight: 1.6 }}>{a.desc}</p>
                <div style={{ display: "flex", gap: 18, fontSize: 13, color: C.slate, fontWeight: 600 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Calendar size={14} /> Due {new Date(a.due).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Users size={14} /> {a.group}</span>
                </div>
              </div>
              <Btn icon={Eye} variant="ghost" onClick={() => setDetail(a)}>View Details</Btn>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.title}>
        {detail && <div>
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}><Pill status={detail.status} /><span style={{ fontSize: 13, color: C.slate, display: "flex", alignItems: "center", gap: 5 }}><Calendar size={14} /> Due {new Date(detail.due).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span></div>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: "#3A475C" }}>{detail.desc}</p>
          <div style={{ background: C.paper, borderRadius: 12, padding: 16, margin: "12px 0", fontSize: 14, color: C.navy }}><strong>Assigned group:</strong> {detail.group}</div>
          <Btn full icon={Download} variant="gold">Download worksheet</Btn>
        </div>}
      </Modal>
    </Shell>
  );
}

function StudentAnnounce() {
  const { data } = useApp();
  return (
    <Shell title="Announcements" subtitle="The latest news from the academy.">
      <div style={{ display: "grid", gap: 16, maxWidth: 820 }}>
        {data.announcements.map((a) => (
          <Card key={a.id} pad={26} hover>
            <div style={{ display: "flex", gap: 18 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: `linear-gradient(135deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", flexShrink: 0 }}><Megaphone size={22} color={C.white} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 1, color: C.gold, background: "#F7F2E2", padding: "4px 11px", borderRadius: 99 }}>{a.tag.toUpperCase()}</span>
                  <span style={{ fontSize: 12.5, color: C.slate }}>{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: C.navy, margin: "0 0 8px" }}>{a.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "#52617A", margin: 0 }}>{a.body}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Shell>
  );
}

function StudentProfile() {
  const { user } = useApp();
  const rows = [
    [User, "Full Name", "Amelia Roberts"], [GraduationCap, "Grade", "Grade 10"],
    [Users, "Group", "Group A — Advanced"], [Mail, "Email", "amelia.r@special1.com"],
    [Phone, "Phone", "+20 100 221 4488"], [MapPin, "Centre", "Special 1 — Main Campus"],
  ];
  return (
    <Shell title="My Profile" subtitle="Your account details and status.">
      <div style={{ display: "grid", gridTemplateColumns: ".8fr 1.2fr", gap: 22, maxWidth: 920 }} className="two-col">
        <Card pad={30} style={{ textAlign: "center" }}>
          <div style={{ width: 120, height: 120, borderRadius: "50%", margin: "0 auto 16px", background: `linear-gradient(135deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", color: C.white, fontFamily: "'Cormorant Garamond',serif", fontSize: 44, fontWeight: 700, boxShadow: "0 12px 30px rgba(10,31,68,.25)" }}>AR</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, color: C.navy, margin: "0 0 4px" }}>Amelia Roberts</h2>
          <div style={{ fontSize: 14, color: C.slate, marginBottom: 14 }}>Grade 10 · Group A</div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "#E4F4EA", color: "#0F7B3E", padding: "7px 16px", borderRadius: 99, fontSize: 13.5, fontWeight: 700 }}><CheckCircle2 size={16} /> Active Account</div>
          <div style={{ marginTop: 20, paddingTop: 20, borderTop: `1px solid ${C.line}`, display: "flex", justifyContent: "space-around" }}>
            <div><div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: C.navy }}>6</div><div style={{ fontSize: 12, color: C.slate }}>Lessons</div></div>
            <div><div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: C.navy }}>92%</div><div style={{ fontSize: 12, color: C.slate }}>Average</div></div>
            <div><div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: C.navy }}>A</div><div style={{ fontSize: 12, color: C.slate }}>Grade</div></div>
          </div>
        </Card>
        <Card pad={30}>
          <SectionHead title="Contact Information" />
          <div style={{ display: "grid", gap: 4 }}>
            {rows.map(([Ic, k, v], i) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 6px", borderBottom: i < rows.length - 1 ? `1px solid ${C.line}` : "none" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: C.mist, display: "grid", placeItems: "center", flexShrink: 0 }}><Ic size={18} color={C.royal} /></div>
                <div><div style={{ fontSize: 12.5, color: C.slate }}>{k}</div><div style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>{v}</div></div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: "flex", gap: 12 }}><Btn icon={Pencil}>Edit Profile</Btn><Btn variant="ghost" icon={Lock}>Change Password</Btn></div>
        </Card>
      </div>
    </Shell>
  );
}

/* ============================ TEACHER PAGES ============================ */
function TeacherDash() {
  const { go, data } = useApp();
  const cards = [
    { icon: Users, label: "Total Students", value: data.students.length, accent: C.royal, sub: "+3 this month", to: "t-students" },
    { icon: BookOpen, label: "Total Lessons", value: data.lessons.length, accent: C.gold, sub: "Up to date", to: "t-lessons" },
    { icon: ClipboardList, label: "Total Assignments", value: data.assignments.length, accent: "#7C3AED", to: "t-assign" },
    { icon: KeyRound, label: "Active Codes", value: data.codes.filter(c => c.status === "Active").length, accent: "#0F7B3E", to: "t-codes" },
  ];
  const recent = [
    { t: "Daniel Hughes registered for Group B", time: "1 hour ago", c: C.royal, icon: Users },
    { t: "New assignment 'Writing Task' published", time: "Today", c: C.gold, icon: ClipboardList },
    { t: "Subscription code ENG-5P73-ZA81 generated", time: "Yesterday", c: "#0F7B3E", icon: KeyRound },
    { t: "Lesson 'Conditionals & Modals' uploaded", time: "2 days ago", c: "#7C3AED", icon: BookOpen },
  ];
  return (
    <Shell title="Teacher Control Panel" subtitle="Good to see you, Mr. Attia. Here's your academy at a glance.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18, marginBottom: 28 }} className="grid-4">
        {cards.map((c) => <div key={c.label} onClick={() => go(c.to)} style={{ cursor: "pointer" }}><StatCard {...c} /></div>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 22 }} className="two-col">
        <Card pad={24}>
          <SectionHead title="Recent Activity" />
          {recent.map((r, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 8px", borderBottom: i < recent.length - 1 ? `1px solid ${C.line}` : "none" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${r.c}14`, display: "grid", placeItems: "center", flexShrink: 0 }}><r.icon size={19} color={r.c} /></div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 14.5, color: C.navy, fontWeight: 600 }}>{r.t}</div><div style={{ fontSize: 12.5, color: C.slate }}>{r.time}</div></div>
            </div>
          ))}
        </Card>
        <Card pad={24}>
          <SectionHead title="Quick Actions" />
          <div style={{ display: "grid", gap: 12 }}>
            {[["Add a new student", "t-students", Users], ["Upload a lesson", "t-lessons", BookOpen], ["Create assignment", "t-assign", ClipboardList], ["Generate codes", "t-codes", KeyRound]].map(([t, to, Ic]) => (
              <button key={t} onClick={() => go(to)} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "14px 16px", borderRadius: 12, border: `1px solid ${C.line}`, background: C.paper, cursor: "pointer", textAlign: "left", fontSize: 14.5, fontWeight: 600, color: C.navy }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: `linear-gradient(135deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", flexShrink: 0 }}><Ic size={17} color={C.white} /></div>
                {t}<ChevronRight size={17} color={C.slate} style={{ marginLeft: "auto" }} />
              </button>
            ))}
          </div>
        </Card>
      </div>
    </Shell>
  );
}

function TeacherStudents() {
  const { data, setData } = useApp();
  const [q, setQ] = useState("");
  const [grp, setGrp] = useState("All");
  const [modal, setModal] = useState(null); // {mode, student}
  const [form, setForm] = useState({});
  const groups = ["All", "Group A — Advanced", "Group B — Intermediate", "Group C — IELTS Prep"];

  const filtered = useMemo(() => data.students.filter(s =>
    (grp === "All" || s.group === grp) &&
    (s.name.toLowerCase().includes(q.toLowerCase()) || s.email.toLowerCase().includes(q.toLowerCase()))
  ), [data.students, q, grp]);

  const openAdd = () => { setForm({ name: "", grade: "Grade 10", group: "Group A — Advanced", email: "", phone: "", status: "Active" }); setModal({ mode: "add" }); };
  const openEdit = (s) => { setForm({ ...s }); setModal({ mode: "edit" }); };
  const save = () => {
    if (modal.mode === "add") {
      setData(d => ({ ...d, students: [...d.students, { ...form, id: Date.now(), joined: new Date().toISOString().slice(0, 10) }] }));
    } else {
      setData(d => ({ ...d, students: d.students.map(s => s.id === form.id ? form : s) }));
    }
    setModal(null);
  };
  const del = (id) => setData(d => ({ ...d, students: d.students.filter(s => s.id !== id) }));

  return (
    <Shell title="Student Management" subtitle={`${data.students.length} students enrolled across all groups.`}>
      <Card pad={20} style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
            <Search size={17} color={C.slate} style={{ position: "absolute", left: 12, top: 12 }} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email…" style={{ width: "100%", padding: "11px 13px 11px 38px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14, outline: "none", boxSizing: "border-box", background: C.paper }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Filter size={16} color={C.slate} />
            <select value={grp} onChange={(e) => setGrp(e.target.value)} style={{ padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14, background: C.paper, color: C.navy, fontWeight: 600, cursor: "pointer" }}>
              {groups.map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
          <Btn icon={Plus} onClick={openAdd}>Add Student</Btn>
        </div>
      </Card>
      <Card pad={0} style={{ overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
            <thead>
              <tr style={{ background: C.paper }}>
                {["Student", "Grade", "Group", "Contact", "Status", "Actions"].map(h => <th key={h} style={{ textAlign: "left", padding: "14px 18px", fontSize: 12, letterSpacing: .5, color: C.slate, fontWeight: 700, textTransform: "uppercase", borderBottom: `1px solid ${C.line}` }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} style={{ borderBottom: `1px solid ${C.line}` }}>
                  <td style={{ padding: "14px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                      <div style={{ width: 38, height: 38, borderRadius: "50%", background: `linear-gradient(135deg,${C.navy},${C.royal})`, display: "grid", placeItems: "center", color: C.white, fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{s.name.split(" ").map(x => x[0]).join("")}</div>
                      <div><div style={{ fontWeight: 700, color: C.navy, fontSize: 14 }}>{s.name}</div><div style={{ fontSize: 12, color: C.slate }}>Joined {new Date(s.joined).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</div></div>
                    </div>
                  </td>
                  <td style={{ padding: "14px 18px", fontSize: 14, color: C.navy }}>{s.grade}</td>
                  <td style={{ padding: "14px 18px", fontSize: 13.5, color: "#52617A" }}>{s.group}</td>
                  <td style={{ padding: "14px 18px", fontSize: 13, color: "#52617A" }}>{s.email}<br />{s.phone}</td>
                  <td style={{ padding: "14px 18px" }}><Pill status={s.status} /></td>
                  <td style={{ padding: "14px 18px" }}>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => openEdit(s)} title="Edit" style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${C.line}`, background: C.white, cursor: "pointer", display: "grid", placeItems: "center" }}><Pencil size={15} color={C.royal} /></button>
                      <button onClick={() => del(s.id)} title="Delete" style={{ width: 34, height: 34, borderRadius: 8, border: "1px solid #F3C9C4", background: "#FBE7E4", cursor: "pointer", display: "grid", placeItems: "center" }}><Trash2 size={15} color="#B42318" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={6} style={{ padding: 40, textAlign: "center", color: C.slate }}>No students match your search. Try a different name or group.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.mode === "add" ? "Add New Student" : "Edit Student"}>
        <Field label="Full name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Amelia Roberts" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label style={{ display: "block", marginBottom: 14 }}>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Grade</span>
            <select value={form.grade || ""} onChange={(e) => setForm({ ...form, grade: e.target.value })} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, background: C.paper, boxSizing: "border-box" }}>
              {["Grade 9", "Grade 10", "Grade 11", "Grade 12"].map(g => <option key={g}>{g}</option>)}
            </select>
          </label>
          <label style={{ display: "block", marginBottom: 14 }}>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Status</span>
            <select value={form.status || ""} onChange={(e) => setForm({ ...form, status: e.target.value })} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, background: C.paper, boxSizing: "border-box" }}>
              {["Active", "Pending", "Suspended"].map(g => <option key={g}>{g}</option>)}
            </select>
          </label>
        </div>
        <label style={{ display: "block", marginBottom: 14 }}>
          <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Group</span>
          <select value={form.group || ""} onChange={(e) => setForm({ ...form, group: e.target.value })} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, background: C.paper, boxSizing: "border-box" }}>
            {groups.slice(1).map(g => <option key={g}>{g}</option>)}
          </select>
        </label>
        <Field label="Email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="student@special1.com" />
        <Field label="Phone" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+20 100 000 0000" />
        <div style={{ display: "flex", gap: 12, marginTop: 8 }}><Btn full onClick={save}>{modal?.mode === "add" ? "Add Student" : "Save Changes"}</Btn><Btn variant="ghost" onClick={() => setModal(null)}>Cancel</Btn></div>
      </Modal>
    </Shell>
  );
}

function CrudList({ title, subtitle, items, columns, onAdd, onEdit, onDelete, addLabel, renderForm, modal, setModal, form }) {
  return (
    <>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "flex-end" }}><Btn icon={Plus} onClick={onAdd}>{addLabel}</Btn></div>
      <div style={{ display: "grid", gap: 14 }}>
        {items.map((it) => (
          <Card key={it.id} pad={22} hover>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 240 }}>{columns(it)}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => onEdit(it)} style={{ width: 36, height: 36, borderRadius: 8, border: `1px solid ${C.line}`, background: C.white, cursor: "pointer", display: "grid", placeItems: "center" }}><Pencil size={16} color={C.royal} /></button>
                <button onClick={() => onDelete(it.id)} style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid #F3C9C4", background: "#FBE7E4", cursor: "pointer", display: "grid", placeItems: "center" }}><Trash2 size={16} color="#B42318" /></button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function TeacherLessons() {
  const { data, setData } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const openAdd = () => { setForm({ unit: "Unit " + (data.lessons.length + 1), category: "Grammar", title: "", desc: "", pages: 12, level: "Intermediate", updated: new Date().toISOString().slice(0, 10) }); setModal("add"); };
  const openEdit = (l) => { setForm({ ...l }); setModal("edit"); };
  const save = () => {
    if (modal === "add") setData(d => ({ ...d, lessons: [...d.lessons, { ...form, id: Date.now() }] }));
    else setData(d => ({ ...d, lessons: d.lessons.map(l => l.id === form.id ? form : l) }));
    setModal(null);
  };
  return (
    <Shell title="Lesson Management" subtitle="Add, edit and organise your course materials.">
      <CrudList addLabel="Add Lesson" onAdd={openAdd} onEdit={openEdit} onDelete={(id) => setData(d => ({ ...d, lessons: d.lessons.filter(l => l.id !== id) }))} items={data.lessons}
        columns={(l) => <>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 1, color: C.gold, background: "#F7F2E2", padding: "4px 11px", borderRadius: 99 }}>{l.unit} · {l.category.toUpperCase()}</span>
            <span style={{ fontSize: 12, color: C.slate, fontWeight: 600 }}>{l.level} · {l.pages} pages</span>
          </div>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: C.navy, margin: "0 0 6px" }}>{l.title}</h3>
          <p style={{ fontSize: 13.5, color: "#52617A", margin: 0, lineHeight: 1.55 }}>{l.desc}</p>
        </>} />
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === "add" ? "Add Lesson" : "Edit Lesson"}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Unit" value={form.unit || ""} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
          <label style={{ display: "block", marginBottom: 14 }}>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Category</span>
            <select value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, background: C.paper, boxSizing: "border-box" }}>
              {["Grammar", "Vocabulary", "Reading", "Writing", "Listening"].map(c => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <Field label="Lesson title" value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Tenses in Context" />
        <label style={{ display: "block", marginBottom: 14 }}>
          <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Description</span>
          <textarea value={form.desc || ""} onChange={(e) => setForm({ ...form, desc: e.target.value })} rows={3} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, fontFamily: "Inter,sans-serif", background: C.paper, boxSizing: "border-box", resize: "vertical" }} />
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Pages" type="number" value={form.pages || ""} onChange={(e) => setForm({ ...form, pages: e.target.value })} />
          <label style={{ display: "block", marginBottom: 14 }}>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Level</span>
            <select value={form.level || ""} onChange={(e) => setForm({ ...form, level: e.target.value })} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, background: C.paper, boxSizing: "border-box" }}>
              {["Beginner", "Intermediate", "Advanced"].map(c => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 8 }}><Btn full onClick={save}>{modal === "add" ? "Add Lesson" : "Save Changes"}</Btn><Btn variant="ghost" onClick={() => setModal(null)}>Cancel</Btn></div>
      </Modal>
    </Shell>
  );
}

function TeacherAssign() {
  const { data, setData } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const groups = ["Group A — Advanced", "Group B — Intermediate", "Group C — IELTS Prep"];
  const openAdd = () => { setForm({ title: "", desc: "", due: new Date().toISOString().slice(0, 10), status: "Pending", group: groups[0] }); setModal("add"); };
  const openEdit = (a) => { setForm({ ...a }); setModal("edit"); };
  const save = () => {
    if (modal === "add") setData(d => ({ ...d, assignments: [...d.assignments, { ...form, id: Date.now() }] }));
    else setData(d => ({ ...d, assignments: d.assignments.map(a => a.id === form.id ? form : a) }));
    setModal(null);
  };
  return (
    <Shell title="Assignment Management" subtitle="Create and track assignments for every group.">
      <CrudList addLabel="Add Assignment" onAdd={openAdd} onEdit={openEdit} onDelete={(id) => setData(d => ({ ...d, assignments: d.assignments.filter(a => a.id !== id) }))} items={data.assignments}
        columns={(a) => <>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: C.navy, margin: 0 }}>{a.title}</h3><Pill status={a.status} />
          </div>
          <p style={{ fontSize: 13.5, color: "#52617A", margin: "0 0 10px", lineHeight: 1.55 }}>{a.desc}</p>
          <div style={{ display: "flex", gap: 18, fontSize: 13, color: C.slate, fontWeight: 600 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Calendar size={14} /> Due {new Date(a.due).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Users size={14} /> {a.group}</span>
          </div>
        </>} />
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === "add" ? "Add Assignment" : "Edit Assignment"}>
        <Field label="Assignment title" value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Homework 1 — Tense Review" />
        <label style={{ display: "block", marginBottom: 14 }}>
          <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Description</span>
          <textarea value={form.desc || ""} onChange={(e) => setForm({ ...form, desc: e.target.value })} rows={3} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, fontFamily: "Inter,sans-serif", background: C.paper, boxSizing: "border-box", resize: "vertical" }} />
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Due date" type="date" value={form.due || ""} onChange={(e) => setForm({ ...form, due: e.target.value })} />
          <label style={{ display: "block", marginBottom: 14 }}>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Status</span>
            <select value={form.status || ""} onChange={(e) => setForm({ ...form, status: e.target.value })} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, background: C.paper, boxSizing: "border-box" }}>
              {["Pending", "Submitted", "Graded"].map(c => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <label style={{ display: "block", marginBottom: 14 }}>
          <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Group</span>
          <select value={form.group || ""} onChange={(e) => setForm({ ...form, group: e.target.value })} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, background: C.paper, boxSizing: "border-box" }}>
            {groups.map(g => <option key={g}>{g}</option>)}
          </select>
        </label>
        <div style={{ display: "flex", gap: 12, marginTop: 8 }}><Btn full onClick={save}>{modal === "add" ? "Add Assignment" : "Save Changes"}</Btn><Btn variant="ghost" onClick={() => setModal(null)}>Cancel</Btn></div>
      </Modal>
    </Shell>
  );
}

function TeacherAnnounce() {
  const { data, setData } = useApp();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const openAdd = () => { setForm({ title: "", body: "", tag: "Lessons", date: new Date().toISOString().slice(0, 10) }); setModal("add"); };
  const openEdit = (a) => { setForm({ ...a }); setModal("edit"); };
  const save = () => {
    if (modal === "add") setData(d => ({ ...d, announcements: [{ ...form, id: Date.now() }, ...d.announcements] }));
    else setData(d => ({ ...d, announcements: d.announcements.map(a => a.id === form.id ? form : a) }));
    setModal(null);
  };
  return (
    <Shell title="Announcements Management" subtitle="Keep your students informed.">
      <CrudList addLabel="Create Announcement" onAdd={openAdd} onEdit={openEdit} onDelete={(id) => setData(d => ({ ...d, announcements: d.announcements.filter(a => a.id !== id) }))} items={data.announcements}
        columns={(a) => <>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 1, color: C.gold, background: "#F7F2E2", padding: "4px 11px", borderRadius: 99 }}>{a.tag.toUpperCase()}</span>
            <span style={{ fontSize: 12.5, color: C.slate }}>{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: C.navy, margin: "0 0 6px" }}>{a.title}</h3>
          <p style={{ fontSize: 13.5, color: "#52617A", margin: 0, lineHeight: 1.55 }}>{a.body}</p>
        </>} />
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === "add" ? "Create Announcement" : "Edit Announcement"}>
        <Field label="Title" value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Midterm Examination Schedule" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label style={{ display: "block", marginBottom: 14 }}>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Category</span>
            <select value={form.tag || ""} onChange={(e) => setForm({ ...form, tag: e.target.value })} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, background: C.paper, boxSizing: "border-box" }}>
              {["Examinations", "Lessons", "Homework", "Scheduling"].map(c => <option key={c}>{c}</option>)}
            </select>
          </label>
          <Field label="Date" type="date" value={form.date || ""} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        </div>
        <label style={{ display: "block", marginBottom: 14 }}>
          <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 6 }}>Message</span>
          <textarea value={form.body || ""} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={4} style={{ width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 14.5, fontFamily: "Inter,sans-serif", background: C.paper, boxSizing: "border-box", resize: "vertical" }} />
        </label>
        <div style={{ display: "flex", gap: 12, marginTop: 8 }}><Btn full onClick={save}>{modal === "add" ? "Publish" : "Save Changes"}</Btn><Btn variant="ghost" onClick={() => setModal(null)}>Cancel</Btn></div>
      </Modal>
    </Shell>
  );
}

function TeacherCodes() {
  const { data, setData } = useApp();
  const [copied, setCopied] = useState(null);
  const genCode = () => "ENG-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  const generate = () => {
    const fresh = Array.from({ length: 3 }, () => ({ id: Date.now() + Math.random(), code: genCode(), status: "Unused", activated: "—", student: "—" }));
    setData(d => ({ ...d, codes: [...fresh, ...d.codes] }));
  };
  const copy = (code) => { try { navigator.clipboard?.writeText(code); } catch { } setCopied(code); setTimeout(() => setCopied(null), 1400); };
  const counts = {
    Active: data.codes.filter(c => c.status === "Active").length,
    Unused: data.codes.filter(c => c.status === "Unused").length,
    Expired: data.codes.filter(c => c.status === "Expired").length,
  };
  return (
    <Shell title="Subscription Codes" subtitle="Issue and manage access codes for your students.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginBottom: 22 }} className="grid-3">
        <StatCard icon={CheckCircle2} label="Active Codes" value={counts.Active} accent="#0F7B3E" />
        <StatCard icon={KeyRound} label="Unused Codes" value={counts.Unused} accent={C.royal} />
        <StatCard icon={Clock} label="Expired Codes" value={counts.Expired} accent="#B42318" />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 18 }}><Btn icon={RefreshCw} variant="gold" onClick={generate}>Generate Codes</Btn></div>
      <Card pad={0} style={{ overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 620 }}>
            <thead>
              <tr style={{ background: C.paper }}>
                {["Code", "Status", "Activation Date", "Assigned To", ""].map(h => <th key={h} style={{ textAlign: "left", padding: "14px 18px", fontSize: 12, letterSpacing: .5, color: C.slate, fontWeight: 700, textTransform: "uppercase", borderBottom: `1px solid ${C.line}` }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {data.codes.map((c) => (
                <tr key={c.id} style={{ borderBottom: `1px solid ${C.line}` }}>
                  <td style={{ padding: "14px 18px" }}><span style={{ fontFamily: "ui-monospace,monospace", fontSize: 14.5, fontWeight: 700, color: C.navy, letterSpacing: .5 }}>{c.code}</span></td>
                  <td style={{ padding: "14px 18px" }}><Pill status={c.status} /></td>
                  <td style={{ padding: "14px 18px", fontSize: 13.5, color: "#52617A" }}>{c.activated}</td>
                  <td style={{ padding: "14px 18px", fontSize: 13.5, color: "#52617A" }}>{c.student}</td>
                  <td style={{ padding: "14px 18px" }}>
                    <button onClick={() => copy(c.code)} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 12px", borderRadius: 8, border: `1px solid ${C.line}`, background: copied === c.code ? "#E4F4EA" : C.white, color: copied === c.code ? "#0F7B3E" : C.navy, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                      {copied === c.code ? <><CheckCircle2 size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </Shell>
  );
}

/* ============================ ROOT ============================ */
export default function App() {
  const [route, setRoute] = useState("landing");
  const [role, setRole] = useState(null);
  const [data, setData] = useState({
    students: seedStudents, lessons: seedLessons, assignments: seedAssignments,
    announcements: seedAnnouncements, codes: seedCodes,
  });

  const user = role === "teacher"
    ? { name: "Mr. Hady Attia", initials: "HA", grade: "Instructor" }
    : { name: "Amelia Roberts", initials: "AR", grade: "Grade 10" };

  const login = (r, email, pw) => {
    const valid = (r === "teacher" && email === "teacher@special1.com" && pw === "123456") ||
      (r === "student" && email === "student@special1.com" && pw === "123456");
    if (valid) { setRole(r); setRoute(r === "teacher" ? "t-dash" : "s-dash"); return true; }
    return false;
  };
  const logout = () => { setRole(null); };
  const go = (r) => { setRoute(r); window.scrollTo(0, 0); };

  const ctx = { route, role, user, data, setData, login, logout, go };

  const guard = (node) => role ? node : <Login />;
  const pages = {
    landing: <Landing />, login: <Login />,
    "s-dash": guard(<StudentDash />), "s-lessons": guard(<StudentLessons />),
    "s-assign": guard(<StudentAssign />), "s-announce": guard(<StudentAnnounce />),
    "s-profile": guard(<StudentProfile />),
    "t-dash": guard(<TeacherDash />), "t-students": guard(<TeacherStudents />),
    "t-lessons": guard(<TeacherLessons />), "t-assign": guard(<TeacherAssign />),
    "t-announce": guard(<TeacherAnnounce />), "t-codes": guard(<TeacherCodes />),
  };

  return (
    <AppCtx.Provider value={ctx}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body, html, #root { margin: 0; font-family: 'Inter', system-ui, sans-serif; color: ${C.ink}; -webkit-font-smoothing: antialiased; }
        button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid ${C.gold}; outline-offset: 2px; }
        .sidebar { transition: transform .25s; }
        @media (max-width: 980px) {
          .grid-4 { grid-template-columns: repeat(2,1fr) !important; }
          .hero-grid { grid-template-columns: 1fr !important; }
          .login-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 760px) {
          .hide-sm { display: none !important; }
          .show-sm { display: flex !important; }
          .grid-2, .grid-3, .two-col { grid-template-columns: 1fr !important; }
          .grid-4 { grid-template-columns: 1fr 1fr !important; }
          .content-pad { padding: 18px 16px !important; }
          .sidebar { position: fixed !important; z-index: 50; transform: translateX(-100%); }
          .sidebar-open { position: fixed !important; z-index: 50; transform: translateX(0); width: 264px; height: 100vh; top: 0; }
          h1 { font-size: 40px !important; }
        }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
        ::selection { background: ${C.goldSoft}; }
      `}</style>
      {pages[route] || <Landing />}
    </AppCtx.Provider>
  );
}
