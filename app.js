/* Clean, lightweight interactions for Diego Gijón Fernández portfolio */
(function () {
  'use strict';

  const I18N = {
    es: {
      nav_work: 'Trabajo',
      nav_freelance: 'Freelance',
      nav_projects: 'Proyectos',
      nav_timeline: 'Trayectoria',
      nav_contact: 'Contacto',
      hero_context: 'Ingeniero de IA y software en Nordex Group. Diseño agentes con LLMs, modelos de visión por computador y webs o automatizaciones a medida como freelance.',
      hero_cta: 'Contratar en Fiverr',
      hero_cv: 'Descargar CV (PDF)',
      s2_h: 'IA aplicada a problemas reales',
      s2_p: 'Cuatro sistemas que resumen cómo trabajo: arquitecturas con LLMs en empresa, agentes conectados a herramientas, visión por computador en movimiento y modelos supervisados sobre datos financieros desbalanceados.',
      wt_nordex: 'LLMs, Azure AI Foundry y Databricks',
      wt_creative: 'LangGraph, MCP, RAG y Azure',
      wt_dorsai: 'YOLOv8/v11 OBB y PaddleOCR',
      wt_fraude: '590.000+ registros · 96,27% recall',
      s3_h: 'El umbral decide cuánto fraude pasa',
      s3_base_h: 'Referencia fija: modelo calibrado',
      s3_base_p: 'Random Forest entrenado sobre más de 590.000 transacciones con un 1,2% de fraude real, usando pesos balanceados de clase, trazabilidad FCA y minimización de datos GDPR.',
      s3_m1: 'Recall de fraude detectado',
      s3_m2: 'Transacciones entrenadas',
      s3_try_h: 'Prueba otro umbral operativo',
      s3_try_p: 'Compara cómo cambia la captura de fraude frente a la carga de revisión manual cuando mueves el punto de corte.',
      th_low: 'Sensible (0,28)',
      th_mid: 'Calibrado (0,42)',
      th_high: 'Estricto (0,65)',
      th_rec: 'Recall fraude',
      th_prec: 'Precisión',
      th_rev: 'Revisión manual',
      s4_h: 'Servicios freelance para empresas y negocios',
      s4_p: 'Además de mi trabajo en ingeniería de IA, desarrollo proyectos por encargo para pymes, clínicas y startups. Puedes contratarme directamente con pago protegido a través de Fiverr o Malt.',
      fl_fiverr: 'Ver perfil en Fiverr',
      fl_malt: 'Perfil en Malt',
      sv1_h: 'Webs y landing pages a medida',
      sv1_p: 'Sitios rápidos, claros y adaptados a móvil en React, Next.js o HTML/CSS limpio, enfocados a convertir visitas en clientes y bien estructurados para SEO.',
      sv2_h: 'Agentes de IA, chatbots y sistemas RAG',
      sv2_p: 'Asistentes conectados a tus documentos, bases de datos o agendas para atender clientes 24/7, responder con fuentes citadas y ejecutar acciones en tu CRM.',
      sv3_h: 'Automatización de procesos con Python e IA',
      sv3_p: 'Scripts, integraciones de APIs, extracción de datos y pipelines automáticos para eliminar tareas repetitivas en operaciones, finanzas o reportes.',
      sv4_h: 'Aplicaciones full-stack y MVPs SaaS',
      sv4_p: 'Desarrollo completo de productos web con frontend en React y backend en Python/FastAPI listos para lanzar, validar con usuarios y escalar.',
      sv_link: 'Ver servicio en Fiverr',
      s5_h: 'Proyectos entregados y código abierto',
      pk_client: 'Web para cliente freelance',
      pk_cv: 'Visión por computador + LLM',
      pk_fullstack: 'Aplicación conversacional full-stack',
      pk_iot: 'Edge AI e IoT asistencial',
      pk_bio: 'Bioinformática y ML clínico',
      pk_neat: 'Computación evolutiva',
      pj1_p: 'Web corporativa completa para consultoría independiente de seguridad alimentaria, calidad y medio ambiente en Granada (ISO 22000, FSSC 22000, BRCGS, IFS, APPCC).',
      pj2_p: 'Pipeline ANPR de extremo a extremo que combina detección de vehículos y matrículas en tiempo real con YOLO y refinamiento contextual con Vision-LLMs.',
      pj3_p: 'Web conversacional integrada con OpenAI API: gestión de hilos, respuestas en streaming de baja latencia e ingeniería de prompts de sistema.',
      pj4_p: 'Sistema IoT con visión por computador en tiempo real para prevenir incendios domésticos en personas con demencia mediante alertas BLE hápticas y sonoras en pulsera.',
      pj5_h: 'Predicción clínica en cáncer de mama',
      pj5_p: 'Modelado multivariante sobre variables clínicas para predecir la respuesta patológica completa (RCP) en pacientes oncológicas.',
      pj6_p: 'Agente autónomo con el algoritmo NEAT que evoluciona topologías neuronales mediante funciones de fitness y simulación multi-genoma sin backpropagation.',
      pj_visit: 'Visitar web',
      pj_code: 'Ver código',
      pj_rd: 'Prototipo I+D',
      s6_h: 'Experiencia y formación',
      s6_p: 'De Ingeniería de la Salud en Málaga y estancia en Liverpool al Máster en IA y despliegue de sistemas LLM en empresa.',
      ed1: 'MSc in Artificial Intelligence & Cloud Computing',
      ex4: 'Decentralized Security · Málaga (Calificación 10/10)',
      ed3: 'Grado en Ingeniería de la Salud (Bioinformática)',
      s7_h: 'Herramientas, certificaciones e idiomas',
      s7_p: 'Combino el rigor analítico de la bioinformática con ingeniería de software práctica para llevar prototipos de IA a producción sin sobreingeniería.',
      st1_h: 'IA, LLMs y Visión',
      st2_h: 'Software, Datos y Cloud',
      st3_h: 'Certificaciones',
      st4_h: 'Idiomas y movilidad',
      st4_p: 'Español nativo · Inglés Cambridge C1 (bilingüe) · Francés DELF B2 · Permiso de conducir · Disponible para Madrid, híbrido, remoto o Europa.',
      s8_h: '¿Prefieres el currículum en PDF?',
      s8_p: 'Descarga la versión resumida de dos páginas lista para compartir con tu equipo o guardar en un proceso de selección.',
      s9_h: 'Hablemos de tu proyecto',
      s9_p: 'Respondo directamente por correo, LinkedIn o a través de mis perfiles freelance en Fiverr y Malt.',
      ct_phone: 'Teléfono',
      btn_copy: 'Copiar correo',
      back_top: 'Volver arriba',
      toast_copied: 'Correo copiado al portapapeles'
    },
    en: {
      nav_work: 'Work',
      nav_freelance: 'Freelance',
      nav_projects: 'Projects',
      nav_timeline: 'Experience',
      nav_contact: 'Contact',
      hero_context: 'AI & Software Engineer at Nordex Group. I build production LLM agents, computer vision pipelines, and custom websites or AI automations as a freelancer.',
      hero_cta: 'Hire on Fiverr',
      hero_cv: 'Download CV (PDF)',
      s2_h: 'Applied AI built for real operations',
      s2_p: 'Four systems that represent my engineering work: enterprise LLM pipelines, tool-calling agents, motion computer vision, and supervised ML on imbalanced financial data.',
      wt_nordex: 'LLMs, Azure AI Foundry & Databricks',
      wt_creative: 'LangGraph, MCP, RAG & Azure',
      wt_dorsai: 'YOLOv8/v11 OBB & PaddleOCR',
      wt_fraude: '590,000+ records · 96.27% recall',
      s3_h: 'The threshold decides what gets caught',
      s3_base_h: 'Fixed baseline: calibrated model',
      s3_base_p: 'Random Forest trained on 590,000+ transactions with a 1.2% fraud rate, using balanced class weighting, FCA traceability, and GDPR data minimization.',
      s3_m1: 'Fraud recall captured',
      s3_m2: 'Transactions trained',
      s3_try_h: 'Compare operating thresholds',
      s3_try_p: 'See how moving the decision cutoff trades fraud capture against manual review load.',
      th_low: 'Sensitive (0.28)',
      th_mid: 'Calibrated (0.42)',
      th_high: 'Strict (0.65)',
      th_rec: 'Fraud recall',
      th_prec: 'Precision',
      th_rev: 'Manual review',
      s4_h: 'Freelance services for teams & businesses',
      s4_p: 'Alongside my AI engineering role, I build websites, AI agents, and Python automations for SMEs, clinics, and startups. Hire directly with payment protection via Fiverr or Malt.',
      fl_fiverr: 'View Fiverr profile',
      fl_malt: 'Malt profile',
      sv1_h: 'Custom websites & landing pages',
      sv1_p: 'Fast, responsive websites in React, Next.js, or clean HTML/CSS structured for SEO and clear customer conversion.',
      sv2_h: 'AI agents, chatbots & RAG systems',
      sv2_p: 'Assistants grounded in your documents, databases, or calendars for 24/7 support, cited answers, and CRM/API actions.',
      sv3_h: 'Python workflow & AI automation',
      sv3_p: 'Scripts, API integrations, data extraction, and automated pipelines to eliminate repetitive work across operations and reporting.',
      sv4_h: 'Full-stack web apps & SaaS MVPs',
      sv4_p: 'End-to-end web products combining React frontends with Python/FastAPI backends ready to launch and scale.',
      sv_link: 'View gig on Fiverr',
      s5_h: 'Shipped client work & open source',
      pk_client: 'Freelance client website',
      pk_cv: 'Computer Vision + LLM',
      pk_fullstack: 'Full-stack conversational app',
      pk_iot: 'Edge AI & assistive IoT',
      pk_bio: 'Bioinformatics & clinical ML',
      pk_neat: 'Evolutionary computing',
      pj1_p: 'Complete corporate website for an independent food safety, quality, and environmental consultancy in Granada (ISO 22000, FSSC 22000, BRCGS, IFS, HACCP).',
      pj2_p: 'End-to-end ANPR pipeline pairing fine-tuned real-time YOLO plate detection with Vision-LLM contextual text refinement.',
      pj3_p: 'Full-stack web app connected to OpenAI APIs with thread state management, low-latency streaming, and system prompt engineering.',
      pj4_p: 'Real-time computer vision IoT system for domestic fire hazard prevention in dementia care with BLE haptic and audible wristband alerts.',
      pj5_h: 'Breast cancer clinical prediction',
      pj5_p: 'Multivariate clinical modeling predicting pathological complete response (pCR) in oncology patients.',
      pj6_p: 'Autonomous NEAT agent evolving neural network topologies through custom fitness functions without backpropagation.',
      pj_visit: 'Visit live site',
      pj_code: 'View source',
      pj_rd: 'R&D prototype',
      s6_h: 'Experience & education',
      s6_p: 'From Health Engineering in Málaga and an exchange in Liverpool to an MSc in AI and enterprise LLM systems.',
      ed1: 'MSc in Artificial Intelligence & Cloud Computing',
      ex4: 'Decentralized Security · Málaga (Grade: 10/10)',
      ed3: 'BSc in Health Engineering (Bioinformatics)',
      s7_h: 'Tools, certifications & languages',
      s7_p: 'Combining bioinformatics analytical rigor with pragmatic software engineering to ship AI systems into production.',
      st1_h: 'AI, LLMs & Vision',
      st2_h: 'Software, Data & Cloud',
      st3_h: 'Certifications',
      st4_h: 'Languages & mobility',
      st4_p: 'Spanish Native · English Cambridge C1 (Bilingual) · French DELF B2 · Driving Licence · Open to Madrid, hybrid, remote, or Europe.',
      s8_h: 'Need the PDF resume?',
      s8_p: 'Download the concise two-page CV ready to share with your team or attach to a hiring process.',
      s9_h: "Let's work together",
      s9_p: 'Reach out directly via email, LinkedIn, or book a project on Fiverr or Malt.',
      ct_phone: 'Phone',
      btn_copy: 'Copy email',
      back_top: 'Back to top',
      toast_copied: 'Email copied to clipboard'
    }
  };

  const WORK_ITEMS = {
    nordex: {
      es: {
        meta: 'Nordex Group · Desde oct. 2026 · Navarra',
        title: 'LLMs corporativos y flujos agénticos',
        desc: 'Construcción de soluciones LLM empresariales con modelos Hugging Face ajustados, pipelines Transformer propios, orquestación agéntica con ClaudeCode, Azure AI Foundry y RAG, y conexiones de datos en Databricks.',
        facts: ['Hugging Face', 'Azure AI Foundry', 'RAG', 'ClaudeCode', 'Databricks']
      },
      en: {
        meta: 'Nordex Group · Since Oct 2026 · Navarra',
        title: 'Enterprise LLMs & agentic workflows',
        desc: 'Built enterprise LLM solutions with fine-tuned Hugging Face models and custom Transformer pipelines, agentic workflows using ClaudeCode, Azure AI Foundry, and RAG, plus Databricks data connections.',
        facts: ['Hugging Face', 'Azure AI Foundry', 'RAG', 'ClaudeCode', 'Databricks']
      }
    },
    creative: {
      es: {
        meta: 'CreativeData · Mar — Jun 2026 · Madrid',
        title: 'Agentes multi-herramienta con LangGraph y MCP',
        desc: 'Desarrollo de workflows agénticos con LangGraph, servidores MCP y recuperación RAG. Implementación de pipelines de embeddings sobre bases vectoriales, APIs REST y Microsoft Azure.',
        facts: ['LangGraph', 'MCP', 'RAG', 'Vector DBs', 'Microsoft Azure']
      },
      en: {
        meta: 'CreativeData · Mar — Jun 2026 · Madrid',
        title: 'Tool-calling agents with LangGraph & MCP',
        desc: 'Developed agentic workflows with LangGraph, MCP tool servers, and RAG context retrieval. Implemented embedding pipelines with vector databases, REST APIs, and Microsoft Azure.',
        facts: ['LangGraph', 'MCP', 'RAG', 'Vector DBs', 'Microsoft Azure']
      }
    },
    dorsai: {
      es: {
        meta: 'TFM · MSc en IA y Cloud Computing (UNIR)',
        title: 'dorsAI: lectura de dorsales en carrera',
        desc: 'Pipeline automatizado de extremo a extremo para fotografía deportiva que combina detección orientada de objetos (YOLOv8/v11 OBB), rectificación de perspectiva en OpenCV y reconocimiento PaddleOCR.',
        facts: ['YOLOv8/v11 OBB', 'PaddleOCR', 'OpenCV', 'PyTorch']
      },
      en: {
        meta: 'MSc Thesis · AI & Cloud Computing (UNIR)',
        title: 'dorsAI: automated race bib detection',
        desc: 'End-to-end sports photography pipeline combining oriented bounding box detection (YOLOv8/v11 OBB), OpenCV perspective rectification, and PaddleOCR text extraction.',
        facts: ['YOLOv8/v11 OBB', 'PaddleOCR', 'OpenCV', 'PyTorch']
      }
    },
    fraude: {
      es: {
        meta: 'ML Financiero · Risk Analytics',
        title: 'Clasificador supervisado de detección de fraude',
        desc: 'Random Forest entrenado sobre más de 590.000 transacciones financieras con un 1,2% de fraude real. Pesos balanceados de clase, 96,27% de recall, trazabilidad FCA y minimización de datos GDPR.',
        facts: ['590.000+ registros', '96,27% Recall', 'Scikit-Learn', 'FCA & GDPR']
      },
      en: {
        meta: 'Financial ML · Risk Analytics',
        title: 'Supervised fraud detection classifier',
        desc: 'Random Forest trained on 590,000+ imbalanced financial records (1.2% fraud rate). Balanced class weighting, 96.27% recall, FCA compliance, and GDPR data minimization.',
        facts: ['590,000+ records', '96.27% Recall', 'Scikit-Learn', 'FCA & GDPR']
      }
    }
  };

  const THRESHOLDS = {
    low:  { rec: 98.4, prec: 68.5, revW: 54, revEs: 'Alta',  revEn: 'High' },
    mid:  { rec: 96.27, prec: 84.1, revW: 24, revEs: 'Baja', revEn: 'Low' },
    high: { rec: 82.6, prec: 94.8, revW: 9,  revEs: 'Mínima', revEn: 'Minimal' }
  };

  let lang = 'es';
  let activeWork = 'nordex';
  let activeTh = 'mid';

  function renderWork() {
    const item = WORK_ITEMS[activeWork][lang];
    document.getElementById('wpMeta').textContent = item.meta;
    document.getElementById('wpTitle').textContent = item.title;
    document.getElementById('wpDesc').textContent = item.desc;
    document.getElementById('wpFacts').innerHTML = item.facts.map((f) => `<span>${f}</span>`).join('');
  }

  function renderThreshold() {
    const t = THRESHOLDS[activeTh];
    document.getElementById('barRec').style.width = `${t.rec}%`;
    document.getElementById('barPrec').style.width = `${t.prec}%`;
    document.getElementById('barRev').style.width = `${t.revW}%`;
    const fmt = (n) => lang === 'es' ? `${n.toFixed(n === 96.27 ? 2 : 1).replace('.', ',')}%` : `${n.toFixed(n === 96.27 ? 2 : 1)}%`;
    document.getElementById('valRec').textContent = fmt(t.rec);
    document.getElementById('valPrec').textContent = fmt(t.prec);
    document.getElementById('valRev').textContent = lang === 'es' ? t.revEs : t.revEn;
  }

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.getElementById('btnLang').textContent = lang === 'es' ? 'EN' : 'ES';
    renderWork();
    renderThreshold();
  }

  document.getElementById('btnLang').addEventListener('click', () => {
    applyLang(lang === 'es' ? 'en' : 'es');
  });

  document.querySelectorAll('#workTabs .work-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#workTabs .work-tab').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeWork = btn.dataset.work;
      renderWork();
    });
  });

  document.querySelectorAll('#threshButtons .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#threshButtons .choice-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeTh = btn.dataset.th;
      renderThreshold();
    });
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

  renderWork();
  renderThreshold();
})();
