/** ME Academy by Eldo — atelier HTML/CSS/JS isolé, avec éditeurs et sélecteur entièrement dessinés sur mesure. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Braces, Check, CheckCircle2, ChevronDown, Code2, Eye, Play, RotateCcw, Save, Sparkles, TerminalSquare } from "lucide-react";

type Template = { id: string; label: string; html: string; css: string; js: string; note: string };
const storageKey = "me-academy-sandbox-v1";

const templates: Template[] = [
  {
    id: "welcome",
    label: "Ma première page",
    note: "Modifiez le titre puis cliquez sur Exécuter. Votre résultat apparaîtra à droite.",
    html: `<main class="card">\n  <p class="eyebrow">ME ACADEMY</p>\n  <h1>Bonjour, développeur.</h1>\n  <p>J’écris ma première page web.</p>\n  <button id="hello-button">Dire bonjour</button>\n  <p id="message" aria-live="polite"></p>\n</main>`,
    css: `* { box-sizing: border-box; }\nbody {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  color: #eaf7ff;\n  background: linear-gradient(135deg, #0d2751, #156c9d);\n  font-family: Arial, sans-serif;\n}\n.card {\n  width: min(90%, 430px);\n  padding: 2rem;\n  border-radius: 1.5rem;\n  background: rgba(255, 255, 255, .13);\n  border: 1px solid rgba(255, 255, 255, .3);\n}\n.eyebrow { color: #84dcff; font-size: .75rem; letter-spacing: .12em; }\nh1 { margin: .25rem 0 .75rem; }\nbutton {\n  padding: .7rem 1rem;\n  border: 0;\n  border-radius: .75rem;\n  color: #062242;\n  background: #84dcff;\n  font-weight: 700;\n  cursor: pointer;\n}`,
    js: `const button = document.querySelector('#hello-button');\nconst message = document.querySelector('#message');\n\nbutton.addEventListener('click', () => {\n  message.textContent = 'Bravo : votre JavaScript répond au clic.';\n});`,
  },
  {
    id: "login",
    label: "Formulaire de connexion",
    note: "Ajoutez un champ puis vérifiez que chaque champ garde un label associé.",
    html: `<main class="card">\n  <p class="eyebrow">ME ACADEMY · ACCÈS</p>\n  <h1>Entrez dans le parcours</h1>\n  <form id="login-form">\n    <label for="phone">Numéro de téléphone</label>\n    <input id="phone" name="phone" type="tel" placeholder="081 000 0000" required>\n    <button type="submit">Accéder</button>\n  </form>\n  <p id="feedback" aria-live="polite"></p>\n</main>`,
    css: `* { box-sizing: border-box; }\nbody { margin: 0; min-height: 100vh; display: grid; place-items: center; color: #112344; background: #e8f7ff; font-family: Arial, sans-serif; }\n.card { width: min(92%, 430px); padding: 2rem; border-radius: 1.5rem; background: white; box-shadow: 0 20px 50px rgba(24, 92, 146, .18); }\n.eyebrow { color: #2589c5; font-size: .72rem; font-weight: 700; letter-spacing: .1em; }\nlabel, input, button { display: block; width: 100%; }\nlabel { margin: 1.4rem 0 .45rem; font-weight: 700; }\ninput { padding: .8rem; border: 1px solid #aacde2; border-radius: .7rem; }\nbutton { margin-top: 1rem; padding: .8rem; border: 0; border-radius: .7rem; color: white; background: #2589c5; font-weight: 700; cursor: pointer; }\n#feedback { min-height: 1.4rem; color: #176241; }`,
    js: `const form = document.querySelector('#login-form');\nconst feedback = document.querySelector('#feedback');\n\nform.addEventListener('submit', (event) => {\n  event.preventDefault();\n  const data = new FormData(form);\n  const phone = String(data.get('phone') || '').trim();\n  feedback.textContent = phone ? 'Formulaire prêt pour ' + phone : 'Saisissez un numéro.';\n});`,
  },
  {
    id: "kpi",
    label: "Carte KPI",
    note: "Changez les données dans le tableau JavaScript et observez le total se recalculer.",
    html: `<main class="dashboard">\n  <p class="eyebrow">DASHBOARD DE CAMPAGNE</p>\n  <h1>Activations du jour</h1>\n  <section class="kpis">\n    <article><span>Total</span><strong id="total">0</strong></article>\n    <article><span>Privilège</span><strong id="privilege">0</strong></article>\n  </section>\n  <button id="refresh">Recalculer les KPI</button>\n</main>`,
    css: `* { box-sizing: border-box; }\nbody { margin: 0; min-height: 100vh; padding: 2rem; color: #effbff; background: #092a4d; font-family: Arial, sans-serif; }\n.dashboard { max-width: 680px; margin: auto; }\n.eyebrow { color: #69d7ff; font-size: .7rem; font-weight: 700; letter-spacing: .12em; }\n.kpis { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin: 1.5rem 0; }\narticle { padding: 1.4rem; border-radius: 1.2rem; background: rgba(105, 215, 255, .12); border: 1px solid rgba(105, 215, 255, .28); }\narticle span { display: block; color: #b3e9ff; }\narticle strong { display: block; margin-top: .4rem; font-size: 3rem; }\nbutton { padding: .8rem 1rem; border: 0; border-radius: .7rem; color: #062242; background: #69d7ff; font-weight: 700; cursor: pointer; }`,
    js: `const activations = [\n  { type: 'Privilège' },\n  { type: 'Standard' },\n  { type: 'Privilège' }\n];\n\nfunction updateKpis() {\n  document.querySelector('#total').textContent = activations.length;\n  document.querySelector('#privilege').textContent = activations.filter((item) => item.type === 'Privilège').length;\n}\n\ndocument.querySelector('#refresh').addEventListener('click', updateKpis);\nupdateKpis();`,
  },
];

function savedCode() {
  try { return JSON.parse(localStorage.getItem(storageKey) || "null") as { html: string; css: string; js: string; template: string } | null; }
  catch { return null; }
}

function documentFrom(html: string, css: string, js: string) {
  const secureScript = `\n<script>\nwindow.onerror = function(message, source, line) { parent.postMessage({ type: 'me-sandbox-error', message: String(message), line: line }, '*'); };\nconsole.log = function() { parent.postMessage({ type: 'me-sandbox-log', message: Array.from(arguments).join(' ') }, '*'); };\ntry {\n${js}\n} catch (error) { parent.postMessage({ type: 'me-sandbox-error', message: error.message || String(error) }, '*'); }\n<\/script>`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${css}</style></head><body>${html}${secureScript}</body></html>`;
}

export function CodeSandbox({ practicePrompt }: { practicePrompt: string }) {
  const remembered = savedCode();
  const initialTemplate = templates.find((template) => template.id === remembered?.template) || templates[0];
  const [templateId, setTemplateId] = useState(initialTemplate.id);
  const [html, setHtml] = useState(remembered?.html || initialTemplate.html);
  const [css, setCss] = useState(remembered?.css || initialTemplate.css);
  const [js, setJs] = useState(remembered?.js || initialTemplate.js);
  const [running, setRunning] = useState({ html: remembered?.html || initialTemplate.html, css: remembered?.css || initialTemplate.css, js: remembered?.js || initialTemplate.js });
  const [messages, setMessages] = useState<string[]>(["Prêt. Modifiez le code puis exécutez l’aperçu."]);
  const [templateOpen, setTemplateOpen] = useState(false);
  const activeTemplate = templates.find((template) => template.id === templateId) || templates[0];
  const srcDoc = useMemo(() => documentFrom(running.html, running.css, running.js), [running]);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (!event.data?.type?.startsWith("me-sandbox-")) return;
      const label = event.data.type === "me-sandbox-error" ? `Erreur${event.data.line ? ` ligne ${event.data.line}` : ""} :` : "Console :";
      setMessages((current) => [...current.slice(-3), `${label} ${event.data.message}`]);
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  function applyTemplate(id: string) {
    const selected = templates.find((template) => template.id === id) || templates[0];
    setTemplateId(id); setHtml(selected.html); setCss(selected.css); setJs(selected.js); setTemplateOpen(false);
    setRunning({ html: selected.html, css: selected.css, js: selected.js });
    setMessages([`Modèle « ${selected.label} » chargé. Lisez-le avant de le modifier.`]);
  }
  function run() { setRunning({ html, css, js }); setMessages((current) => [...current.slice(-3), "Aperçu actualisé."]); }
  function save() { localStorage.setItem(storageKey, JSON.stringify({ html, css, js, template: templateId })); setMessages((current) => [...current.slice(-3), "Votre brouillon est sauvegardé sur cet appareil."]); }
  function reset() { applyTemplate(templateId); }

  return <section className="code-sandbox" aria-label="Bac à sable de pratique">
    <div className="sandbox-header"><div><p className="sandbox-kicker"><Sparkles size={15} /> ATELIER PRATIQUE</p><h2>Écrivez, exécutez, observez.</h2><p>Ce bac à sable est isolé du reste de ME Academy. Il exécute uniquement votre HTML, votre CSS et votre JavaScript dans l’aperçu ci-dessous. N’y collez jamais de mot de passe, clé ou donnée réelle.</p></div><div className="sandbox-status"><span><CheckCircle2 size={15} /> Exécution isolée</span><span><Save size={15} /> Brouillon local</span></div></div>
    <div className="sandbox-challenge"><Braces size={20} /><div><strong>Défi lié à votre module</strong><p>{practicePrompt}</p></div></div>
    <div className="sandbox-toolbar"><div className="template-picker"><span>Modèle de départ</span><button type="button" className={templateOpen ? "template-picker__trigger is-open" : "template-picker__trigger"} aria-haspopup="listbox" aria-expanded={templateOpen} onClick={() => setTemplateOpen((current) => !current)}>{activeTemplate.label}<ChevronDown size={15} /></button>{templateOpen && <div className="template-picker__menu" role="listbox" aria-label="Modèle de départ">{templates.map((template) => <button type="button" role="option" aria-selected={template.id === templateId} key={template.id} onClick={() => applyTemplate(template.id)}><span>{template.label}</span>{template.id === templateId && <Check size={14} />}</button>)}</div>}</div><p>{activeTemplate.note}</p><div><button onClick={reset}><RotateCcw size={15} /> Réinitialiser</button><button onClick={save}><Save size={15} /> Sauvegarder</button><button className="sandbox-run" onClick={run}><Play size={16} /> Exécuter</button></div></div>
    <div className="sandbox-grid"><div className="sandbox-editors"><Editor label="HTML" icon={<Code2 size={15} />} value={html} onChange={setHtml} hint="Structure et contenu de la page" /><Editor label="CSS" icon={<Sparkles size={15} />} value={css} onChange={setCss} hint="Couleur, espace et mise en page" /><Editor label="JavaScript" icon={<TerminalSquare size={15} />} value={js} onChange={setJs} hint="Comportement et interactions" /></div><div className="sandbox-preview"><div className="preview-label"><span><Eye size={15} /> Aperçu de votre page</span><small>iframe isolée</small></div><iframe title="Aperçu de votre code" sandbox="allow-scripts" srcDoc={srcDoc} /><div className="sandbox-console" aria-live="polite">{messages.map((message, index) => <p key={`${message}-${index}`}>{message}</p>)}</div></div></div>
  </section>;
}

function Editor({ label, icon, value, onChange, hint }: { label: string; icon: ReactNode; value: string; onChange: (value: string) => void; hint: string }) {
  const editorRef = useRef<HTMLPreElement>(null);
  useEffect(() => { if (editorRef.current && editorRef.current.innerText !== value) editorRef.current.innerText = value; }, [value]);
  return <section className="sandbox-editor"><span><b>{icon}{label}</b><small>{hint}</small></span><pre ref={editorRef} className="sandbox-editor__surface" contentEditable suppressContentEditableWarning spellCheck={false} role="textbox" aria-multiline="true" aria-label={`Éditeur ${label}`} onInput={(event) => onChange(event.currentTarget.innerText)}>{value}</pre></section>;
}
