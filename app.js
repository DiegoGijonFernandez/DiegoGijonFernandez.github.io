/* ==========================================================================
   Diego Gijón Fernández — Interactive Editorial CV & AI Lab
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------------- 1. I18N DICTIONARY (ES / EN) ---------------------- */
  const I18N = {
    es: {
      nav_agents: 'Agentes LLM',
      nav_vision: 'dorsAI',
      nav_fraud: 'Fraude',
      nav_freelance: 'Freelance',
      nav_lab: 'Proyectos',
      nav_timeline: 'Trayectoria',
      nav_stack: 'Stack',
      nav_contact: 'Contacto',
      btn_fast: 'Versión rápida',
      btn_full: 'Versión completa',
      hero_eyebrow: 'PORTFOLIO INTERACTIVO · MADRID / EUROPA',
      hero_role: 'AI & ML Software Engineer · Nordex Group',
      hero_bio: 'Ingeniero de IA con base en Bioinformática e Ingeniería del Software. Diseño sistemas agénticos con LLMs, visión por computador, modelos de Machine Learning y proyectos freelance a medida.',
      cta_cv: '↓ Descargar CV (PDF)',
      cta_fiverr: 'Contratar en Fiverr ↗',
      cta_talk: 'Hablemos →',
      q1_t: 'Sistemas Agénticos & RAG',
      q1_d: 'Nordex Group · CreativeData · UMA',
      q2_t: 'dorsAI · YOLOv8/v11 + OCR',
      q2_d: 'Detección orientada de dorsales en carrera',
      q3_t: 'Fraude · 96,27% Recall',
      q3_d: '590.000+ transacciones · simulador interactivo',
      q4_t: 'Webs, Agentes IA y Automatización',
      q4_d: 'Proyectos a medida para empresas y clientes',
      fl_eye: 'FREELANCE · FIVERR & MALT',
      fl_title: 'Servicios freelance para empresas y clientes',
      fl_lead: 'Además de mi trabajo como ingeniero de IA, desarrollo webs a medida, chatbots/agentes IA y automatizaciones en Python por encargo para pymes, clínicas y startups con contratación directa en Fiverr y Malt.',
      fl_btn_fiverr: 'Contratar en Fiverr ↗',
      fl_btn_malt: 'Ver perfil en Malt ↗',
      sv1_h: 'Webs y landing pages a medida',
      sv1_p: 'Sitios rápidos, claros y adaptados a móvil en React, Next.js o HTML/CSS limpio, enfocados a captar clientes y bien estructurados para SEO local y técnico.',
      sv2_h: 'Agentes de IA, chatbots y sistemas RAG',
      sv2_p: 'Asistentes conectados a tus documentos, bases de datos o citas para atender clientes 24/7, responder con fuentes citadas y ejecutar acciones en tu CRM.',
      sv3_h: 'Automatización con Python, APIs e IA',
      sv3_p: 'Scripts, integraciones de APIs, extracción de datos y pipelines automáticos para eliminar tareas repetitivas en operaciones, finanzas o reportes.',
      sv4_h: 'Aplicaciones full-stack y MVPs SaaS',
      sv4_p: 'Desarrollo completo de productos web con frontend en React y backend en Python/FastAPI listos para lanzar, validar con usuarios y escalar.',
      sv_link: 'Ver servicio en Fiverr ↗',
      pr_solsona: 'Web corporativa completa desarrollada para consultoría independiente de seguridad alimentaria, calidad y medio ambiente en Granada (ISO 22000, FSSC 22000, BRCGS, IFS, APPCC).',
      pr_solsona_lnk: 'Visitar web en vivo ↗',
      badge_avail: 'DISPONIBLE PARA NUEVOS RETOS',
      s1_eye: '01 · ARQUITECTURAS AGÉNTICAS & LLMS EN PRODUCCIÓN',
      s1_title: 'AGENTES QUE ORQUESTAN DATOS REALES',
      s1_lead: 'De la investigación a entornos corporativos: diseño flujos multi-agente con recuperación contextual (RAG), servidores MCP, modelos Hugging Face ajustados y despliegue cloud en Azure y Databricks.',
      s2_eye: '02 · TFM · VISIÓN POR COMPUTADOR & OCR',
      s2_title: 'DORSAI: LECTURA DE DORSALES EN MOVIMIENTO',
      s2_lead: 'Trabajo Fin de Máster en IA y Cloud Computing (UNIR): pipeline automatizado extremo a extremo que combina cajas delimitadoras orientadas (YOLOv8/v11 OBB), corrección de perspectiva OpenCV y PaddleOCR.',
      v_p0: 'Caso 01 · Dorsal inclinado (18°)',
      v_p1: 'Caso 02 · Multitud y oclusión',
      v_p2: 'Caso 03 · Alta velocidad (blur)',
      v_p3: 'Caso 04 · Contraluz extremo',
      v_k1: 'Detección con Oriented Bounding Boxes',
      v_k2: 'Extracción robusta sobre crops rectificados',
      v_repo: 'Ver pipeline YOLO + Vision-LLM en GitHub ↗',
      s3_eye: '03 · MACHINE LEARNING FINANCIERO · RISK ANALYTICS',
      s3_title: 'INTENTA COLARLE UNA TRANSACCIÓN',
      s3_lead: 'Clasificador supervisado Random Forest entrenado sobre más de 590.000 registros altamente desbalanceados (1,2% de fraude), optimizado para maximizar el recall bajo cumplimiento FCA y minimización de datos GDPR.',
      p1_h: '590k+ registros',
      p1_p: 'Limpieza de datos, ingeniería de variables temporales y selección de features con Pandas y Scikit-Learn.',
      p2_h: '1,2% fraude real',
      p2_p: 'Pesos balanceados de clase (balanced class weighting) para evitar que el modelo ignore la clase minoritaria.',
      p3_h: '96,27% Recall',
      p3_p: 'Ensemble Random Forest calibrado para atrapar casi la totalidad de operaciones fraudulentas en milisegundos.',
      p4_h: 'FCA & GDPR',
      p4_p: 'Trazabilidad de decisiones, minimización de PII y umbrales auditables para cumplimiento normativo.',
      f_sim_h: 'Mapa interactivo de riesgo',
      f_sim_p: 'Haz clic en cualquier punto del relieve (hora del día × importe) para lanzar una transacción sintética y ver si el modelo la bloquea. Ajusta el umbral de decisión para explorar el compromiso recall/precisión.',
      f_thresh: 'Umbral de alerta del Random Forest:',
      f_k1: 'Recall sobre fraude',
      f_k2: 'Precisión estimada',
      f_k3: 'Transacciones entrenadas',
      f_k4: 'Tasa base de fraude',
      f_canvas_h: 'SUPERFICIE DE RIESGO · CLIC PARA PROBAR',
      s4_eye: '04 · LABORATORIO INTERACTIVO & PROYECTOS I+D',
      s4_title: '¿TE ATREVES A JUGAR CONTRA MI RED NEURONAL?',
      s4_lead: 'En Pong AI Evolution diseñé un agente autónomo con el algoritmo evolutivo NEAT que evoluciona topologías neuronales sin backpropagation. Aquí puedes ver su red disparando en tiempo real o enfrentarte directamente a ella.',
      pong_watch: 'Ver IA vs IA (NEAT)',
      pong_play: 'Juega tú (ratón / ↑↓)',
      pr1_h: 'Assistive Care Device for Dementia',
      pr1_p: 'Sistema IoT con visión por computador en tiempo real para prevención de incendios domésticos en personas con demencia, enviando alertas BLE con feedback háptico y sonoro a una pulsera wearable.',
      pr2_h: 'Agentic Comedic Chatbot',
      pr2_p: 'Aplicación web conversacional full-stack integrada con la API de OpenAI: gestión de estado por hilos, streaming asíncrono de baja latencia e ingeniería de system prompts.',
      pr3_h: 'LLM + YOLO Number Plate Detector',
      pr3_p: 'Framework extremo a extremo de reconocimiento automático de matrículas que combina detección en tiempo real con YOLO fine-tuneado y refinamiento contextual mediante Vision-LLMs.',
      pr4_h: 'Predicción Clínica en Cáncer de Mama',
      pr4_p: 'Modelado multivariante sobre variables clínicas para predecir la respuesta patológica completa (RCP) en pacientes oncológicas, uniendo mi base en Ingeniería de la Salud con Data Mining.',
      s5_eye: '05 · TRAYECTORIA & FORMACIÓN',
      s5_title: 'DE BIOINFORMÁTICA A IA EN PRODUCCIÓN',
      odo_lbl: 'AÑO EN FOCO',
      odo_note: 'Desplázate para recorrer cada etapa profesional y académica desde 2021 hasta hoy.',
      ms1: 'Diseño de soluciones LLM corporativas con Hugging Face y pipelines Transformer propios; flujos agénticos con ClaudeCode, Azure AI Foundry y RAG; y conexiones de pipelines de datos en Databricks.',
      ms2: 'Desarrollo de workflows agénticos con LangGraph, MCP y RAG integrando orquestación de herramientas y recuperación de contexto. Pipelines de embeddings con bases vectoriales, APIs REST y Microsoft Azure.',
      ms3_h: 'MSc in Artificial Intelligence & Cloud Computing',
      ms3: 'Especialización en diseño, entrenamiento y despliegue de modelos ML/DL (PyTorch, TensorFlow) y arquitecturas cloud (Azure, AWS). TFM: dorsAI, detección y lectura automática de dorsales con YOLO + PaddleOCR.',
      ms4: 'Desarrollo de herramientas impulsadas por LLMs y agentes autónomos de IA para evaluación en Espacios de Datos federados, combinando backends Python de alto rendimiento con frameworks de IA.',
      ms5: 'Desarrollo de redes neuronales para Machine Learning y analítica de ciberseguridad. Evaluación académica con distinción máxima (10/10).',
      ms6_h: 'Computer Science & Software Engineering (Exchange)',
      ms6: 'Estancia internacional centrada en Machine Learning, flujos agénticos (LangGraph, RAG, MCP), Hugging Face, bases de datos vectoriales, Java y arquitecturas RESTful.',
      ms7_h: 'Grado en Ingeniería de la Salud (Bioinformática)',
      ms7: 'Sólida formación en Python, R, SQL, análisis de datos y algoritmos de Machine Learning. TFG enfocado en diseño, entrenamiento y evaluación de arquitecturas de redes neuronales profundas.',
      s6_eye: '06 · STACK TÉCNICO, CERTIFICACIONES E IDIOMAS',
      s6_title: 'HERRAMIENTAS DEL DÍA A DÍA',
      st_all: 'Todo',
      st_certs: 'Certificaciones e Idiomas',
      st_c_h: 'Certificaciones',
      st_l_h: 'Idiomas & Movilidad',
      s7_eye: '07 · CONTACTO DIRECTO',
      s7_lead: 'Abierto a retos en IA Generativa, Sistemas Agénticos, Machine Learning e Ingeniería de Software en Madrid, híbrido, remoto o Europa.',
      btn_copy: 'Copiar correo',
      r_exp: 'Experiencia',
      r_edu: 'Formación',
      r_proj: 'Proyectos destacados',
      r_stack: 'Stack, Certificaciones e Idiomas',
      back_top: 'Volver arriba ↑',
      att_word: 'HABLAMOS',
      toast_copied: 'Correo copiado al portapapeles'
    },
    en: {
      nav_agents: 'LLM Agents',
      nav_vision: 'dorsAI',
      nav_fraud: 'Fraud ML',
      nav_freelance: 'Freelance',
      nav_lab: 'Projects',
      nav_timeline: 'Timeline',
      nav_stack: 'Stack',
      nav_contact: 'Contact',
      btn_fast: 'Quick CV',
      btn_full: 'Full experience',
      hero_eyebrow: 'INTERACTIVE PORTFOLIO · MADRID / EUROPE',
      hero_role: 'AI & ML Software Engineer · Nordex Group',
      hero_bio: 'AI Engineer with a background in Bioinformatics and Software Engineering. I build production-ready agentic LLM systems, computer vision pipelines, Machine Learning models, and custom freelance projects.',
      cta_cv: '↓ Download CV (PDF)',
      cta_fiverr: 'Hire on Fiverr ↗',
      cta_talk: "Let's talk →",
      q1_t: 'Agentic AI & RAG Systems',
      q1_d: 'Nordex Group · CreativeData · UMA',
      q2_t: 'dorsAI · YOLOv8/v11 + OCR',
      q2_d: 'Oriented race bib detection pipeline',
      q3_t: 'Fraud · 96.27% Recall',
      q3_d: '590,000+ transactions · interactive simulator',
      q4_t: 'Websites, AI Agents & Automation',
      q4_d: 'Custom freelance builds for clients & businesses',
      fl_eye: 'FREELANCE · FIVERR & MALT',
      fl_title: 'Freelance services for teams & businesses',
      fl_lead: 'Alongside my AI engineering role, I build custom websites, AI chatbots/agents, and Python automations for SMEs, clinics, and startups—hire directly on Fiverr or Malt.',
      fl_btn_fiverr: 'Hire on Fiverr ↗',
      fl_btn_malt: 'View Malt profile ↗',
      sv1_h: 'Custom websites & landing pages',
      sv1_p: 'Fast, responsive websites in React, Next.js, or clean HTML/CSS structured for SEO and clear customer conversion.',
      sv2_h: 'AI agents, chatbots & RAG systems',
      sv2_p: 'Assistants connected to your documents, databases, or calendars for 24/7 support, cited answers, and CRM actions.',
      sv3_h: 'Python workflow & AI automation',
      sv3_p: 'Scripts, API integrations, data extraction, and automated pipelines to eliminate repetitive operational work.',
      sv4_h: 'Full-stack web apps & SaaS MVPs',
      sv4_p: 'End-to-end web products combining React frontends with Python/FastAPI backends ready to launch and scale.',
      sv_link: 'View gig on Fiverr ↗',
      pr_solsona: 'Complete corporate website built for an independent food safety, quality, and environmental consultancy in Granada (ISO 22000, FSSC 22000, BRCGS, IFS, HACCP).',
      pr_solsona_lnk: 'Visit live site ↗',
      badge_avail: 'OPEN TO NEW CHALLENGES',
      s1_eye: '01 · AGENTIC ARCHITECTURES & ENTERPRISE LLMS',
      s1_title: 'AGENTS THAT ORCHESTRATE REAL DATA',
      s1_lead: 'From applied R&D to enterprise deployments: multi-agent workflows with contextual retrieval (RAG), MCP tool servers, fine-tuned Hugging Face models, and cloud pipelines on Azure & Databricks.',
      s2_eye: '02 · MASTER THESIS · COMPUTER VISION & OCR',
      s2_title: 'DORSAI: READING RACE BIBS IN MOTION',
      s2_lead: 'MSc Thesis in AI & Cloud Computing (UNIR): end-to-end automated pipeline combining Oriented Bounding Boxes (YOLOv8/v11 OBB), OpenCV perspective rectification, and PaddleOCR.',
      v_p0: 'Case 01 · Tilted Bib (18°)',
      v_p1: 'Case 02 · Crowd & Occlusion',
      v_p2: 'Case 03 · High Speed (Motion Blur)',
      v_p3: 'Case 04 · Harsh Backlight',
      v_k1: 'Oriented Bounding Box detection',
      v_k2: 'Robust extraction on warped crops',
      v_repo: 'Inspect YOLO + Vision-LLM pipeline on GitHub ↗',
      s3_eye: '03 · FINANCIAL MACHINE LEARNING · RISK ANALYTICS',
      s3_title: 'TRY TO SLIP A TRANSACTION PAST IT',
      s3_lead: 'Supervised Random Forest trained on 590,000+ severely imbalanced transactions (1.2% fraud rate), tuned for maximum recall with FCA compliance and GDPR data minimization.',
      p1_h: '590k+ records',
      p1_p: 'Data cleansing, temporal feature engineering, and feature selection using Pandas and Scikit-Learn.',
      p2_h: '1.2% fraud rate',
      p2_p: 'Balanced class weighting so rare fraudulent events are prioritized instead of drowned out by majority noise.',
      p3_h: '96.27% Recall',
      p3_p: 'Calibrated Random Forest ensemble capturing nearly all fraudulent activity within milliseconds.',
      p4_h: 'FCA & GDPR',
      p4_p: 'Auditable thresholds, PII minimization, and interpretable risk factors for financial compliance.',
      f_sim_h: 'Interactive Risk Surface',
      f_sim_p: 'Click anywhere on the terrain (hour of day × amount) to drop a synthetic transaction and inspect the Random Forest score. Drag the threshold slider to explore the recall/precision trade-off.',
      f_thresh: 'Random Forest alert threshold:',
      f_k1: 'Fraud Recall',
      f_k2: 'Estimated Precision',
      f_k3: 'Trained Transactions',
      f_k4: 'Baseline Fraud Rate',
      f_canvas_h: 'RISK SURFACE · CLICK TO TEST',
      s4_eye: '04 · INTERACTIVE LAB & APPLIED R&D',
      s4_title: 'DARE TO PLAY AGAINST MY NEURAL NET?',
      s4_lead: 'In Pong AI Evolution I built an autonomous agent using NEAT neuroevolution to evolve neural topologies without backpropagation. Watch its synapses fire live or challenge it directly.',
      pong_watch: 'Watch AI vs AI (NEAT)',
      pong_play: 'Play yourself (mouse / ↑↓)',
      pr1_h: 'Assistive Care Device for Dementia',
      pr1_p: 'Real-time computer vision IoT monitoring system for domestic fire hazard prevention, dispatching BLE haptic and audible wristband alerts.',
      pr2_h: 'Agentic Comedic Chatbot',
      pr2_p: 'Full-stack conversational web app integrated with OpenAI APIs featuring thread state management, low-latency async streaming, and system prompt engineering.',
      pr3_h: 'LLM + YOLO Number Plate Detector',
      pr3_p: 'End-to-end Automatic Number Plate Recognition (ANPR) pipeline pairing fine-tuned YOLO real-time detection with Vision-LLM contextual text refinement.',
      pr4_h: 'Breast Cancer Clinical ML',
      pr4_p: 'Multivariate clinical modeling to predict pathological complete response (pCR) in breast cancer patients, bridging Health Engineering and Data Mining.',
      s5_eye: '05 · CAREER & EDUCATION TIMELINE',
      s5_title: 'FROM BIOINFORMATICS TO PRODUCTION AI',
      odo_lbl: 'YEAR IN FOCUS',
      odo_note: 'Scroll to move through every professional and academic milestone from 2021 to today.',
      ms1: 'Built enterprise LLM solutions with fine-tuned Hugging Face models & custom Transformer pipelines; agentic workflows with ClaudeCode, Azure AI Foundry & RAG; Databricks data pipeline connections.',
      ms2: 'Built agentic AI workflows using LangGraph, MCP, and RAG with tool orchestration and context retrieval. Implemented embedding pipelines with vector databases, REST APIs, and Microsoft Azure.',
      ms3_h: 'MSc in Artificial Intelligence & Cloud Computing',
      ms3: 'Specialized in designing, training, and deploying ML/DL models (PyTorch, TensorFlow) and cloud architectures (Azure, AWS). Thesis: dorsAI automated YOLO + PaddleOCR system.',
      ms4: 'Developed LLM-powered tools and autonomous AI agents for federated Data Spaces, combining high-performance Python backends with modern AI frameworks.',
      ms5: 'Developed neural networks for machine learning and cybersecurity analytics. Awarded maximum performance evaluation (Grade: 10/10).',
      ms6_h: 'Computer Science & Software Engineering (Exchange)',
      ms6: 'International exchange focused on Machine Learning, Agentic Workflows (LangGraph, RAG, MCP), Hugging Face, Vector Databases, Java, and RESTful APIs.',
      ms7_h: 'BSc in Health Engineering (Bioinformatics)',
      ms7: 'Strong foundation in Python, R, SQL, Data Analysis, and Machine Learning. Bachelor thesis on designing, training, and evaluating deep neural network architectures.',
      s6_eye: '06 · TECH STACK, CERTIFICATIONS & LANGUAGES',
      s6_title: 'TOOLS I SHIP WITH',
      st_all: 'All',
      st_certs: 'Certifications & Languages',
      st_c_h: 'Certifications',
      st_l_h: 'Languages & Mobility',
      s7_eye: '07 · DIRECT CONTACT',
      s7_lead: 'Open to Generative AI, Agentic Systems, Machine Learning, and AI Software Engineering roles in Madrid, hybrid, remote, or across Europe.',
      btn_copy: 'Copy email',
      r_exp: 'Experience',
      r_edu: 'Education',
      r_proj: 'Selected Projects',
      r_stack: 'Stack, Certifications & Languages',
      back_top: 'Back to top ↑',
      att_word: "LET'S TALK",
      toast_copied: 'Email copied to clipboard'
    }
  };

  let lang = 'es';

  function splitWaveText(el, text) {
    el.innerHTML = '';
    [...text].forEach((ch, idx) => {
      const span = document.createElement('span');
      span.className = 'c';
      span.style.setProperty('--i', idx);
      span.innerHTML = ch === ' ' ? '&nbsp;' : ch;
      el.appendChild(span);
    });
  }

  function buildAttWord(word) {
    const att = document.getElementById('attWord');
    if (!att) return;
    att.innerHTML = '';
    [...word].forEach((ch) => {
      const span = document.createElement('span');
      span.innerHTML = ch === ' ' ? '&nbsp;' : ch;
      att.appendChild(span);
    });
  }

  function applyLanguage(newLang) {
    lang = newLang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-wave]').forEach((el) => {
      const key = el.getAttribute('data-i18n-wave');
      if (dict[key]) splitWaveText(el, dict[key]);
    });
    buildAttWord(dict.att_word);
    const btnFast = document.querySelector('#btnRapida span');
    if (btnFast) {
      btnFast.textContent = document.body.classList.contains('modo-rapido') ? dict.btn_full : dict.btn_fast;
    }
    document.getElementById('btnLang').textContent = lang === 'es' ? 'EN' : 'ES';
  }

  /* ---------------------- 2. NAVBAR, THEME, FAST MODE ---------------------- */
  const progressBar = document.getElementById('progress');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  document.getElementById('btnTheme').addEventListener('click', (e) => {
    const isLight = document.documentElement.classList.toggle('claro');
    e.currentTarget.textContent = isLight ? '🌙' : '☀️';
  });

  document.getElementById('btnLang').addEventListener('click', () => {
    applyLanguage(lang === 'es' ? 'en' : 'es');
  });

  document.getElementById('btnRapida').addEventListener('click', (e) => {
    const fast = document.body.classList.toggle('modo-rapido');
    e.currentTarget.classList.toggle('active', fast);
    const span = e.currentTarget.querySelector('span');
    span.textContent = fast ? I18N[lang].btn_full : I18N[lang].btn_fast;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('btnCopyEmail').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('gijonfernandezdiego@gmail.com');
    } catch (_) {}
    const toast = document.getElementById('toast');
    toast.textContent = I18N[lang].toast_copied;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  });

  /* ---------------------- 3. INTERSECTION REVEALS & NAV SPY ---------------------- */
  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-r]').forEach((el) => revObs.observe(el));

  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  document.querySelectorAll('#completa section[id]').forEach((s) => secObs.observe(s));

  /* ---------------------- 4. STATIC EDITORIAL PORTRAIT (NO SLICING) ---------------------- */
  // Portrait rendered as clean static <img> in HTML for crisp, distortion-free presentation.

  /* ---------------------- 5. AGENT PIPELINE LIVE GRAPH ---------------------- */
  (function initAgentGraph() {
    const canvas = document.getElementById('agentCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const SCENARIOS = {
      nordex: {
        metric: 'Azure + RAG',
        role: 'AI Operations Strategist — Nordex Group',
        desc: 'Construcción de soluciones LLM empresariales con modelos Hugging Face fine-tuneados, pipelines Transformer propios, orquestación agéntica con ClaudeCode + Azure AI Foundry y conexiones de datos en Databricks.',
        title: 'PIPELINE EN VIVO · NORDEX ENTERPRISE LLM',
        trace: 'TRACE: Query → Azure AI Foundry → Fine-tuned HF + RAG (top-k=6) → Databricks → Grounded Output',
        bars: [['Orquestación', 95, 'var(--blue)'], ['RAG / Vector', 93, 'var(--cyan)'], ['Cloud / APIs', 92, 'var(--yellow)']],
        chips: ['Azure AI Foundry', 'Hugging Face', 'RAG', 'ClaudeCode', 'Databricks'],
        activeNodes: [0, 1, 2, 4, 5]
      },
      creative: {
        metric: 'LangGraph + MCP',
        role: 'AI Engineer Intern — CreativeData (Madrid)',
        desc: 'Desarrollo de workflows agénticos en producción con LangGraph, servidores MCP y recuperación RAG sobre bases de datos vectoriales, APIs REST y despliegue en Microsoft Azure.',
        title: 'PIPELINE EN VIVO · CREATIVEDATA LANGGRAPH + MCP',
        trace: 'TRACE: User Task → LangGraph State Machine → MCP Tool Call + Vector DB → Verified JSON',
        bars: [['LangGraph', 96, 'var(--blue)'], ['MCP Tools', 94, 'var(--cyan)'], ['Vector DBs', 91, 'var(--yellow)']],
        chips: ['LangGraph', 'MCP', 'RAG', 'Vector Databases', 'REST APIs', 'Azure'],
        activeNodes: [0, 1, 2, 3, 5]
      },
      uma: {
        metric: 'Data Spaces',
        role: 'Software Engineer — Universidad de Málaga',
        desc: 'Agentes autónomos de IA y herramientas LLM para evaluación de expresiones en Espacios de Datos federados, integrados sobre backends Python de alto rendimiento.',
        title: 'PIPELINE EN VIVO · FEDERATED DATA SPACES',
        trace: 'TRACE: Federated Policy → Python Backend → Autonomous AI Agent → Expression Evaluation',
        bars: [['Python APIs', 95, 'var(--blue)'], ['AI Agents', 92, 'var(--cyan)'], ['Data Spaces', 89, 'var(--yellow)']],
        chips: ['Python', 'Autonomous Agents', 'LLMs', 'Federated Data Spaces', 'Full-Stack'],
        activeNodes: [0, 1, 3, 5]
      },
      databricks: {
        metric: 'ETL + Vectors',
        role: 'Data & Embedding Pipelines — Cloud Scale',
        desc: 'Conexiones ETL automatizadas en Databricks y Microsoft Azure que ingieren, limpian, trocean (chunking) e indexan documentos corporativos en almacenes vectoriales para consulta instantánea.',
        title: 'PIPELINE EN VIVO · DATABRICKS EMBEDDING ETL',
        trace: 'TRACE: Raw Sources → Databricks ETL → Chunking + Embeddings → Vector Store → Live API',
        bars: [['Databricks', 90, 'var(--blue)'], ['Embeddings', 94, 'var(--cyan)'], ['ETL / SQL', 92, 'var(--yellow)']],
        chips: ['Databricks', 'SQL', 'ETL Pipelines', 'Embeddings', 'Docker', 'CI/CD'],
        activeNodes: [0, 2, 4, 5]
      }
    };

    let current = 'nordex';
    const nodes = [
      { id: 0, label: 'User / API', x: 78, y: 190, color: '#5564FF' },
      { id: 1, label: 'LangGraph\nRouter', x: 220, y: 115, color: '#19D3FF' },
      { id: 2, label: 'Vector DB\n(RAG)', x: 220, y: 270, color: '#19D3FF' },
      { id: 3, label: 'MCP Tool\nServers', x: 395, y: 105, color: '#FFE500' },
      { id: 4, label: 'Azure AI /\nDatabricks', x: 395, y: 275, color: '#FFE500' },
      { id: 5, label: 'Verified\nOutput', x: 560, y: 190, color: '#FF3D14' }
    ];
    const edges = [[0,1],[0,2],[1,2],[1,3],[1,4],[2,4],[3,5],[4,5],[2,5]];

    function selectScenario(key) {
      current = key;
      const sc = SCENARIOS[key];
      document.getElementById('agentMetric').textContent = sc.metric;
      document.getElementById('agentRole').textContent = sc.role;
      document.getElementById('agentDesc').textContent = sc.desc;
      document.getElementById('agentGraphTitle').textContent = sc.title;
      document.getElementById('agentTrace').innerHTML = `<span>${sc.trace}</span>`;
      document.getElementById('agentBars').innerHTML = sc.bars.map(([lbl, pct, col]) => `
        <div class="bar-row">
          <span>${lbl}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${col}"></div></div>
          <span class="bar-num">${pct}%</span>
        </div>`).join('');
      document.getElementById('agentChips').innerHTML = sc.chips.map((c) => `<span class="chip">${c}</span>`).join('');
    }

    document.querySelectorAll('#agentPills .pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#agentPills .pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectScenario(btn.dataset.agent);
      });
    });

    function animate(ts) {
      const t = ts / 1000;
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // Subtle coordinate grid
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let x = 32; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 32; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      const active = new Set(SCENARIOS[current].activeNodes);

      // Edges + animated signal pulses
      edges.forEach(([a, b], idx) => {
        const na = nodes[a], nb = nodes[b];
        const isActive = active.has(a) && active.has(b);
        ctx.strokeStyle = isActive ? 'rgba(25,211,255,0.45)' : 'rgba(255,255,255,0.12)';
        ctx.lineWidth = isActive ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.stroke();

        if (isActive) {
          const p = (t * 0.55 + idx * 0.27) % 1;
          const px = na.x + (nb.x - na.x) * p;
          const py = na.y + (nb.y - na.y) * p;
          ctx.fillStyle = p < 0.33 ? '#5564FF' : p < 0.66 ? '#19D3FF' : '#FFE500';
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Nodes
      nodes.forEach((n) => {
        const isOn = active.has(n.id);
        ctx.save();
        ctx.globalAlpha = isOn ? 1 : 0.3;
        ctx.fillStyle = '#1b1422';
        ctx.strokeStyle = isOn ? n.color : '#4c4354';
        ctx.lineWidth = isOn ? 2.4 : 1.2;
        ctx.beginPath();
        ctx.roundRect(n.x - 56, n.y - 30, 112, 60, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '600 12px "Instrument Sans", sans-serif';
        ctx.textAlign = 'center';
        const lines = n.label.split('\n');
        lines.forEach((ln, i) => {
          ctx.fillText(ln, n.x, n.y + (lines.length === 1 ? 4 : (i === 0 ? -4 : 13)));
        });
        ctx.restore();
      });

      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  })();

  /* ---------------------- 6. DORSAI VISION + OBB INSPECTOR ---------------------- */
  (function initVision() {
    const canvas = document.getElementById('visionCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const SCENES = [
      { bib: '4821', angle: -18.4, conf: '97,8%', bars: [98.2, 96.4, 97.8, 99.1], cx: 310, cy: 205, blur: 0, dark: 0.12, crowd: false,
        cap: 'Las cajas orientadas (OBB) eliminan el ruido de fondo y corrigen la rotación del torso antes de pasar el recorte al reconocedor OCR.' },
      { bib: '1049', angle: 11.2, conf: '95,4%', bars: [96.1, 94.8, 95.4, 98.0], cx: 345, cy: 210, blur: 0, dark: 0.18, crowd: true,
        cap: 'En salidas masivas con varios corredores solapados, el filtrado espacial por confianza y geometría aísla cada dorsal individual sin duplicados.' },
      { bib: '7390', angle: -7.5, conf: '94,1%', bars: [95.0, 93.2, 94.1, 97.2], cx: 280, cy: 195, blur: 4, dark: 0.15, crowd: false,
        cap: 'Incluso con motion blur en sprints, el preprocesamiento de contraste y la rectificación homográfica mantienen la legibilidad de cada dígito.' },
      { bib: '2615', angle: 14.8, conf: '96,3%', bars: [97.4, 95.9, 96.3, 98.5], cx: 320, cy: 200, blur: 1, dark: 0.42, crowd: false,
        cap: 'Bajo contraluz intenso en exteriores, la normalización adaptativa recupera los bordes tipográficos antes de la inferencia PaddleOCR.' }
    ];

    let idx = 0;

    function updateScene(i) {
      idx = i;
      const s = SCENES[i];
      document.getElementById('visionMeta').textContent = `BIB #${s.bib} · θ = ${s.angle}°`;
      document.getElementById('visionConf').textContent = s.conf;
      document.getElementById('visionCaption').textContent = s.cap;
      const labels = ['YOLOv11 OBB', 'Warp OpenCV', 'PaddleOCR', 'Post-filtro'];
      const cols = ['var(--blue)', 'var(--cyan)', 'var(--yellow)', 'var(--red)'];
      document.getElementById('visionBars').innerHTML = s.bars.map((v, k) => `
        <div class="bar-row">
          <span>${labels[k]}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${v}%;background:${cols[k]}"></div></div>
          <span class="bar-num">${v.toFixed(1).replace('.', ',')}%</span>
        </div>`).join('');
    }

    document.querySelectorAll('#visionPills .pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#visionPills .pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        updateScene(Number(btn.dataset.scene));
      });
    });

    function drawVision(ts) {
      const t = ts / 1000;
      const s = SCENES[idx];
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = '#120e17';
      ctx.fillRect(0, 0, W, H);

      // Stylized track / background perspective lines
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 310 + i * 16);
        ctx.lineTo(W, 290 + i * 16);
        ctx.stroke();
      }

      // Optional crowd silhouettes
      if (s.crowd) {
        [165, 480].forEach((ox) => {
          ctx.fillStyle = 'rgba(255,255,255,0.08)';
          ctx.beginPath();
          ctx.roundRect(ox - 55, 110, 110, 210, 28);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(ox, 72, 26, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Main runner torso silhouette
      ctx.save();
      ctx.translate(s.cx, s.cy);
      ctx.rotate((s.angle * Math.PI) / 180);
      ctx.fillStyle = s.dark > 0.3 ? '#1e1828' : '#2a2235';
      ctx.beginPath();
      ctx.roundRect(-90, -110, 180, 230, 36);
      ctx.fill();

      // Bib card on torso
      ctx.fillStyle = s.dark > 0.3 ? '#b8b2c2' : '#f4f2f8';
      ctx.fillRect(-68, -42, 136, 84);
      ctx.fillStyle = '#5564FF';
      ctx.fillRect(-68, -42, 136, 12);

      // Bib digits
      ctx.fillStyle = '#17121B';
      ctx.font = '900 42px "Anybody", "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (s.blur > 0) {
        ctx.globalAlpha = 0.35;
        ctx.fillText(s.bib, -s.blur, 8);
        ctx.fillText(s.bib, s.blur, 8);
        ctx.globalAlpha = 1;
      }
      ctx.fillText(s.bib, 0, 8);

      // Animated YOLO Oriented Bounding Box (OBB)
      const pulse = 1 + Math.sin(t * 4) * 0.015;
      ctx.scale(pulse, pulse);
      ctx.strokeStyle = '#19D3FF';
      ctx.lineWidth = 2.6;
      ctx.strokeRect(-76, -50, 152, 100);

      // Corner markers
      ctx.fillStyle = '#FFE500';
      [[-76,-50],[76,-50],[-76,50],[76,50]].forEach(([x,y]) => {
        ctx.fillRect(x - 4, y - 4, 8, 8);
      });

      // Label tag
      ctx.fillStyle = '#19D3FF';
      ctx.fillRect(-76, -72, 146, 20);
      ctx.fillStyle = '#17121B';
      ctx.font = '700 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`OBB ${s.conf} · ${s.angle}°`, -70, -61);
      ctx.restore();

      // Scanning laser line
      const scanY = ((t * 95) % H);
      const grad = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 18);
      grad.addColorStop(0, 'rgba(25,211,255,0)');
      grad.addColorStop(0.5, 'rgba(25,211,255,0.28)');
      grad.addColorStop(1, 'rgba(25,211,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 18, W, 36);

      // Rectified PaddleOCR mini inset (top-right)
      ctx.fillStyle = 'rgba(23,18,27,0.92)';
      ctx.strokeStyle = '#FFE500';
      ctx.lineWidth = 1.5;
      ctx.fillRect(W - 178, 16, 162, 74);
      ctx.strokeRect(W - 178, 16, 162, 74);
      ctx.fillStyle = '#FFE500';
      ctx.font = '700 10px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('RECTIFIED OCR CROP', W - 168, 32);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 30px "Anybody", sans-serif';
      ctx.fillText(s.bib, W - 168, 68);

      requestAnimationFrame(drawVision);
    }
    requestAnimationFrame(drawVision);
  })();

  /* ---------------------- 7. FRAUD RISK HEATMAP SIMULATOR ---------------------- */
  (function initFraud() {
    const canvas = document.getElementById('fraudCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const slider = document.getElementById('threshSlider');
    const threshVal = document.getElementById('threshVal');
    const kpiRecall = document.getElementById('kpiRecall');
    const kpiPrec = document.getElementById('kpiPrec');
    const readout = document.getElementById('fraudReadout');

    let threshold = 0.42;
    let testPt = { hour: 3.25, amount: 2480 };

    // Deterministic synthetic transaction cloud
    const dots = [];
    for (let i = 0; i < 85; i++) {
      const h = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const a = (Math.sin(i * 78.233) * 43758.5453) % 1;
      dots.push({ hour: Math.abs(h) * 24, amount: Math.pow(Math.abs(a), 1.6) * 4500 });
    }

    function riskScore(hour, amount) {
      // Higher risk late at night (00:00-05:30) and high amounts (>€1200) or velocity bursts
      const night = Math.exp(-Math.pow((hour - 2.6) / 3.4, 2)) + 0.55 * Math.exp(-Math.pow((hour - 23.4) / 2.2, 2));
      const amtFactor = 1 / (1 + Math.exp(-(amount - 1450) / 520));
      const midSpike = 0.35 * Math.exp(-Math.pow((hour - 14.5) / 2.0, 2)) * Math.exp(-Math.pow((amount - 3400) / 900, 2));
      return Math.max(0.02, Math.min(0.99, 0.14 + 0.44 * night + 0.46 * amtFactor + midSpike));
    }

    function heatColor(v) {
      const stops = [
        [0.0, [23, 24, 62]],
        [0.32, [85, 100, 255]],
        [0.58, [25, 211, 255]],
        [0.78, [255, 229, 0]],
        [1.0, [255, 61, 20]]
      ];
      for (let i = 0; i < stops.length - 1; i++) {
        const [t0, c0] = stops[i], [t1, c1] = stops[i + 1];
        if (v >= t0 && v <= t1) {
          const f = (v - t0) / (t1 - t0);
          return `rgb(${Math.round(c0[0] + (c1[0]-c0[0])*f)},${Math.round(c0[1] + (c1[1]-c0[1])*f)},${Math.round(c0[2] + (c1[2]-c0[2])*f)})`;
        }
      }
      return 'rgb(255,61,20)';
    }

    function renderFraud() {
      const W = canvas.width, H = canvas.height;
      const padL = 56, padB = 40, padT = 18, padR = 18;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      ctx.fillStyle = '#110d14';
      ctx.fillRect(0, 0, W, H);

      // Heatmap grid
      const cols = 48, rows = 28;
      const cw = plotW / cols, ch = plotH / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const hour = (c / (cols - 1)) * 24;
          const amount = (1 - r / (rows - 1)) * 4500;
          const score = riskScore(hour, amount);
          ctx.fillStyle = heatColor(score);
          ctx.fillRect(padL + c * cw, padT + r * ch, cw + 0.6, ch + 0.6);
        }
      }

      // Decision boundary contour line
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      let started = false;
      for (let c = 0; c < cols; c++) {
        const hour = (c / (cols - 1)) * 24;
        for (let r = rows - 1; r >= 0; r--) {
          const amount = (1 - r / (rows - 1)) * 4500;
          if (riskScore(hour, amount) >= threshold) {
            const px = padL + c * cw;
            const py = padT + r * ch;
            if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
            break;
          }
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Historical data dots
      dots.forEach((d) => {
        const x = padL + (d.hour / 24) * plotW;
        const y = padT + (1 - d.amount / 4500) * plotH;
        ctx.fillStyle = 'rgba(255,255,255,0.62)';
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Axes labels
      ctx.fillStyle = '#c4bac6';
      ctx.font = '11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      [0, 6, 12, 18, 24].forEach((h) => {
        ctx.fillText(`${String(h).padStart(2, '0')}:00`, padL + (h / 24) * plotW, H - 14);
      });
      ctx.textAlign = 'right';
      [0, 1500, 3000, 4500].forEach((a) => {
        ctx.fillText(`€${a}`, padL - 8, padT + (1 - a / 4500) * plotH + 4);
      });

      // Selected test transaction marker
      const txX = padL + (testPt.hour / 24) * plotW;
      const txY = padT + (1 - testPt.amount / 4500) * plotH;
      const sc = riskScore(testPt.hour, testPt.amount);
      const flagged = sc >= threshold;

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(txX, txY, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = flagged ? '#FF3D14' : '#19D3FF';
      ctx.beginPath();
      ctx.arc(txX, txY, 5, 0, Math.PI * 2);
      ctx.fill();

      const hh = String(Math.floor(testPt.hour)).padStart(2, '0');
      const mm = String(Math.floor((testPt.hour % 1) * 60)).padStart(2, '0');
      const verdictText = flagged
        ? (lang === 'es' ? 'BLOQUEADA (FRAUDE)' : 'BLOCKED (FRAUD)')
        : (lang === 'es' ? 'APROBADA (LEGÍTIMA)' : 'APPROVED (SAFE)');
      readout.innerHTML = `
        <span>TX: ${hh}:${mm} · €${Math.round(testPt.amount).toLocaleString('es-ES')} · Score: <strong>${sc.toFixed(2)}</strong> (umbral ${threshold.toFixed(2)})</span>
        <span class="verdict-flag ${flagged ? 'fraud' : 'safe'}">${verdictText}</span>
      `;
    }

    canvas.addEventListener('click', (e) => {
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * canvas.width;
      const y = ((e.clientY - r.top) / r.height) * canvas.height;
      const padL = 56, padB = 40, padT = 18, padR = 18;
      const hour = Math.max(0, Math.min(24, ((x - padL) / (canvas.width - padL - padR)) * 24));
      const amount = Math.max(0, Math.min(4500, (1 - (y - padT) / (canvas.height - padT - padB)) * 4500));
      testPt = { hour, amount };
      renderFraud();
    });

    slider.addEventListener('input', () => {
      threshold = parseFloat(slider.value);
      threshVal.textContent = threshold.toFixed(2);
      // Realistic recall/precision curve anchored at 96.27% recall at threshold 0.42
      const delta = threshold - 0.42;
      const rec = Math.max(62, Math.min(99.4, 96.27 - delta * 46));
      const prec = Math.max(48, Math.min(97.5, 84.1 + delta * 34));
      kpiRecall.textContent = `${rec.toFixed(2).replace('.', ',')}%`;
      kpiPrec.textContent = `${prec.toFixed(1).replace('.', ',')}%`;
      renderFraud();
    });

    renderFraud();
  })();

  /* ---------------------- 8. PLAYABLE PONG NEAT + LIVE NEURAL TOPOLOGY ---------------------- */
  (function initPong() {
    const canvas = document.getElementById('pongCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const GAME_W = 630; // Left 630px = Pong arena; Right 330px = Live NEAT neural net

    let playMode = false;
    let gen = 14, fitness = 942, scoreL = 0, scoreR = 0;
    const paddleH = 74, paddleW = 10;
    let leftY = H / 2 - paddleH / 2;
    let rightY = H / 2 - paddleH / 2;
    let targetMouseY = H / 2;
    let ball = { x: GAME_W / 2, y: H / 2, vx: 5.2, vy: 3.1 };
    const keys = { up: false, down: false };

    document.getElementById('btnPongAI').addEventListener('click', (e) => {
      playMode = false;
      e.currentTarget.classList.add('active');
      document.getElementById('btnPongPlay').classList.remove('active');
    });
    document.getElementById('btnPongPlay').addEventListener('click', (e) => {
      playMode = true;
      e.currentTarget.classList.add('active');
      document.getElementById('btnPongAI').classList.remove('active');
    });

    canvas.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      targetMouseY = ((e.clientY - r.top) / r.height) * H;
    });
    canvas.addEventListener('touchmove', (e) => {
      const r = canvas.getBoundingClientRect();
      targetMouseY = ((e.touches[0].clientY - r.top) / r.height) * H;
    }, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') keys.up = true;
      if (e.key === 'ArrowDown') keys.down = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowUp') keys.up = false;
      if (e.key === 'ArrowDown') keys.down = false;
    });

    function resetBall(dir) {
      ball = { x: GAME_W / 2, y: H / 2, vx: dir * 5.2, vy: (Math.random() - 0.5) * 5.5 };
    }

    function step() {
      // Left paddle: User or baseline AI
      if (playMode) {
        if (keys.up) targetMouseY -= 7;
        if (keys.down) targetMouseY += 7;
        leftY += (targetMouseY - paddleH / 2 - leftY) * 0.25;
      } else {
        leftY += (ball.y - paddleH / 2 - leftY) * 0.11;
      }
      leftY = Math.max(8, Math.min(H - paddleH - 8, leftY));

      // Right paddle: Evolved NEAT neural network forward pass
      const in1 = (ball.y - (rightY + paddleH / 2)) / H;
      const in2 = (GAME_W - ball.x) / GAME_W;
      const in3 = ball.vy / 8;
      const h1 = Math.tanh(in1 * 3.4 + in3 * 1.1 - in2 * 0.4);
      const h2 = Math.tanh(in1 * 2.2 - in3 * 0.6);
      const h3 = Math.tanh(-in1 * 1.8 + in2 * 0.9);
      const out = Math.tanh(h1 * 2.4 + h2 * 1.5 - h3 * 0.9);

      rightY += out * 6.4;
      rightY = Math.max(8, Math.min(H - paddleH - 8, rightY));

      // Ball physics
      ball.x += ball.vx;
      ball.y += ball.vy;
      if (ball.y < 8 || ball.y > H - 8) ball.vy *= -1;

      // Collisions
      if (ball.x < 28 && ball.y > leftY - 6 && ball.y < leftY + paddleH + 6 && ball.vx < 0) {
        ball.vx = Math.min(9.5, -ball.vx * 1.04);
        ball.vy += ((ball.y - (leftY + paddleH / 2)) / paddleH) * 4.5;
      }
      if (ball.x > GAME_W - 28 && ball.y > rightY - 6 && ball.y < rightY + paddleH + 6 && ball.vx > 0) {
        ball.vx = -Math.min(9.5, ball.vx * 1.04);
        ball.vy += ((ball.y - (rightY + paddleH / 2)) / paddleH) * 4.2;
        fitness += 12;
        document.getElementById('pongFit').textContent = fitness;
      }

      if (ball.x < 0) {
        scoreR++;
        document.getElementById('pongScore').textContent = `${scoreL} — ${scoreR}`;
        resetBall(-1);
      } else if (ball.x > GAME_W) {
        scoreL++;
        gen++;
        document.getElementById('pongGen').textContent = gen;
        document.getElementById('pongScore').textContent = `${scoreL} — ${scoreR}`;
        resetBall(1);
      }

      // Render arena
      ctx.fillStyle = '#100c14';
      ctx.fillRect(0, 0, W, H);

      // Center court divider
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.moveTo(GAME_W / 2, 0);
      ctx.lineTo(GAME_W / 2, H);
      ctx.stroke();
      ctx.setLineDash([]);

      // Arena / Neural divider
      ctx.strokeStyle = '#3d3543';
      ctx.beginPath();
      ctx.moveTo(GAME_W, 0);
      ctx.lineTo(GAME_W, H);
      ctx.stroke();

      // Paddles & ball
      ctx.fillStyle = playMode ? '#FFE500' : '#5564FF';
      ctx.fillRect(16, leftY, paddleW, paddleH);
      ctx.fillStyle = '#19D3FF';
      ctx.fillRect(GAME_W - 26, rightY, paddleW, paddleH);

      ctx.fillStyle = '#FF3D14';
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, 7, 0, Math.PI * 2);
      ctx.fill();

      // Arena labels
      ctx.fillStyle = '#8d8494';
      ctx.font = '700 11px ui-monospace, monospace';
      ctx.fillText(playMode ? 'TÚ (PLAYER)' : 'BASELINE AI', 24, 22);
      ctx.fillText('NEAT AGENT', GAME_W - 102, 22);

      // Render live NEAT Neural Network topology on right panel
      const nx = GAME_W + 42;
      ctx.fillStyle = '#c4bac6';
      ctx.fillText('LIVE NEAT TOPOLOGY (NO BACKPROP)', nx - 12, 24);

      const inputs = [
        { x: nx + 18, y: 100, val: in1, lbl: 'ΔY' },
        { x: nx + 18, y: 185, val: in2, lbl: 'Dist' },
        { x: nx + 18, y: 270, val: in3, lbl: 'Vy' }
      ];
      const hiddens = [
        { x: nx + 135, y: 105, val: h1 },
        { x: nx + 135, y: 185, val: h2 },
        { x: nx + 135, y: 265, val: h3 }
      ];
      const output = { x: nx + 246, y: 185, val: out, lbl: 'Move' };

      // Synapses
      inputs.forEach((a) => hiddens.forEach((b) => {
        const strength = Math.abs(a.val * b.val);
        ctx.strokeStyle = a.val * b.val >= 0 ? `rgba(25,211,255,${0.2 + strength * 0.8})` : `rgba(255,61,20,${0.2 + strength * 0.8})`;
        ctx.lineWidth = 1 + strength * 2.6;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }));
      hiddens.forEach((b) => {
        const strength = Math.abs(b.val * output.val);
        ctx.strokeStyle = b.val * output.val >= 0 ? `rgba(255,229,0,${0.25 + strength * 0.75})` : `rgba(85,100,255,${0.25 + strength * 0.75})`;
        ctx.lineWidth = 1.2 + strength * 3;
        ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(output.x, output.y); ctx.stroke();
      });

      // Neurons
      [...inputs, ...hiddens, output].forEach((n) => {
        ctx.fillStyle = '#17121B';
        ctx.strokeStyle = Math.abs(n.val) > 0.35 ? '#FFE500' : '#19D3FF';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(n.x, n.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (n.lbl) {
          ctx.fillStyle = '#c4bac6';
          ctx.font = '10px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(n.lbl, n.x, n.y + 27);
          ctx.textAlign = 'left';
        }
      });

      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  })();

  /* ---------------------- 9. STICKY ODOMETER YEAR COUNTER ---------------------- */
  (function initOdometer() {
    const strips = [...document.querySelectorAll('.odo-strip')];
    strips.forEach((strip) => {
      strip.innerHTML = '';
      for (let d = 0; d <= 9; d++) {
        const sp = document.createElement('span');
        sp.textContent = d;
        strip.appendChild(sp);
      }
    });

    function setYear(yearStr) {
      [...String(yearStr)].forEach((ch, idx) => {
        const d = Number(ch);
        if (strips[idx]) strips[idx].style.transform = `translateY(-${d}em)`;
      });
    }
    setYear('2026');

    const msObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setYear(entry.target.dataset.year);
        }
      });
    }, { rootMargin: '-38% 0px -48% 0px' });

    document.querySelectorAll('#milestones .ms').forEach((m) => msObs.observe(m));
  })();

  /* ---------------------- 10. FILTERABLE STACK ---------------------- */
  document.querySelectorAll('#stackPills .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#stackPills .pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('#stackGrid .stack-cell').forEach((cell) => {
        cell.classList.toggle('dimmed', f !== 'all' && cell.dataset.cat !== f);
      });
    });
  });

  /* ---------------------- 11. INTERACTIVE "HABLAMOS" ---------------------- */
  const attWord = document.getElementById('attWord');
  const attColors = ['#5564FF', '#19D3FF', '#FFE500', '#FF3D14'];
  attWord.addEventListener('mousemove', (e) => {
    const spans = [...attWord.querySelectorAll('span')];
    spans.forEach((sp, i) => {
      const r = sp.getBoundingClientRect();
      const dist = Math.abs(e.clientX - (r.left + r.width / 2));
      const prox = Math.max(0, 1 - dist / 220);
      sp.style.transform = `translateY(${(-prox * 8).toFixed(1)}px) scale(${(1 + prox * 0.08).toFixed(3)})`;
      sp.style.color = prox > 0.45 ? attColors[i % attColors.length] : '';
    });
  });
  attWord.addEventListener('mouseleave', () => {
    attWord.querySelectorAll('span').forEach((sp) => {
      sp.style.transform = '';
      sp.style.color = '';
    });
  });

  /* ---------------------- INIT ---------------------- */
  applyLanguage('es');
})();
