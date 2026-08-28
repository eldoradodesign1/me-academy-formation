/** Courants vivants — expérience ME Academy immersive, souple et dédiée à la pratique débutante. */
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Braces,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Compass,
  ExternalLink,
  FileText,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  LockKeyhole,
  Menu,
  MonitorUp,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { applicationAudits, courseModules, phaseDescriptions, type CourseModule } from "@/lib/courseData";
import { deepDives } from "@/lib/deepDives";
import { CodeSandbox } from "@/components/CodeSandbox";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeWaveToggle } from "@/components/ThemeWaveToggle";

type View = "dashboard" | "course" | "audit" | "projects";
type Progress = { completedModules: string[]; completedSteps: string[]; quizScores: Record<string, number> };
const progressKey = "me-academy-progress-v1";
const initialProgress: Progress = { completedModules: [], completedSteps: [], quizScores: {} };

function readProgress(): Progress {
  try {
    const saved = JSON.parse(window.localStorage.getItem(progressKey) || "{}") as Partial<Progress>;
    return {
      completedModules: Array.isArray(saved.completedModules) ? saved.completedModules : [],
      completedSteps: Array.isArray(saved.completedSteps) ? saved.completedSteps : [],
      quizScores: saved.quizScores && typeof saved.quizScores === "object" ? saved.quizScores : {},
    };
  } catch {
    return initialProgress;
  }
}

function moduleLabel(module: CourseModule) {
  return `M${String(module.number).padStart(2, "0")}`;
}

export default function Home() {
  const [view, setView] = useState<View>("dashboard");
  const [activeModuleId, setActiveModuleId] = useState(courseModules[0].id);
  const [progress, setProgress] = useState<Progress>(readProgress);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openSection, setOpenSection] = useState<"learn" | "mission" | "quiz">("learn");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const activeModule = courseModules.find((module) => module.id === activeModuleId) || courseModules[0];
  const completedCount = progress.completedModules.length;
  const totalHours = "452 h";
  const completion = Math.round((completedCount / courseModules.length) * 100);
  const activeQuizScore = progress.quizScores[activeModule.id];
  const activeQuizCorrect = activeModule.quiz.filter((question) => answers[question.id] === question.answer).length;

  useEffect(() => {
    window.localStorage.setItem(progressKey, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    setAnswers({});
    setQuizSubmitted(false);
    setOpenSection("learn");
  }, [activeModuleId]);

  const phaseStats = useMemo(() => phaseDescriptions.map((phase) => {
    const modules = courseModules.filter((module) => module.phase === phase.name);
    const done = modules.filter((module) => progress.completedModules.includes(module.id)).length;
    return { ...phase, total: modules.length, done };
  }), [progress.completedModules]);

  function selectModule(id: string) {
    setActiveModuleId(id);
    setView("course");
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleStep(moduleId: string, stepIndex: number) {
    const id = `${moduleId}-step-${stepIndex}`;
    setProgress((current) => ({
      ...current,
      completedSteps: current.completedSteps.includes(id)
        ? current.completedSteps.filter((item) => item !== id)
        : [...current.completedSteps, id],
    }));
  }

  function toggleModule() {
    setProgress((current) => ({
      ...current,
      completedModules: current.completedModules.includes(activeModule.id)
        ? current.completedModules.filter((item) => item !== activeModule.id)
        : [...current.completedModules, activeModule.id],
    }));
  }

  function submitQuiz() {
    const score = Math.round((activeQuizCorrect / activeModule.quiz.length) * 100);
    setProgress((current) => ({ ...current, quizScores: { ...current.quizScores, [activeModule.id]: score } }));
    setQuizSubmitted(true);
    setOpenSection("quiz");
  }

  function resetProgress() {
    setProgress(initialProgress);
    setAnswers({});
    setQuizSubmitted(false);
    setConfirmReset(false);
  }

  const navItems: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { id: "course", label: "Parcours guidé", icon: BookOpen },
    { id: "audit", label: "Audit des dépôts", icon: Compass },
    { id: "projects", label: "4 reconstructions", icon: MonitorUp },
  ];

  return (
    <div className="academy-shell">
      <aside className={`academy-sidebar ${mobileMenu ? "academy-sidebar--open" : ""}`}>
        <div className="sidebar-brand">
          <BrandLogo className="brand-mark" />
          <div><strong>ME <span className="brand-brace">A</span>CADEMY</strong><span>by Eldo · Mon Essentiel</span></div>
          <button className="mobile-close" onClick={() => setMobileMenu(false)} aria-label="Fermer le menu"><X size={20} /></button>
        </div>
        <div className="learner-strip"><span className="pulse-dot" /> <span>PARCOURS PERSONNEL</span></div>
        <nav className="primary-nav" aria-label="Navigation principale">
          {navItems.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => { setView(id); setMobileMenu(false); }} className={view === id ? "is-active" : ""}><Icon size={18} /><span>{label}</span></button>)}
        </nav>
        <div className="sidebar-section-label">LE PARCOURS</div>
        <div className="module-nav">
          {courseModules.map((module) => {
            const complete = progress.completedModules.includes(module.id);
            return <button key={module.id} className={activeModule.id === module.id && view === "course" ? "module-link is-current" : "module-link"} onClick={() => selectModule(module.id)}>
              <span className="module-link__number">{complete ? <Check size={12} /> : moduleLabel(module)}</span>
              <span className="module-link__copy"><b>{module.title}</b><small>{module.duration}</small></span>
            </button>;
          })}
        </div>
        <div className="sidebar-footer"><p><ShieldCheck size={15} /> Progression locale</p><button onClick={() => setConfirmReset(true)}>Réinitialiser cet appareil</button></div>
      </aside>
      <div className="mobile-scrim" onClick={() => setMobileMenu(false)} />

      <main className="academy-main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileMenu(true)} aria-label="Ouvrir le menu"><Menu size={21} /></button>
          <div className="topbar-crumb"><span>{view === "course" ? activeModule.phase : "ME Academy"}</span><b>{view === "dashboard" ? "Votre formation" : view === "audit" ? "Lecture des quatre dépôts" : view === "projects" ? "Feuille de route de reconstruction" : activeModule.title}</b></div>
          <div className="topbar-status"><ThemeWaveToggle /><span className="status-quiet"><span /> sauvegarde locale active</span><button onClick={() => selectModule(activeModule.id)} className="continue-button">Reprendre <ArrowRight size={15} /></button></div>
        </header>

        {view === "dashboard" && <Dashboard progress={progress} phaseStats={phaseStats} completion={completion} completedCount={completedCount} totalHours={totalHours} onStart={() => selectModule(activeModule.id)} onSelect={selectModule} />}
        {view === "course" && <CourseView module={activeModule} progress={progress} answers={answers} quizSubmitted={quizSubmitted} quizScore={activeQuizScore} quizCorrect={activeQuizCorrect} openSection={openSection} onOpen={setOpenSection} onAnswer={(id, answer) => setAnswers((current) => ({ ...current, [id]: answer }))} onSubmit={submitQuiz} onToggleStep={toggleStep} onToggleModule={toggleModule} onNavigate={selectModule} />}
        {view === "audit" && <AuditView onSelect={selectModule} />}
        {view === "projects" && <ProjectsView onSelect={selectModule} />}
      </main>
      <ResetDialog isOpen={confirmReset} onCancel={() => setConfirmReset(false)} onConfirm={resetProgress} />
    </div>
  );
}

function ResetDialog({ isOpen, onCancel, onConfirm }: { isOpen: boolean; onCancel: () => void; onConfirm: () => void }) {
  if (!isOpen) return null;
  return <div className="me-dialog-backdrop" role="presentation" onMouseDown={onCancel}><section className="me-dialog" role="dialog" aria-modal="true" aria-labelledby="reset-dialog-title" onMouseDown={(event) => event.stopPropagation()}><span className="me-dialog__wave" aria-hidden="true"><i /><i /><i /></span><p className="eyebrow">DÉCISION À CONFIRMER</p><h2 id="reset-dialog-title">Réinitialiser votre progression ?</h2><p>Les missions cochées et les résultats de quiz enregistrés sur cet appareil seront effacés. Les cours et le bac à sable restent disponibles.</p><div><button className="me-dialog__cancel" type="button" onClick={onCancel}>Conserver ma progression</button><button className="me-dialog__confirm" type="button" onClick={onConfirm}>Oui, réinitialiser</button></div></section></div>;
}

function Dashboard({ progress, phaseStats, completion, completedCount, totalHours, onStart, onSelect }: { progress: Progress; phaseStats: Array<{ name: string; weeks: string; summary: string; total: number; done: number }>; completion: number; completedCount: number; totalHours: string; onStart: () => void; onSelect: (id: string) => void }) {
  const next = courseModules.find((module) => !progress.completedModules.includes(module.id)) || courseModules.at(-1)!;
  return <div className="page-wrap dashboard-page">
    <section className="course-hero">
      <div className="hero-copy"><div className="hero-brand"><BrandLogo className="hero-brand__logo" alt="Logo Mon Essentiel" /><span><b>ME Academy</b><i>by Eldo</i></span></div><p className="eyebrow"><Sparkles size={15} /> Programme complet · 32 semaines</p><h1>Construisez <em>pas à pas</em> quatre applications utiles.</h1><p>Un parcours immersif conçu pour une personne qui débute : on installe les outils, on apprend à coder, puis on reconstruit des applications opérationnelles avec leurs données, leurs règles et leurs livrables.</p><div className="hero-actions"><button className="action-button" onClick={onStart}><PlayCircle size={18} /> Commencer le parcours</button><a href="#jalons" className="text-action">Voir les jalons <ArrowRight size={16} /></a></div></div>
      <div className="hero-art"><img src="/manus-storage/btl-course-hero_50b0ec67.png" alt="Poste de travail de développement et carnet de planification" /><div className="workboard"><p><Code2 size={15} /> ME BUILD BOARD</p><div><span>01</span><b>Installer</b><i>Node + VS Code</i></div><div><span>02</span><b>Construire</b><i>HTML · CSS · JS</i></div><div><span>03</span><b>Livrer</b><i>Tests + GitHub</i></div></div><div className="hero-art__label"><span>PROCHAIN GESTE</span><b>{moduleLabel(next)} · {next.title}</b></div></div>
    </section>

    <section className="progress-band" aria-label="Progression personnelle">
      <div className="progress-disc" style={{ "--progress": `${completion}%` } as CSSProperties}><div><strong>{completion}%</strong><span>parcours</span></div></div>
      <div className="progress-band__copy"><p className="eyebrow">VOTRE REPÈRE</p><h2>{completedCount === 0 ? "Le premier geste compte." : `${completedCount} module${completedCount > 1 ? "s" : ""} validé${completedCount > 1 ? "s" : ""}.`}</h2><p>Votre progression est enregistrée uniquement sur cet appareil. Cochez une mission lorsqu’elle est réellement terminée, puis soumettez le quiz de dix cas pratiques.</p></div>
      <div className="progress-metrics"><div><strong>26</strong><span>modules</span></div><div><strong>4</strong><span>applications</span></div><div><strong>{totalHours}</strong><span>de pratique</span></div></div>
    </section>

    <section id="jalons" className="section-heading"><div><p className="eyebrow">TRAJECTOIRE</p><h2>Sept étapes, une montée en compétence continue.</h2></div><p>Ne sautez pas les fondations : chaque phase réutilise concrètement la précédente.</p></section>
    <section className="phase-timeline"><svg className="wave-rail" viewBox="0 0 88 720" preserveAspectRatio="none" aria-hidden="true"><path d="M44 0 C4 70, 84 112, 44 184 S4 298, 44 370 S84 482, 44 554 S4 660, 44 720" /><path className="wave-glow" d="M44 0 C4 70, 84 112, 44 184 S4 298, 44 370 S84 482, 44 554 S4 660, 44 720" /></svg>
      {phaseStats.map((phase, index) => <article key={phase.name} className="phase-row"><div className="phase-marker"><span>{String(index + 1).padStart(2, "0")}</span></div><div className="phase-row__copy"><p>{phase.weeks}</p><h3>{phase.name}</h3><span>{phase.summary}</span></div><div className="phase-row__progress"><b>{phase.done}/{phase.total}</b><span>modules validés</span><i><em style={{ width: `${phase.total ? (phase.done / phase.total) * 100 : 0}%` }} /></i></div></article>)}
    </section>

    <section className="next-mission"><div><p className="eyebrow"><Target size={15} /> À FAIRE MAINTENANT</p><h2>{moduleLabel(next)} · {next.title}</h2><p>{next.summary}</p></div><button className="outline-button" onClick={() => onSelect(next.id)}>Ouvrir le module <ArrowRight size={17} /></button></section>
  </div>;
}

function CourseView({ module, progress, answers, quizSubmitted, quizScore, quizCorrect, openSection, onOpen, onAnswer, onSubmit, onToggleStep, onToggleModule, onNavigate }: { module: CourseModule; progress: Progress; answers: Record<string, number>; quizSubmitted: boolean; quizScore?: number; quizCorrect: number; openSection: "learn" | "mission" | "quiz"; onOpen: (section: "learn" | "mission" | "quiz") => void; onAnswer: (id: string, answer: number) => void; onSubmit: () => void; onToggleStep: (id: string, index: number) => void; onToggleModule: () => void; onNavigate: (id: string) => void }) {
  const isComplete = progress.completedModules.includes(module.id);
  const currentIndex = courseModules.findIndex((item) => item.id === module.id);
  const previous = courseModules[currentIndex - 1];
  const next = courseModules[currentIndex + 1];
  const score = quizSubmitted ? Math.round((quizCorrect / module.quiz.length) * 100) : quizScore;
  return <div className="page-wrap course-page">
    <section className="lesson-header"><div className="lesson-index"><span>{moduleLabel(module)}</span><i /> <span>{module.phase}</span></div><div className="lesson-header__grid"><div><p className="eyebrow">{module.level} · {module.duration}</p><h1>{module.title}</h1><p>{module.summary}</p><div className="module-pills"><span><Target size={14} /> {module.application}</span><span><ClipboardCheck size={14} /> 1 mission + 10 cas</span></div></div><button className={isComplete ? "module-complete is-complete" : "module-complete"} onClick={onToggleModule}>{isComplete ? <><CheckCircle2 size={18} /> Module validé</> : <><BadgeCheck size={18} /> Valider le module</>}</button></div></section>

    <section className="objective-strip"><div className="objective-strip__label"><Trophy size={18} /><span>À la fin, vous saurez</span></div><div>{module.objectives.map((objective) => <p key={objective}><Check size={15} /> {objective}</p>)}</div></section>

    <div className="lesson-flow">
      <aside className="lesson-rail"><button onClick={() => onOpen("learn")} className={openSection === "learn" ? "is-active" : ""}><span>01</span> Comprendre</button><button onClick={() => onOpen("mission")} className={openSection === "mission" ? "is-active" : ""}><span>02</span> Fabriquer</button><button onClick={() => onOpen("quiz")} className={openSection === "quiz" ? "is-active" : ""}><span>03</span> Vérifier</button></aside>
      <div className="lesson-content">
        <LearningPanel module={module} isOpen={openSection === "learn"} onOpen={() => onOpen("learn")} />

        <article className={`mission-panel ${openSection === "mission" ? "is-open" : ""}`}><button className="panel-toggle" onClick={() => onOpen("mission")}><span><ClipboardCheck size={18} /> 02 · Mission pratique</span><ChevronDown size={18} /></button>{openSection === "mission" && <div className="panel-body"><div className="mission-heading"><span>MISSION À VERSIONNER</span><h2>{module.exercise.title}</h2><p>{module.exercise.scenario}</p></div><ol className="mission-steps">{module.exercise.steps.map((step, index) => { const id = `${module.id}-step-${index}`; const checked = progress.completedSteps.includes(id); return <li key={id}><button className={checked ? "step-check is-checked" : "step-check"} onClick={() => onToggleStep(module.id, index)} aria-pressed={checked}>{checked ? <Check size={15} /> : String(index + 1)}</button><span>{step}</span></li>; })}</ol><div className="outcome-box"><strong>Résultat attendu</strong><p>{module.exercise.expected}</p></div><div className="bonus-box"><Sparkles size={17} /><div><strong>Aller plus loin</strong><p>{module.exercise.bonus}</p></div></div></div>}</article>

        <article className={`quiz-panel ${openSection === "quiz" ? "is-open" : ""}`}><button className="panel-toggle" onClick={() => onOpen("quiz")}><span><GraduationCap size={18} /> 03 · Quiz de validation</span><ChevronDown size={18} /></button>{openSection === "quiz" && <div className="panel-body"><div className="quiz-heading"><div><span>10 CAS PRATIQUES</span><h2>Décider comme un développeur fiable.</h2><p>Il faut {Math.ceil(module.quiz.length * 0.8)}/10 pour atteindre 80 %. Les explications apparaissent après la correction.</p></div>{score !== undefined && <div className={score >= 80 ? "score-stamp is-passed" : "score-stamp"}><b>{score}%</b><span>{score >= 80 ? "validation acquise" : "à reprendre"}</span></div>}</div><div className="quiz-list">{module.quiz.map((question, index) => <section key={question.id} role="radiogroup" aria-labelledby={`${question.id}-title`} className={quizSubmitted ? (answers[question.id] === question.answer ? "quiz-question is-right" : "quiz-question is-wrong") : "quiz-question"}><h3 id={`${question.id}-title`}><span>{String(index + 1).padStart(2, "0")}</span>{question.prompt}</h3><div>{question.options.map((option, optionIndex) => <button type="button" key={option} role="radio" aria-checked={answers[question.id] === optionIndex} className={answers[question.id] === optionIndex ? "is-selected" : ""} onClick={() => onAnswer(question.id, optionIndex)} disabled={quizSubmitted}><i aria-hidden="true" />{option}</button>)}</div>{quizSubmitted && <p className="quiz-feedback"><CheckCircle2 size={16} /> {question.explanation}</p>}</section>)}</div><div className="quiz-submit"><div><b>{Object.keys(answers).length}/{module.quiz.length} réponses</b><span>{Object.keys(answers).length < module.quiz.length ? "Répondez à tous les cas pour obtenir votre résultat." : "Prêt à corriger votre quiz."}</span></div><button className="action-button" disabled={Object.keys(answers).length !== module.quiz.length || quizSubmitted} onClick={onSubmit}>{quizSubmitted ? "Quiz corrigé" : "Corriger mes réponses"} <ArrowRight size={17} /></button></div>{quizSubmitted && score !== undefined && <div className={score >= 80 ? "completion-callout is-success" : "completion-callout"}><BadgeCheck size={21} /><div><strong>{score >= 80 ? "Vous avez atteint le seuil de validation." : "Le seuil de 80 % n’est pas encore atteint."}</strong><p>{score >= 80 ? "Cochez votre mission si elle est terminée, validez le module puis poursuivez la progression." : "Relisez les explications ci-dessus, reprenez la mission puis relancez le quiz pour progresser."}</p></div></div>}</div>}</article>
      </div>
    </div>

    <nav className="module-pagination" aria-label="Navigation entre les modules"><button disabled={!previous} onClick={() => previous && onNavigate(previous.id)}><ChevronLeft size={18} /> {previous ? moduleLabel(previous) : "Début"}</button><span>{moduleLabel(module)} / {moduleLabel(courseModules.at(-1)!)}</span><button disabled={!next} onClick={() => next && onNavigate(next.id)}>{next ? moduleLabel(next) : "Fin"} <ChevronRight size={18} /></button></nav>
  </div>;
}

function LearningPanel({ module, isOpen, onOpen }: { module: CourseModule; isOpen: boolean; onOpen: () => void }) {
  const detail = deepDives[module.id];
  return <article className={`learning-panel ${isOpen ? "is-open" : ""}`}><button className="panel-toggle" onClick={onOpen}><span><BookOpen size={18} /> 01 · Comprendre et pratiquer</span><ChevronDown size={18} /></button>{isOpen && <div className="panel-body deep-lesson-body">
    <div className="learning-intro"><p>{detail?.hook || "Prenez le temps de comprendre la logique avant de construire. Une notion maîtrisée est une action que vous savez expliquer, reproduire et vérifier."}</p></div>
    {detail && <><section className="learning-route"><div><span>Rythme recommandé</span><h2>{module.duration} de travail guidé</h2><p>Suivez les blocs dans l’ordre. Si une étape reste obscure, recommencez le geste plutôt que de poursuivre sans comprendre.</p></div><ol>{detail.timePlan.map((item) => <li key={`${item.duration}-${item.task}`}><b>{item.duration}</b><span>{item.task}</span></li>)}</ol></section>
    <section className="vocabulary-section"><div className="section-tag"><Braces size={16} /> VOCABULAIRE À CONNAÎTRE</div><div className="vocabulary-grid">{detail.vocabulary.map((item) => <article key={item.term}><h3>{item.term}</h3><p>{item.definition}</p></article>)}</div></section>
    <section className="walkthrough-section"><div className="section-tag"><ListChecks size={16} /> DÉMONSTRATION PAS À PAS</div>{detail.walkthrough.map((block, index) => <article className="walkthrough-card" key={block.title}><span className="walkthrough-number">{String(index + 1).padStart(2, "0")}</span><div><h2>{block.title}</h2><p>{block.body}</p>{block.code && <pre><code>{block.code}</code></pre>}</div></article>)}</section>
    <section className="error-lab"><div><p className="section-tag"><ShieldCheck size={16} /> LABORATOIRE D’ERREURS</p><h2>Les blocages normaux, et la manière de les traiter.</h2><p>Rencontrer une erreur fait partie de l’apprentissage. L’important est de pouvoir la lire, l’isoler et décider de la prochaine action sûre.</p></div><div>{detail.errorLab.map((item) => <details key={item.error}><summary>{item.error}<ChevronDown size={17} /></summary><p>{item.response}</p></details>)}</div></section>
    <CodeSandbox practicePrompt={detail.practicePrompt} /></>}</div>}</article>;
}

function AuditView({ onSelect }: { onSelect: (id: string) => void }) {
  return <div className="page-wrap audit-page"><section className="audit-hero"><div><p className="eyebrow"><Compass size={16} /> AUDIT TECHNIQUE</p><h1>Quatre dépôts, une même colonne vertébrale.</h1><p>Les applications transforment des informations de terrain, de pilotage et de formation en décisions. L’audit a permis de distinguer les mécanismes réutilisables et l’ordre dans lequel un débutant peut raisonnablement les apprendre.</p></div><img src="/manus-storage/btl-applications-map_93c6d5c7.png" alt="Carte conceptuelle des quatre applications analysées" /></section>
    <section className="audit-grid">{applicationAudits.map((app, index) => <article className="audit-card" key={app.id}><div className="audit-card__top"><span>0{index + 1}</span><small>{app.lines}</small></div><h2>{app.name}</h2><p>{app.purpose}</p><ul>{app.capabilities.map((capability) => <li key={capability}><Check size={15} />{capability}</li>)}</ul><div className="audit-card__footer"><p>{app.teaching}</p><a href={app.source} target="_blank" rel="noreferrer">Voir le dépôt <ExternalLink size={14} /></a></div></article>)}</section>
    <section className="audit-conclusion"><BarChart3 size={26} /><div><p className="eyebrow">CONCLUSION D’AUDIT</p><h2>Le HTML, le CSS et le JavaScript ouvrent la porte ; React, TypeScript, les données et les tests permettent de franchir le seuil.</h2><p>Le parcours ne prétend pas qu’un seul outil suffit. Il introduit chaque technologie seulement lorsqu’une application en a besoin, puis la réemploie dans un projet complet.</p></div><button onClick={() => onSelect("spsa")}>Commencer par SPSA <ArrowRight size={17} /></button></section></div>;
}

function ProjectsView({ onSelect }: { onSelect: (id: string) => void }) {
  const projects = courseModules.filter((module) => ["spsa", "report", "tracker", "mpesa"].includes(module.id));
  return <div className="page-wrap projects-page"><section className="projects-hero"><div><p className="eyebrow"><MonitorUp size={16} /> LIVRABLES MAJEURS</p><h1>Les quatre applications ne sont pas des devoirs isolés.</h1><p>Chaque reconstruction consolide les compétences précédentes. Suivez les étapes dans l’ordre, versionnez chaque jalon et vérifiez les critères avant de passer au projet suivant.</p></div><img src="/manus-storage/btl-workshop-scene_a4420666.png" alt="Atelier de développement avec notes de production" /></section>
    <section className="project-roadmap">{projects.map((project, index) => <article className="project-stage" key={project.id}><div className="project-stage__number"><span>{String(index + 1).padStart(2, "0")}</span></div><div className="project-stage__content"><p className="eyebrow">{project.duration} · {project.application}</p><h2>{project.title}</h2><p>{project.summary}</p><div className="stage-skills">{project.objectives.map((item) => <span key={item}><Check size={14} /> {item}</span>)}</div><div className="stage-deliverable"><FileText size={18} /><p><strong>Livrable attendu.</strong> {project.exercise.expected}</p></div></div><button className="outline-button" onClick={() => onSelect(project.id)}>Ouvrir le projet <ArrowRight size={17} /></button></article>)}</section>
    <section className="portfolio-note"><FolderGit2 size={22} /><p><strong>Votre portfolio final.</strong> Il contiendra quatre dépôts, quatre fichiers README, quatre liens publiés, une grille de tests par projet et une courte démonstration de chaque parcours critique.</p></section></div>;
}
