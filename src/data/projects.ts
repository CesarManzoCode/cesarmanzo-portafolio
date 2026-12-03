/* ==================================================================== *
 * Projects — the single source for every project on the site.
 *
 * Presentation lives in components; this file is data only (no asset
 * imports), so it can be checked by `npm test` without a bundler.
 * Images are referenced by key and resolved in `src/data/media.ts`.
 *
 * Every figure here comes from the project's own repository or its
 * current documentation. If a number changes there, change it here.
 * ==================================================================== */

export type Lang = 'en' | 'es';
/** A string in both languages. Claims must carry the same strength in each. */
export type T = { en: string; es: string };

export type CategoryId = 'systems' | 'data' | 'devtools' | 'products' | 'education' | 'ai' | 'environment';

/** How much technical material a project has earned. */
export type Depth = 'deep' | 'breakdown' | 'research' | 'note';

/** Visual weight on the Projects page — not a ranking. */
export type Weight = 'major' | 'standard' | 'minor';

export type StatusTone = 'active' | 'complete' | 'archived' | 'research';

export type TagId =
  | 'rust'
  | 'go'
  | 'typescript'
  | 'javascript'
  | 'python'
  | 'cpp'
  | 'postgres'
  | 'ai'
  | 'verification'
  | 'realtime'
  | 'supabase'
  | 'education'
  | 'linux'
  | 'kernel';

export type MediaKey =
  | 'thalyx-authorisation'
  | 'thalyx-architecture'
  | 'thalyx-atomic'
  | 'orux-flow'
  | 'orux-tentative'
  | 'orux-impact'
  | 'orux-review'
  | 'ferrol-home'
  | 'ferrol-category'
  | 'ferrol-mobile'
  | 'indice-lesson'
  | 'indice-challenge'
  | 'acredita-today'
  | 'acredita-lesson'
  | 'acredita-item'
  | 'studymation-brief'
  | 'studymation-run'
  | 'studymation-document'
  | 'studymation-pipeline'
  | 'indice-cycle'
  | 'acredita-areas'
  | 'acredita-simulation'
  | 'rice-signal'
  | 'vidrio-gnu'
  | 'vidrio-rust'
  | 'vidrio-python'
  | 'vidrio-mdn'
  | 'commitproof-timeline'
  | 'commitproof-campaign'
  | 'paridad-docs';

export type FigureRef = {
  media: MediaKey;
  alt: T;
  caption: T;
  /** Dense captures pan on a phone instead of shrinking. */
  zoom?: 'md' | 'lg';
  /** Drawn for a dark ground (the Thalyx captures). */
  dark?: boolean;
  /** A phone capture: shown narrow beside a wide one. */
  narrow?: boolean;
};

export type ProjectLink = { label: T; href: string };

export type Project = {
  slug: string;
  name: string;
  category: CategoryId;
  weight: Weight;
  depth: Depth;
  year: string;
  /** Short kind line, e.g. “Operating system · Rust”. */
  kind: T;
  status: T;
  statusTone: StatusTone;
  /** One accessible sentence: what it is, for anyone. */
  thesis: T;
  /** Why it exists — the problem, in plain words. */
  why: T;
  /** 1–3 concrete proof points. The first ones are used on Home. */
  proof: T[];
  /** Large figures for the room header: each copied from the project’s own record. */
  stats: { value: string; label: T }[];
  /** The capture that stands for the project in indexes (none: a chart does). */
  cover?: MediaKey;
  /** The accessible story: a few titled paragraphs, no jargon walls. */
  points: { title: T; body: T }[];
  tags: TagId[];
  links: ProjectLink[];
  figures: FigureRef[];
  /** Repository is private: no source link is shown. */
  privateRepo?: boolean;
  /** Affiliation / endorsement disclaimers and similar notes. */
  note?: T;
};

const GH = 'https://github.com/CesarManzoCode';

const L = {
  repo: { en: 'Repository', es: 'Repositorio' },
};

/* -------------------------------------------------------------------- *
 * Categories — the primary information architecture of /projects.
 * -------------------------------------------------------------------- */
export const CATEGORIES: { id: CategoryId; name: T; blurb: T }[] = [
  {
    id: 'systems',
    name: { en: 'Systems & Infrastructure', es: 'Sistemas e infraestructura' },
    blurb: {
      en: 'Operating systems, kernels, a browser engine, a binary translator, runtimes and the research underneath them.',
      es: 'Sistemas operativos, kernels, un motor de navegador, un traductor binario, runtimes y la investigación que hay debajo.',
    },
  },
  {
    id: 'data',
    name: { en: 'Storage, Data & Networks', es: 'Almacenamiento, datos y redes' },
    blurb: {
      en: 'Engines that keep, query and move data — each one killed mid-write and compared against something independent.',
      es: 'Motores que guardan, consultan y mueven datos — cada uno matado a media escritura y comparado contra algo independiente.',
    },
  },
  {
    id: 'devtools',
    name: { en: 'Developer Tools & Verification', es: 'Herramientas para desarrolladores y verificación' },
    blurb: {
      en: 'Tools that make other software safer to change — or check whether it does what it claims.',
      es: 'Herramientas que hacen más seguro cambiar otro software, o que comprueban si hace lo que dice.',
    },
  },
  {
    id: 'products',
    name: { en: 'Products & Web', es: 'Productos y web' },
    blurb: {
      en: 'Software built against a real business or a real paying user, not a spec.',
      es: 'Software construido contra un negocio real o un usuario que paga, no contra una especificación.',
    },
  },
  {
    id: 'education',
    name: { en: 'Education', es: 'Educación' },
    blurb: {
      en: 'Learning tools built around what students in México actually face.',
      es: 'Herramientas de aprendizaje construidas alrededor de lo que de verdad enfrentan estudiantes en México.',
    },
  },
  {
    id: 'ai',
    name: { en: 'AI & Automation', es: 'IA y automatización' },
    blurb: {
      en: 'Assistants and automation where the model is one component with limits, not the whole system.',
      es: 'Asistentes y automatización donde el modelo es un componente con límites, no el sistema entero.',
    },
  },
  {
    id: 'environment',
    name: { en: 'Developer Environment', es: 'Entorno de desarrollo' },
    blurb: {
      en: 'The machine I work on, treated as software.',
      es: 'La máquina en la que trabajo, tratada como software.',
    },
  },
];

export const TAGS: Record<TagId, T> = {
  rust: { en: 'Rust', es: 'Rust' },
  go: { en: 'Go', es: 'Go' },
  typescript: { en: 'TypeScript', es: 'TypeScript' },
  javascript: { en: 'JavaScript', es: 'JavaScript' },
  python: { en: 'Python', es: 'Python' },
  cpp: { en: 'C / C++', es: 'C / C++' },
  postgres: { en: 'PostgreSQL', es: 'PostgreSQL' },
  ai: { en: 'AI systems', es: 'Sistemas de IA' },
  verification: { en: 'Verification', es: 'Verificación' },
  realtime: { en: 'Realtime', es: 'Tiempo real' },
  supabase: { en: 'Supabase ecosystem', es: 'Ecosistema Supabase' },
  education: { en: 'Education', es: 'Educación' },
  linux: { en: 'Linux', es: 'Linux' },
  kernel: { en: 'Kernel', es: 'Kernel' },
};

/* -------------------------------------------------------------------- *
 * The projects.
 * -------------------------------------------------------------------- */
export const PROJECTS: Project[] = [
  /* ================================================================ *
   * Thalyx
   * ================================================================ */
  {
    slug: 'thalyx',
    name: 'Thalyx',
    category: 'systems',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Experimental operating system · Rust', es: 'Sistema operativo experimental · Rust' },
    status: {
      en: 'In development · Phase 1 closed on real hardware',
      es: 'En desarrollo · Fase 1 cerrada en hardware real',
    },
    statusTone: 'active',
    thesis: {
      en: 'An operating system built around an AI agent — where the agent can only propose, and the person at the keyboard can always do everything without it.',
      es: 'Un sistema operativo construido alrededor de un agente de IA — donde el agente solo puede proponer, y la persona frente al teclado siempre puede hacerlo todo sin él.',
    },
    why: {
      en: 'On today’s systems an AI agent is a guest that has to pretend to be a human: drive a keyboard, or call APIs traced from human interaction. Thalyx asks what an operating system looks like when the agent is designed in from the start — and assumes that, sooner or later, the model will be talked into something, so that has to be survivable.',
      es: 'En los sistemas de hoy un agente de IA es un invitado que tiene que fingir ser humano: manejar un teclado o llamar APIs calcadas de la interacción humana. Thalyx pregunta cómo es un sistema operativo cuando el agente se diseña desde el principio — y da por hecho que, tarde o temprano, alguien convencerá al modelo de algo, así que eso tiene que poder sobrevivirse.',
    },
    proof: [
      {
        en: 'A real PC booted it from USB, installed it onto a second disk and booted again without the installer.',
        es: 'Una PC real lo arrancó desde USB, lo instaló en un segundo disco y volvió a arrancar sin el instalador.',
      },
      {
        en: 'Latest hardware run: 156 checks proven, 2 not proven, 0 failed.',
        es: 'Última corrida en hardware: 156 comprobaciones probadas, 2 no probadas, 0 fallidas.',
      },
      {
        en: 'Permissions are enforced inside the Linux kernel, not by a promise in an app.',
        es: 'Los permisos se hacen cumplir dentro del kernel de Linux, no con una promesa dentro de una app.',
      },
    ],
    stats: [
      { value: '1', label: { en: 'program in the machine image, next to the Linux kernel', es: 'programa en la imagen de la máquina, junto al kernel de Linux' } },
      { value: '1,600+', label: { en: 'tests, including fault injection that kills the real binary', es: 'pruebas, incluida inyección de fallos que mata el binario real' } },
    ],
    cover: 'thalyx-authorisation',
    points: [
      {
        title: { en: 'The agent proposes. It executes nothing.', es: 'El agente propone. No ejecuta nada.' },
        body: {
          en: 'The agent sits outside the part of the system that is trusted. It cannot run anything by itself, cannot write the permission prompt you approve, and cannot let text it has read decide what happens. The core re-checks everything it produces.',
          es: 'El agente vive fuera de la parte del sistema en la que se confía. No puede ejecutar nada por sí mismo, no puede redactar el aviso de permiso que apruebas y no puede dejar que un texto que leyó decida qué ocurre. El núcleo revisa de nuevo todo lo que produce.',
        },
      },
      {
        title: { en: 'The human route is complete.', es: 'La vía humana es completa.' },
        body: {
          en: 'Everything the agent can do, a person can do directly, without it and without losing capability. A system where the AI is the only way to get things done is a worse system, not a better one.',
          es: 'Todo lo que el agente puede hacer, una persona puede hacerlo directamente, sin él y sin perder capacidad. Un sistema donde la IA es la única forma de hacer las cosas es un sistema peor, no mejor.',
        },
      },
      {
        title: { en: 'A permission becomes kernel policy.', es: 'Un permiso se vuelve política del kernel.' },
        body: {
          en: 'When you grant a program a permission, the grant is loaded into the Linux kernel itself, and what was not granted is refused there. Each program runs isolated, with its own user, its own files and its own resource limits.',
          es: 'Cuando le das un permiso a un programa, el permiso se carga en el propio kernel de Linux, y lo que no se concedió se niega ahí. Cada programa corre aislado, con su propio usuario, sus propios archivos y sus propios límites de recursos.',
        },
      },
      {
        title: { en: 'What is not proven is published too.', es: 'Lo que no está probado también se publica.' },
        body: {
          en: 'The project’s rule is that a claim you cannot check is not a claim. Its verifier never counts a check it could not run as a pass — and the biggest open result is written down: no tier of the local model ever abstained when it should have asked for clarification.',
          es: 'La regla del proyecto es que una afirmación que no puedes comprobar no es una afirmación. Su verificador nunca cuenta como aprobada una comprobación que no pudo correr — y el resultado abierto más grande está escrito: ningún nivel del modelo local se abstuvo nunca cuando debía pedir aclaración.',
        },
      },
    ],
    tags: ['rust', 'linux', 'kernel', 'ai', 'verification'],
    links: [
      { label: L.repo, href: `${GH}/thalyx` },
      { label: { en: 'What is proven, and what is not', es: 'Qué está probado y qué no' }, href: `${GH}/thalyx/blob/main/docs/STATUS.md` },
    ],
    figures: [
      {
        media: 'thalyx-authorisation',
        dark: true,
        zoom: 'md',
        alt: {
          en: 'A real Thalyx run installing a signed module: the core prints an authorisation frame listing the one permission requested and waits for a yes.',
          es: 'Una ejecución real de Thalyx instalando un módulo firmado: el núcleo imprime un aviso de autorización con el único permiso solicitado y espera un sí.',
        },
        caption: {
          en: 'A real run: installing a signed module. The core draws the authorisation frame from the module’s signed manifest — the agent cannot compose it, reword it, or show a subset of it.',
          es: 'Una ejecución real: instalar un módulo firmado. El núcleo dibuja el aviso a partir del manifiesto firmado del módulo — el agente no puede redactarlo, reformularlo ni enseñar solo una parte.',
        },
      },
    ],
  },

  /* ================================================================ *
   * Thalyx-Kernel
   * ================================================================ */
  {
    slug: 'thalyx-kernel',
    name: 'Thalyx-Kernel',
    category: 'systems',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Capability microkernel · x86_64 · Rust', es: 'Microkernel de capacidades · x86_64 · Rust' },
    status: {
      en: 'K0–K6 complete on main · K7 closed on an unmerged branch · QEMU only',
      es: 'K0–K6 completas en main · K7 cerrada en una rama sin fusionar · solo QEMU',
    },
    statusTone: 'active',
    thesis: {
      en: 'A kernel written from scratch so that work done on someone’s behalf has explicit limits — what it may touch, what it may spend, and who is accountable for it.',
      es: 'Un kernel escrito desde cero para que el trabajo hecho a nombre de alguien tenga límites explícitos — qué puede tocar, cuánto puede gastar y quién responde por él.',
    },
    why: {
      en: 'General-purpose kernels grant authority by user and process, and account per process. A system that dispatches delegated work to semi-trusted agents needs authority and accounting per unit of work. Thalyx-Kernel builds those as kernel primitives — independently of Thalyx — and then measures what they cost against Linux on the same machine.',
      es: 'Los kernels de propósito general dan autoridad por usuario y proceso, y contabilizan por proceso. Un sistema que reparte trabajo delegado a agentes semiconfiables necesita autoridad y contabilidad por unidad de trabajo. Thalyx-Kernel construye eso como primitivas del kernel — independiente de Thalyx — y luego mide cuánto cuestan contra Linux en la misma máquina.',
    },
    proof: [
      {
        en: 'Six phases, each passed by an independent checker that reads kernel logs and raw disk bytes.',
        es: 'Seis fases, cada una aprobada por un verificador independiente que lee los logs del kernel y los bytes crudos del disco.',
      },
      {
        en: '17 paired benchmarks against Linux — including the ones it loses.',
        es: '17 benchmarks pareados contra Linux — incluidos los que pierde.',
      },
    ],
    stats: [
      { value: 'K0–K6', label: { en: 'phases, each passed by an independent checker', es: 'fases, cada una aprobada por un verificador independiente' } },
      { value: '17', label: { en: 'paired benchmarks against Linux', es: 'benchmarks pareados contra Linux' } },
      { value: '8', label: { en: 'bottlenecks found by measuring, then fixed', es: 'cuellos de botella encontrados midiendo, y corregidos' } },
    ],
    points: [
      {
        title: { en: 'Authority is a handle, not an identity.', es: 'La autoridad es un handle, no una identidad.' },
        body: {
          en: 'Every object is reached through a revocable capability. There is no global namespace a program can reach into by name.',
          es: 'Cada objeto se alcanza a través de una capacidad revocable. No hay un espacio de nombres global al que un programa pueda asomarse por nombre.',
        },
      },
      {
        title: { en: 'Measured against Linux, honestly.', es: 'Medido contra Linux, con honestidad.' },
        body: {
          en: 'Some operations are cheaper, some cost several times more. The first campaign showed inter-process calls did not scale across CPUs because of one machine-wide lock; splitting it took four pairs from 1,806 to 8,518 round trips per 10 ms — still 71% of Linux, and the reason is written down.',
          es: 'Algunas operaciones salen más baratas, otras cuestan varias veces más. La primera campaña mostró que las llamadas entre procesos no escalaban entre CPUs por un solo lock global; partirlo llevó a cuatro pares de 1,806 a 8,518 idas y vueltas por 10 ms — todavía el 71 % de Linux, y el motivo está escrito.',
        },
      },
      {
        title: { en: 'Optimised only where a measurement could judge it.', es: 'Optimizado solo donde una medición podía juzgarlo.' },
        body: {
          en: 'K7, closed on the branch k7 and not merged yet, changed the kernel only against a two-replica baseline and 95% intervals. A Thalyx transaction on this kernel went from 26.2–27.2 ms slower than on Linux to 4.447 ms slower — still slower. 12 of its 50 original criteria were not met and were dropped.',
          es: 'K7, cerrada en la rama k7 y todavía sin fusionar, cambió el kernel solo contra una línea base de dos réplicas e intervalos al 95 %. Una transacción de Thalyx en este kernel pasó de 26.2–27.2 ms más lenta que en Linux a 4.447 ms más lenta — todavía más lenta. 12 de sus 50 criterios originales no se cumplieron y se retiraron.',
        },
      },
    ],
    tags: ['rust', 'kernel', 'verification'],
    links: [{ label: L.repo, href: `${GH}/thalyx-kernel` }],
    figures: [],
  },

  /* ================================================================ *
   * SupaKernel
   * ================================================================ */
  {
    slug: 'supakernel',
    name: 'SupaKernel',
    category: 'systems',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Backend runtime · TypeScript', es: 'Runtime de backend · TypeScript' },
    status: {
      en: 'v1 acceptance: 20 of 22 gates pass, 2 artifact-only, 0 failed · packages not published',
      es: 'Aceptación v1: 20 de 22 gates pasan, 2 solo con artefacto, 0 fallidos · paquetes sin publicar',
    },
    statusTone: 'active',
    thesis: {
      en: 'A lightweight backend that offers an explicit subset of Supabase over PostgreSQL or SQLite — and only calls something supported once a real test proves it.',
      es: 'Un backend ligero que ofrece un subconjunto explícito de Supabase sobre PostgreSQL o SQLite — y solo llama soportado a algo cuando una prueba real lo demuestra.',
    },
    why: {
      en: '“Compatible” backends usually claim more than they check. SupaKernel runs one semantic core across databases and JavaScript runtimes, and every public claim is tied to a command, an artifact and a hash. Anything without that chain is labelled experimental.',
      es: 'Los backends «compatibles» suelen afirmar más de lo que comprueban. SupaKernel corre un solo núcleo semántico sobre varias bases de datos y runtimes de JavaScript, y cada afirmación pública está atada a un comando, un artefacto y un hash. Lo que no tiene esa cadena se etiqueta como experimental.',
    },
    proof: [
      {
        en: 'Runs on PostgreSQL, SQLite and PGlite, across Node, Bun, Deno, Workers and the browser.',
        es: 'Corre sobre PostgreSQL, SQLite y PGlite, en Node, Bun, Deno, Workers y el navegador.',
      },
      {
        en: 'Release acceptance: 20 gates pass, 2 artifact-only, 0 failed.',
        es: 'Aceptación de release: 20 gates pasan, 2 solo con artefacto, 0 fallidos.',
      },
    ],
    stats: [
      { value: '22', label: { en: 'release gates · 20 pass · 2 artifact-only', es: 'gates de release · 20 pasan · 2 solo con artefacto' } },
      { value: '0', label: { en: 'failed', es: 'fallidos' } },
      { value: '3', label: { en: 'databases: PostgreSQL, SQLite, PGlite', es: 'bases de datos: PostgreSQL, SQLite, PGlite' } },
    ],
    points: [
      {
        title: { en: 'Claims come with receipts.', es: 'Las afirmaciones traen recibo.' },
        body: {
          en: 'Each supported capability lists the real targets it ran against, the command, the resulting artifact and its hash, and the known limitations.',
          es: 'Cada capacidad soportada lista los targets reales contra los que corrió, el comando, el artefacto resultante con su hash y las limitaciones conocidas.',
        },
      },
      {
        title: { en: 'It says what it does not claim.', es: 'Dice lo que no afirma.' },
        body: {
          en: 'No blanket Supabase parity. No “faster than” claim from an inconclusive benchmark. No developer-experience result where the experiment could not run.',
          es: 'Nada de paridad total con Supabase. Ninguna afirmación de «más rápido que» a partir de un benchmark inconcluso. Ningún resultado de experiencia de desarrollo donde el experimento no pudo correr.',
        },
      },
    ],
    tags: ['typescript', 'postgres', 'supabase', 'verification'],
    links: [{ label: L.repo, href: `${GH}/supakernel` }],
    figures: [],
    note: {
      en: 'Independent project. Not affiliated with or endorsed by Supabase.',
      es: 'Proyecto independiente. Sin afiliación ni respaldo de Supabase.',
    },
  },

  /* ================================================================ *
   * ONE
   * ================================================================ */
  {
    slug: 'one',
    name: 'ONE',
    category: 'systems',
    weight: 'standard',
    depth: 'research',
    year: '2026',
    kind: { en: 'Research program · compilers & IR', es: 'Programa de investigación · compiladores e IR' },
    status: {
      en: 'Research foundation · no implementation yet · every claim untested',
      es: 'Fundamento de investigación · sin implementación aún · todos los claims sin probar',
    },
    statusTone: 'research',
    thesis: {
      en: 'A research program asking whether very different kinds of computation can share one core for analysis, optimisation and execution — written so that it can be proven wrong.',
      es: 'Un programa de investigación que pregunta si formas muy distintas de cómputo pueden compartir un mismo núcleo de análisis, optimización y ejecución — escrito para que se pueda demostrar que está equivocado.',
    },
    why: {
      en: 'Big architectural ideas usually get built before anyone decides what would count as failure. ONE does the opposite: contracts, claims, falsifiers and preregistered gates first, then the first narrow experiment.',
      es: 'Las ideas arquitectónicas grandes suelen construirse antes de que alguien decida qué contaría como fracaso. ONE hace lo contrario: contratos, claims, falsadores y gates preregistrados primero, y después el primer experimento acotado.',
    },
    proof: [
      {
        en: 'Every claim has a written falsifier; all are currently “untested”.',
        es: 'Cada claim tiene un falsador escrito; hoy todos están «sin probar».',
      },
    ],
    stats: [
      { value: '0', label: { en: 'implemented components', es: 'componentes implementados' } },
      { value: '8', label: { en: 'accepted architecture decisions', es: 'decisiones de arquitectura aceptadas' } },
    ],
    points: [
      {
        title: { en: 'Honest about where it is.', es: 'Honesto sobre dónde está.' },
        body: {
          en: 'There is no implementation and no observed evidence yet. What exists is the design record, the decisions, and the first experiment defined in enough detail to run.',
          es: 'Todavía no hay implementación ni evidencia observada. Lo que existe es el registro de diseño, las decisiones y el primer experimento definido con el detalle suficiente para correrlo.',
        },
      },
    ],
    tags: ['cpp', 'verification'],
    links: [{ label: L.repo, href: `${GH}/one` }],
    figures: [],
  },

  /* ================================================================ *
   * SupaDiff
   * ================================================================ */
  {
    slug: 'supadiff',
    name: 'SupaDiff',
    category: 'devtools',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Compatibility verification · TypeScript', es: 'Verificación de compatibilidad · TypeScript' },
    status: { en: 'Layers L0–L14 implemented · open repository', es: 'Capas L0–L14 implementadas · repositorio abierto' },
    statusTone: 'complete',
    thesis: {
      en: 'Compatibility is observable behavior: SupaDiff runs the same scenario against Supalite and real Supabase, and compares what actually happens.',
      es: 'La compatibilidad es comportamiento observable: SupaDiff corre el mismo escenario contra Supalite y contra Supabase real, y compara lo que de verdad ocurre.',
    },
    why: {
      en: 'Supalite promises to behave like Supabase. “Compatible” is a claim, not a guarantee — so instead of reading source code or specs, SupaDiff executes both and compares responses, data and stored bytes.',
      es: 'Supalite promete comportarse como Supabase. «Compatible» es una afirmación, no una garantía — así que en lugar de leer código o especificaciones, SupaDiff ejecuta los dos y compara respuestas, datos y bytes guardados.',
    },
    proof: [
      {
        en: 'Found a signed-URL bug where Supalite served the wrong content with a “200 OK”.',
        es: 'Encontró un bug de URLs firmadas donde Supalite servía el contenido equivocado con un «200 OK».',
      },
      {
        en: 'Found an upgrade bug that makes the first insert after migrating to Supabase fail.',
        es: 'Encontró un bug de actualización que hace fallar el primer insert después de migrar a Supabase.',
      },
      {
        en: 'Runs against real targets: Supalite, Supabase over Docker, and a hosted Supabase project.',
        es: 'Corre contra targets reales: Supalite, Supabase sobre Docker y un proyecto de Supabase hospedado.',
      },
    ],
    stats: [
      { value: '2', label: { en: 'real bugs found, both reproducible', es: 'bugs reales encontrados, ambos reproducibles' } },
      { value: '27', label: { en: 'capabilities checked per target', es: 'capacidades comprobadas por target' } },
      { value: '6', label: { en: 'real targets, hosted Supabase included', es: 'targets reales, Supabase hospedado incluido' } },
    ],
    points: [
      {
        title: { en: 'Same scenario, two real systems.', es: 'Mismo escenario, dos sistemas reales.' },
        body: {
          en: 'A scenario — sign up, insert a row, upload a file, sign a URL — runs step by step against both targets. Sensitive values are redacted, then the observations are compared by meaning, not by raw text.',
          es: 'Un escenario — registrarse, insertar una fila, subir un archivo, firmar una URL — corre paso a paso contra los dos targets. Los valores sensibles se ocultan y luego las observaciones se comparan por significado, no por texto crudo.',
        },
      },
      {
        title: { en: 'Findings are reproducible.', es: 'Los hallazgos son reproducibles.' },
        body: {
          en: 'Every run leaves a deterministic artifact that can be inspected, replayed and reduced to the smallest failing case. Both bugs above are registered and reproducible, not guessed from reading source.',
          es: 'Cada corrida deja un artefacto determinista que se puede inspeccionar, repetir y reducir al caso mínimo que falla. Los dos bugs de arriba están registrados y son reproducibles, no adivinados leyendo código.',
        },
      },
    ],
    tags: ['typescript', 'supabase', 'verification', 'postgres'],
    links: [
      { label: L.repo, href: `${GH}/supadiff` },
      { label: { en: 'Upstream issue: lite-projects#69', es: 'Issue upstream: lite-projects#69' }, href: 'https://github.com/dswbx/lite-projects/issues/69' },
    ],
    figures: [],
    note: {
      en: 'Independent project. Not affiliated with or endorsed by Supabase.',
      es: 'Proyecto independiente. Sin afiliación ni respaldo de Supabase.',
    },
  },

  /* ================================================================ *
   * Orux
   * ================================================================ */
  {
    slug: 'orux',
    name: 'Orux',
    category: 'devtools',
    weight: 'major',
    depth: 'breakdown',
    year: '2026',
    kind: { en: 'Realtime collaboration over Git · Python · TypeScript', es: 'Colaboración en tiempo real sobre Git · Python · TypeScript' },
    status: {
      en: 'Reached production and was shut down · kept as a finished engineering record',
      es: 'Llegó a producción y se apagó · se conserva como registro de ingeniería terminado',
    },
    statusTone: 'archived',
    thesis: {
      en: 'A live coding space for small teams on a real Git repository, where editing someone else’s file turns your change into a proposal instead of a conflict.',
      es: 'Un espacio de código en vivo para equipos pequeños sobre un repositorio Git real, donde editar el archivo de otra persona convierte tu cambio en una propuesta en vez de un conflicto.',
    },
    why: {
      en: 'For a team of two to fifty, branches, pull requests and reviews are a lot of ceremony — so people route around them and break each other’s code. Orux gives the same safety without the ceremony, because the system already knows what everyone else is doing.',
      es: 'Para un equipo de dos a cincuenta personas, las ramas, los pull requests y las revisiones son mucha ceremonia — así que la gente les da la vuelta y se rompen el código entre sí. Orux da la misma seguridad sin la ceremonia, porque el sistema ya sabe qué está haciendo cada quien.',
    },
    proof: [
      {
        en: 'Ownership changes what an edit means: your file applies live, someone else’s becomes a proposal.',
        es: 'El ownership cambia lo que significa una edición: tu archivo se aplica en vivo, el de otra persona se vuelve propuesta.',
      },
      {
        en: 'Saving warns the people whose code your change is about to break.',
        es: 'Guardar avisa a las personas cuyo código tu cambio está por romper.',
      },
      {
        en: 'Over 500 automated tests; the whole stack still runs locally.',
        es: 'Más de 500 pruebas automatizadas; todo el stack sigue corriendo en local.',
      },
    ],
    stats: [
      { value: '500+', label: { en: 'automated tests', es: 'pruebas automatizadas' } },
      { value: '4', label: { en: 'analysis tiers: LSP, AST, tree-sitter, regex', es: 'niveles de análisis: LSP, AST, tree-sitter, regex' } },
    ],
    cover: 'orux-tentative',
    points: [
      {
        title: { en: 'Nobody is stopped before they try.', es: 'A nadie se le detiene antes de intentarlo.' },
        body: {
          en: 'If the file is yours, your typing lands live for everyone. If it is someone else’s, you keep typing, the change stays local, and saving sends it to the owner as a diff to approve or reject in one click.',
          es: 'Si el archivo es tuyo, lo que escribes aterriza en vivo para todos. Si es de otra persona, sigues escribiendo, el cambio se queda local y al guardar le llega al dueño como un diff que aprueba o rechaza con un clic.',
        },
      },
      {
        title: { en: 'A warning before the break exists.', es: 'Un aviso antes de que exista la ruptura.' },
        body: {
          en: 'When a save changes the shape of a function others depend on, Orux works out who actually uses it and tells those people, with a severity — not “this file was touched”.',
          es: 'Cuando un guardado cambia la forma de una función de la que otros dependen, Orux calcula quién la usa realmente y se lo dice a esas personas, con una severidad — no «se tocó este archivo».',
        },
      },
      {
        title: { en: 'Git stays underneath.', es: 'Git sigue debajo.' },
        body: {
          en: 'Each team’s workspace is a real Git repository. git clone is enough to walk away with everything.',
          es: 'El workspace de cada equipo es un repositorio Git real. Con un git clone te llevas todo.',
        },
      },
    ],
    tags: ['python', 'typescript', 'realtime', 'postgres'],
    links: [{ label: L.repo, href: `${GH}/orux` }],
    figures: [
      {
        media: 'orux-tentative',
        zoom: 'md',
        alt: {
          en: 'The Orux editor in proposal mode: Kai types into a file Ana owns; the changed lines are marked as a local draft and Ana’s live cursor is on line 25.',
          es: 'El editor de Orux en modo propuesta: Kai escribe en un archivo de Ana; las líneas cambiadas están marcadas como borrador local y el cursor de Ana está vivo en la línea 25.',
        },
        caption: {
          en: 'Kai edits a file Ana owns. Nothing is blocked — the change is a proposal until Ana sees it.',
          es: 'Kai edita un archivo de Ana. Nada se bloquea: el cambio es una propuesta hasta que Ana lo ve.',
        },
      },
      {
        media: 'orux-review',
        zoom: 'md',
        alt: {
          en: 'A proposal awaiting review in Orux, shown as a diff with approve and reject buttons.',
          es: 'Una propuesta pendiente de revisión en Orux, mostrada como diff con botones de aprobar y rechazar.',
        },
        caption: {
          en: 'The owner’s side: a diff, a line count, approve or reject.',
          es: 'Del lado del dueño: un diff, un conteo de líneas, aprobar o rechazar.',
        },
      },
      {
        media: 'orux-impact',
        zoom: 'md',
        alt: {
          en: 'An incoming high-risk impact notice in Orux: a function that Kai’s file imports changed shape, with the affected folders marked in the file tree.',
          es: 'Un aviso de impacto de riesgo alto en Orux: una función que importa el archivo de Kai cambió de forma, con las carpetas afectadas marcadas en el árbol.',
        },
        caption: {
          en: 'The other side of a save: the owner of a dependent file is told a function they use changed shape.',
          es: 'El otro lado de un guardado: al dueño de un archivo dependiente se le avisa que una función que usa cambió de forma.',
        },
      },
    ],
  },

  /* ================================================================ *
   * Ferrol
   * ================================================================ */
  {
    slug: 'ferrol',
    name: 'Ferrol',
    category: 'products',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Business software · TypeScript · PostgreSQL', es: 'Software de negocio · TypeScript · PostgreSQL' },
    status: {
      en: 'Private repository · stages 0–8 complete, then a commercial engine over WhatsApp · the open criterion is external (domain and VPS)',
      es: 'Repositorio privado · etapas 0 a 8 completas, luego un motor comercial sobre WhatsApp · el criterio abierto es externo (dominio y VPS)',
    },
    statusTone: 'active',
    thesis: {
      en: 'The catalogue, pricing, customer accounts and invoicing a hardware store in Guadalajara runs on — built against its real product lists, not a demo dataset.',
      es: 'El catálogo, los precios, las cuentas de clientes y la facturación con los que trabaja una ferretería en Guadalajara — construido contra sus listas reales de productos, no contra datos de demostración.',
    },
    why: {
      en: 'Ferreterías Ferrol sells over twelve thousand articles identified by measurement, key and brand, and neither customers nor the people at the counter had a good way to find one. Real supplier files and real tax rules then showed which of the software’s assumptions were wrong.',
      es: 'Ferreterías Ferrol vende más de doce mil artículos que se identifican por medida, clave y marca, y ni los clientes ni quien atiende el mostrador tenían una buena forma de encontrar uno. Después, los archivos reales de proveedores y las reglas fiscales reales mostraron qué suposiciones del software estaban mal.',
    },
    proof: [
      {
        en: 'Built on the store’s real catalogue: 12,027 products grouped into 1,642 visual families.',
        es: 'Construido sobre el catálogo real de la tienda: 12,027 productos agrupados en 1,642 familias visuales.',
      },
      {
        en: 'Real supplier spreadsheets exposed bugs that synthetic tests had passed — each fixed with a regression test.',
        es: 'Hojas de cálculo reales de proveedores destaparon bugs que las pruebas sintéticas habían pasado — cada uno corregido con su prueba de regresión.',
      },
      {
        en: 'Found and fixed an invoice flow where customers got the PDF but never the legal XML.',
        es: 'Encontró y corrigió un flujo de facturación donde el cliente recibía el PDF pero nunca el XML fiscal.',
      },
    ],
    stats: [
      { value: '12,027', label: { en: 'real products from the store’s catalogue', es: 'productos reales del catálogo de la tienda' } },
      { value: '1,642', label: { en: 'visual families', es: 'familias visuales' } },
      { value: '85%', label: { en: 'fewer image searches', es: 'menos búsquedas de imagen' } },
    ],
    cover: 'ferrol-category',
    points: [
      {
        title: { en: 'The real list, end to end.', es: 'La lista real, de principio a fin.' },
        body: {
          en: 'A guided import reads the files the business actually keeps. A price engine derives prices from cost with per-list rules, and trade accounts sign in to see their own — isolated so one customer’s prices can never leak into another’s page.',
          es: 'Una importación guiada lee los archivos que el negocio de verdad tiene. Un motor de precios los deriva del costo con reglas por lista, y las cuentas comerciales entran para ver los suyos — aislados para que el precio de un cliente nunca se filtre a la página de otro.',
        },
      },
      {
        title: { en: 'No checkout, on purpose.', es: 'Sin checkout, a propósito.' },
        body: {
          en: 'Customers build a request that leaves through WhatsApp with a registered folio, which is how the store already sells. Software that fights how a business works loses.',
          es: 'El cliente arma una solicitud que sale por WhatsApp con un folio registrado, que es como la tienda ya vende. El software que pelea contra la forma de trabajar de un negocio pierde.',
        },
      },
      {
        title: { en: 'Photos by evidence, not by luck.', es: 'Fotos por evidencia, no por suerte.' },
        body: {
          en: 'Supplier names are abbreviated — “TOR” means screw (tornillo). An image search trusted the first result and gave a screw the picture of a web browser. Now a result is only kept when it carries enough evidence that it is the right part; otherwise the product stays without a photo and says why.',
          es: 'Los nombres del proveedor vienen abreviados — «TOR» es tornillo. Una búsqueda de imágenes confió en el primer resultado y a un tornillo le puso la imagen de un navegador web. Ahora un resultado solo se conserva si trae evidencia suficiente de que es la pieza correcta; si no, el producto se queda sin foto y dice por qué.',
        },
      },
      {
        title: { en: 'Invoices under real legal rules.', es: 'Facturas bajo reglas legales reales.' },
        body: {
          en: 'Mexican electronic invoicing is checked with a real schema validator and the tax authority’s own published transformations. Where the official files could not be obtained, the operation refuses to run instead of approximating.',
          es: 'La facturación electrónica mexicana se comprueba con un validador de esquemas real y las transformaciones que publica la propia autoridad fiscal. Donde no se pudieron obtener los archivos oficiales, la operación se niega a correr en lugar de aproximar.',
        },
      },
      {
        title: { en: 'Selling where the customers already are.', es: 'Vender donde ya están los clientes.' },
        body: {
          en: 'Since September the store’s WhatsApp is a sales channel inside one commercial core: company → contact → opportunity → request → quote. An AI agent reads messy orders into the real catalogue and proposes a draft quote with the engine’s price; it stops answering when a person replies from the phone app. 1,191 domain tests and 737 against PostgreSQL, per its documentation.',
          es: 'Desde septiembre el WhatsApp de la tienda es un canal de venta dentro de un solo núcleo comercial: empresa → contacto → oportunidad → solicitud → cotización. Un agente de IA lleva pedidos desordenados al catálogo real y propone una cotización en borrador con el precio del motor; deja de contestar cuando una persona responde desde la app del teléfono. 1,191 pruebas de dominio y 737 contra PostgreSQL, según su documentación.',
        },
      },
    ],
    tags: ['typescript', 'postgres'],
    links: [],
    privateRepo: true,
    figures: [
      {
        media: 'ferrol-home',
        zoom: 'md',
        alt: {
          en: 'The Ferrol catalogue home: one search field over twelve thousand articles, with the category tree underneath.',
          es: 'El inicio del catálogo de Ferrol: un solo buscador sobre doce mil artículos, con el árbol de categorías debajo.',
        },
        caption: {
          en: 'The catalogue home: one search field over twelve thousand articles.',
          es: 'El inicio del catálogo: un solo buscador sobre doce mil artículos.',
        },
      },
      {
        media: 'ferrol-category',
        zoom: 'lg',
        alt: {
          en: 'A Ferrol category listing with filters by brand and availability, and key, unit and reference price per row.',
          es: 'Un listado de categoría de Ferrol con filtros por marca y disponibilidad, y clave, unidad y precio de referencia por renglón.',
        },
        caption: {
          en: 'A branch with 2,597 articles. Captured against the production build with the real list loaded; the margin shown is a trial figure, not the store’s.',
          es: 'Una rama con 2,597 artículos. Capturado contra el build de producción con la lista real cargada; el margen que se ve es de ensayo, no el de la tienda.',
        },
      },
      {
        media: 'ferrol-mobile',
        narrow: true,
        alt: {
          en: 'The Ferrol catalogue home on a 390-pixel-wide phone screen.',
          es: 'El inicio del catálogo de Ferrol en una pantalla de teléfono de 390 píxeles de ancho.',
        },
        caption: {
          en: 'The same home at 390 px — the phone is where the counter actually reads it.',
          es: 'El mismo inicio a 390 px — el teléfono es donde el mostrador realmente lo lee.',
        },
      },
    ],
  },

  /* ================================================================ *
   * Studymation
   * ================================================================ */
  {
    slug: 'studymation',
    name: 'Studymation',
    category: 'products',
    weight: 'standard',
    depth: 'breakdown',
    year: '2026',
    kind: { en: 'Document platform · Python · Next.js', es: 'Plataforma de documentos · Python · Next.js' },
    status: { en: 'Open repository', es: 'Repositorio abierto' },
    statusTone: 'complete',
    thesis: {
      en: 'Turns a teacher’s assignment and rubric into a checked contract, then into a formatted Word document whose sources were actually looked up — or reported as missing.',
      es: 'Convierte la consigna y la rúbrica de un profesor en un contrato verificable, y luego en un documento de Word con formato cuyas fuentes se buscaron de verdad — o se reportan como faltantes.',
    },
    why: {
      en: 'The failure that matters most to a student handing in work is an invented reference, or a document that ignored half the rubric. Studymation is built around preventing exactly those two.',
      es: 'El fallo que más le importa a un estudiante que entrega un trabajo es una referencia inventada, o un documento que ignoró media rúbrica. Studymation está construido para evitar justo esos dos.',
    },
    proof: [
      {
        en: 'Citations come from academic databases and are revalidated; if none survive, the gap is recorded instead of filled.',
        es: 'Las citas salen de bases académicas y se revalidan; si ninguna sobrevive, el hueco se registra en vez de rellenarse.',
      },
      {
        en: 'After writing, the content is re-read against the rubric’s deliverables.',
        es: 'Después de escribir, el contenido se vuelve a leer contra los entregables de la rúbrica.',
      },
    ],
    stats: [
      { value: '3', label: { en: 'academic sources checked for every citation', es: 'fuentes académicas consultadas para cada cita' } },
      { value: '0', label: { en: 'invented references: a gap is recorded instead', es: 'referencias inventadas: se registra el hueco' } },
    ],
    cover: 'studymation-brief',
    points: [
      {
        title: { en: 'The rubric is a contract.', es: 'La rúbrica es un contrato.' },
        body: {
          en: 'The rubric is parsed into deliverables the pipeline must satisfy, and a later step audits the finished content against them.',
          es: 'La rúbrica se convierte en entregables que el pipeline tiene que cumplir, y un paso posterior audita el contenido terminado contra ellos.',
        },
      },
      {
        title: { en: 'A real SaaS around it.', es: 'Un SaaS real alrededor.' },
        body: {
          en: 'Accounts, plans, prepaid credits on an immutable ledger, Stripe payments with signed webhooks, and per-school templates for the cover page and styles.',
          es: 'Cuentas, planes, créditos de prepago sobre un libro contable inmutable, pagos con Stripe y webhooks firmados, y plantillas por escuela para la portada y los estilos.',
        },
      },
    ],
    tags: ['python', 'typescript', 'postgres', 'ai'],
    links: [{ label: L.repo, href: `${GH}/Studymation` }],
    figures: [
      {
        media: 'studymation-brief',
        zoom: 'md',
        alt: {
          en: 'The Studymation brief: topic, subject, student data and the teacher’s rubric pasted in full, with a readiness panel showing 7 of 7 required fields.',
          es: 'El brief de Studymation: tema, materia, datos del alumno y la rúbrica del profesor pegada completa, con un panel que marca 7 de 7 campos requeridos.',
        },
        caption: {
          en: 'The brief is the contract with the student, rubric included.',
          es: 'El brief es el contrato con el estudiante, rúbrica incluida.',
        },
      },
      {
        media: 'studymation-document',
        zoom: 'md',
        alt: {
          en: 'Two pages of a generated document: an institutional cover page and a body page with headings, an in-text citation and references.',
          es: 'Dos páginas de un documento generado: una portada institucional y una página con encabezados, una cita en el texto y referencias.',
        },
        caption: {
          en: 'Produced by running the real assembler on the repository’s test fixtures: cover, styles, citation and references are system output; the prose is fixture text, because that run had no model keys.',
          es: 'Producido corriendo el ensamblador real con los fixtures de prueba del repositorio: portada, estilos, cita y referencias son salida del sistema; la prosa es texto de fixture, porque esa corrida no tenía llaves de modelo.',
        },
      },
      {
        media: 'studymation-pipeline',
        zoom: 'lg',
        dark: true,
        alt: {
          en: 'Diagram from the repository: understand the assignment and rubric, write in phases, verify citations against real sources, deliver a formatted .docx.',
          es: 'Diagrama del repositorio: entender la consigna y la rúbrica, escribir por fases, verificar citas contra fuentes reales, entregar un .docx con formato.',
        },
        caption: {
          en: 'The pipeline as the repository documents it. No citation is invented: if no source survives, the gap is recorded.',
          es: 'El pipeline como lo documenta el repositorio. Ninguna cita se inventa: si no sobrevive una fuente, se registra el hueco.',
        },
      },
    ],
  },

  /* ================================================================ *
   * Índice Cero
   * ================================================================ */
  {
    slug: 'indice-cero',
    name: 'Índice Cero',
    category: 'education',
    weight: 'major',
    depth: 'breakdown',
    year: '2026',
    kind: { en: 'Learn-to-code platform · TypeScript · Next.js', es: 'Plataforma para aprender a programar · TypeScript · Next.js' },
    status: { en: 'Web app · open repository', es: 'App web · repositorio abierto' },
    statusTone: 'active',
    thesis: {
      en: 'A platform where students learn to program by writing real code in the browser — compiled, run and graded against hidden tests, with feedback that says exactly what went wrong.',
      es: 'Una plataforma donde los estudiantes aprenden a programar escribiendo código real en el navegador — compilado, ejecutado y calificado contra pruebas ocultas, con retroalimentación que dice exactamente qué salió mal.',
    },
    why: {
      en: 'At the CETI in Guadalajara, programming is often taught by copying code onto a blackboard, and the popular learning apps do not follow the syllabus. Failing those subjects is usually a lack of somewhere to practise, not a lack of effort.',
      es: 'En el CETI de Guadalajara, la programación muchas veces se enseña copiando código al pizarrón, y las apps populares de aprendizaje no siguen el temario. Reprobar esas materias casi siempre es falta de un lugar donde practicar, no falta de esfuerzo.',
    },
    proof: [
      {
        en: '4 courses · 56 units · 276 lessons · 227 practice exercises.',
        es: '4 cursos · 56 unidades · 276 lecciones · 227 prácticas.',
      },
      {
        en: 'Code is really compiled and checked against test cases, some of them hidden.',
        es: 'El código se compila de verdad y se revisa contra casos de prueba, algunos ocultos.',
      },
      {
        en: 'C++, C# and SQL — each course brings its own compiler.',
        es: 'C++, C# y SQL — cada curso trae su propio compilador.',
      },
    ],
    stats: [
      { value: '276', label: { en: 'lessons in 4 courses', es: 'lecciones en 4 cursos' } },
      { value: '227', label: { en: 'exercises graded by a real compiler', es: 'prácticas calificadas por un compilador real' } },
      { value: '3', label: { en: 'languages: C++, C#, SQL', es: 'lenguajes: C++, C#, SQL' } },
    ],
    cover: 'indice-challenge',
    points: [
      {
        title: { en: '90% practice, 10% theory.', es: '90 % práctica, 10 % teoría.' },
        body: {
          en: 'Every lesson ends in code the student writes. The explanation is short because the point is what happens after it.',
          es: 'Cada lección termina en código que escribe el estudiante. La explicación es corta porque lo importante es lo que pasa después.',
        },
      },
      {
        title: { en: 'Feedback that teaches.', es: 'Retroalimentación que enseña.' },
        body: {
          en: 'A failed challenge does not just say “incorrect”: it shows expected output next to yours, points at the line and column where they part, and keeps a hidden case so the fix cannot be fitted to the example.',
          es: 'Un reto fallido no solo dice «incorrecto»: pone la salida esperada junto a la tuya, señala la línea y la columna donde se separan y guarda un caso oculto para que la solución no se ajuste al ejemplo.',
        },
      },
    ],
    tags: ['typescript', 'postgres', 'education'],
    links: [
      { label: { en: 'Open Índice Cero', es: 'Abrir Índice Cero' }, href: 'https://cpp-ceti.vercel.app' },
      { label: L.repo, href: `${GH}/cpp-ceti` },
    ],
    figures: [
      {
        media: 'indice-challenge',
        zoom: 'lg',
        alt: {
          en: 'A C++ challenge: the statement, the student’s code in the editor, and the result — 0 of 2 tests passed, expected output next to the student’s, and a note that text is missing from column 12 of line 1.',
          es: 'Un reto de C++: el enunciado, el código del estudiante en el editor y el resultado — 0 de 2 pruebas aprobadas, la salida esperada junto a la del estudiante y el aviso de que falta texto desde la columna 12 de la línea 1.',
        },
        caption: {
          en: 'A real attempt with the classic integer-division mistake. Expected vs. actual, the exact column, and a hidden second case.',
          es: 'Un intento real con el error clásico de la división entera. Esperado contra obtenido, la columna exacta y un segundo caso oculto.',
        },
      },
      {
        media: 'indice-cycle',
        zoom: 'lg',
        alt: {
          en: 'Diagram from the repository: the five kinds of lesson step, and what happens when a challenge is submitted — compiled with g++, run against test cases, then either the differing line and column or XP and progress.',
          es: 'Diagrama del repositorio: los cinco tipos de paso de una lección, y qué pasa al enviar un reto — se compila con g++, se corre contra casos de prueba y sale la línea y columna que difieren, o XP y progreso.',
        },
        caption: {
          en: 'The lesson cycle of the C++ course, as the repository documents it: every lesson ends in code, and only passing the tests moves progress.',
          es: 'El ciclo de lección del curso de C++, como lo documenta el repositorio: toda lección termina en código, y solo pasar las pruebas mueve el progreso.',
        },
      },
    ],
    note: {
      en: 'Independent initiative. Not an official CETI product.',
      es: 'Iniciativa independiente. No es un producto oficial del CETI.',
    },
  },

  /* ================================================================ *
   * ACREDITA-BACH
   * ================================================================ */
  {
    slug: 'acredita-bach',
    name: 'ACREDITA-BACH',
    category: 'education',
    weight: 'standard',
    depth: 'note',
    year: '2026',
    kind: { en: 'Study engine · JavaScript', es: 'Motor de estudio · JavaScript' },
    status: { en: 'Runs entirely in the browser · open repository', es: 'Corre entero en el navegador · repositorio abierto' },
    statusTone: 'complete',
    thesis: {
      en: 'A daily study plan for the national high-school accreditation exam in México, built around one rule: nothing is asked before it has been taught.',
      es: 'Un plan de estudio diario para el examen nacional de acreditación del bachillerato en México, construido alrededor de una regla: nada se pregunta antes de haberse enseñado.',
    },
    why: {
      en: 'Generic study apps drop a syllabus into a quiz engine. This one is shaped by the exam itself — its seven areas, its 177 topics and the real length of its two sessions.',
      es: 'Las apps de estudio genéricas meten un temario en un motor de cuestionarios. Esta está moldeada por el propio examen — sus siete áreas, sus 177 temas y la duración real de sus dos sesiones.',
    },
    proof: [
      {
        en: '7 areas · 177 topics · 1,032 cards · 1,708 written questions.',
        es: '7 áreas · 177 temas · 1,032 tarjetas · 1,708 reactivos escritos.',
      },
      {
        en: 'Automated checks fail the build if a question can appear before its lesson.',
        es: 'Las comprobaciones automáticas fallan si una pregunta puede aparecer antes que su lección.',
      },
    ],
    stats: [
      { value: '177', label: { en: 'topics of the official guide', es: 'temas de la guía oficial' } },
      { value: '1,708', label: { en: 'written questions', es: 'reactivos escritos' } },
      { value: '1,032', label: { en: 'review cards', es: 'tarjetas de repaso' } },
    ],
    cover: 'acredita-today',
    points: [
      {
        title: { en: 'Teach, then ask.', es: 'Enseñar, luego preguntar.' },
        body: {
          en: 'New material arrives explained with a single button; the questions come later, with the exam’s format. Spaced repetition decides when each card comes back.',
          es: 'El material nuevo llega explicado con un solo botón; las preguntas vienen después, con el formato del examen. La repetición espaciada decide cuándo regresa cada tarjeta.',
        },
      },
      {
        title: { en: 'Simulations with the exam’s real shape.', es: 'Simulacros con la forma real del examen.' },
        body: {
          en: 'Full mock sessions of 106 and 99 questions with their real time limits, including the unscored pilot block, which is discounted when grading.',
          es: 'Simulacros completos de 106 y 99 reactivos con sus tiempos reales, incluido el bloque piloto que no puntúa y que se descuenta al calificar.',
        },
      },
      {
        title: { en: 'Thirty minutes a day, essentials first.', es: 'Treinta minutos al día, lo esencial primero.' },
        body: {
          en: 'The day is planned from a time budget — about 12 questions, a few review cards and one or two new topics in 30 minutes. Essential mode, on by default, uses 354 cards and 610 questions; anything can be marked to review apart, even mid-simulation.',
          es: 'El día se planea con un presupuesto de tiempo — unos 12 reactivos, pocas tarjetas de repaso y uno o dos temas nuevos en 30 minutos. El modo esencial, activado de fábrica, usa 354 tarjetas y 610 reactivos; cualquier cosa se puede marcar para repasarla aparte, incluso en pleno simulacro.',
        },
      },
    ],
    tags: ['javascript', 'education'],
    links: [{ label: L.repo, href: `${GH}/study-acreditabach` }],
    figures: [
      {
        media: 'acredita-today',
        zoom: 'md',
        alt: {
          en: 'The Today screen: 32 minutes split into 15 review cards, 2 new topics and 10 exam-format questions, with a warning that Mathematics is the area at risk.',
          es: 'La pantalla Hoy: 32 minutos repartidos en 15 tarjetas de repaso, 2 temas nuevos y 10 reactivos con formato de examen, con el aviso de que Matemáticas es el área en riesgo.',
        },
        caption: {
          en: 'A real study day with eight days of use behind it. The app has already decided what today holds, and why.',
          es: 'Una jornada real con ocho días de uso detrás. La app ya decidió qué toca hoy, y por qué.',
        },
      },
      {
        media: 'acredita-lesson',
        zoom: 'md',
        alt: {
          en: 'Step 16 of 32: a new topic arrives with its explanation and a single “got it” button.',
          es: 'Paso 16 de 32: un tema nuevo llega con su explicación y un solo botón de «ya entendí».',
        },
        caption: {
          en: 'Step 16 of 32 — first it is explained.',
          es: 'Paso 16 de 32 — primero se explica.',
        },
      },
      {
        media: 'acredita-item',
        zoom: 'md',
        alt: {
          en: 'Step 22 of 32: an exam-format question with a calculator available and an immediate explanation.',
          es: 'Paso 22 de 32: un reactivo con el formato del examen, calculadora disponible y explicación inmediata.',
        },
        caption: {
          en: 'Step 22 of 32 — then it is asked, in the exam’s format.',
          es: 'Paso 22 de 32 — después se pregunta, con el formato del examen.',
        },
      },
      {
        media: 'acredita-areas',
        zoom: 'lg',
        alt: {
          en: 'The calendar and the seven areas: a timeline from today to the exam day, topics seen per area, and a warning that the student is behind schedule.',
          es: 'El calendario y las siete áreas: una línea de tiempo de hoy al día del examen, los temas vistos por área y el aviso de que el estudiante va por detrás del calendario.',
        },
        caption: {
          en: 'From here to the exam: the plan knows the date, the seven areas that are graded separately, and how far behind the student is.',
          es: 'De aquí al examen: el plan sabe la fecha, las siete áreas que se acreditan por separado y cuánto va atrasado el estudiante.',
        },
      },
      {
        media: 'acredita-simulation',
        zoom: 'md',
        alt: {
          en: 'A full simulation: question 1 of 106 with the session clock at 4:29:59 and three options.',
          es: 'Un simulacro completo: reactivo 1 de 106 con el reloj de la sesión en 4:29:59 y tres opciones.',
        },
        caption: {
          en: 'Session 1 of the mock exam: 106 questions, the real time limit, three options — as in the official guide.',
          es: 'Sesión 1 del simulacro: 106 reactivos, el tiempo real, tres opciones — como en la guía oficial.',
        },
      },
    ],
    note: {
      en: 'Independent study tool. Not affiliated with or endorsed by Ceneval, and it does not guarantee results.',
      es: 'Herramienta de estudio independiente. Sin afiliación ni respaldo del Ceneval, y no garantiza resultados.',
    },
  },

  /* ================================================================ *
   * Ennard
   * ================================================================ */
  {
    slug: 'ennard',
    name: 'Ennard',
    category: 'ai',
    weight: 'major',
    depth: 'breakdown',
    year: '2026',
    kind: { en: 'Personal AI assistant · Python · Linux', es: 'Asistente personal de IA · Python · Linux' },
    status: {
      en: 'Private repository · installed and running on my own Linux machine',
      es: 'Repositorio privado · instalado y corriendo en mi propia máquina Linux',
    },
    statusTone: 'active',
    thesis: {
      en: 'A personal assistant that lives on my machine: it can look at things freely, but must ask before changing anything — and it speaks up on its own when a command fails and it thinks it matters.',
      es: 'Un asistente personal que vive en mi máquina: puede mirar libremente, pero tiene que preguntar antes de cambiar nada — y habla por su cuenta cuando un comando falla y cree que importa.',
    },
    why: {
      en: 'An assistant is useful when it already knows what you were doing, and dangerous when it can act without asking. Ennard is built around that split, and around not spending money on every typo.',
      es: 'Un asistente es útil cuando ya sabe qué estabas haciendo, y peligroso cuando puede actuar sin preguntar. Ennard está construido alrededor de esa división, y de no gastar dinero en cada typo.',
    },
    proof: [
      {
        en: '22 tools: reading is automatic, anything that changes the disk or leaves the machine needs approval.',
        es: '22 herramientas: leer es automático; cualquier cosa que cambie el disco o salga de la máquina necesita aprobación.',
      },
      {
        en: 'A small local model filters failures for free; the paid model is rationed to one call every ten minutes.',
        es: 'Un modelo local pequeño filtra los fallos gratis; el modelo de pago se raciona a una llamada cada diez minutos.',
      },
    ],
    stats: [
      { value: '22', label: { en: 'tools · 7 always ask first', es: 'herramientas · 7 siempre preguntan antes' } },
      { value: '181', label: { en: 'tests, plus real use on Linux', es: 'pruebas, más uso real en Linux' } },
    ],
    points: [
      {
        title: { en: 'Looking never interrupts.', es: 'Mirar nunca interrumpe.' },
        body: {
          en: 'Reading files, searching, checking git or the system happen without asking. Writing, deleting, running a shell command or going to the internet always stop and ask, with the exact action in front of you.',
          es: 'Leer archivos, buscar, revisar git o el sistema ocurre sin preguntar. Escribir, borrar, ejecutar un comando o salir a internet siempre se detiene y pregunta, con la acción exacta delante.',
        },
      },
      {
        title: { en: 'Memory that knows what kind of thing it knows.', es: 'Memoria que sabe qué tipo de cosa sabe.' },
        body: {
          en: 'Long-term memory marks each entry as a fact you told it, a preference, its own inference that might be wrong, something retrieved, or an open question.',
          es: 'La memoria a largo plazo marca cada entrada como un hecho que le dijiste, una preferencia, una inferencia suya que puede estar mal, algo recuperado o una pregunta abierta.',
        },
      },
    ],
    tags: ['python', 'ai', 'linux'],
    links: [],
    privateRepo: true,
    figures: [],
  },

  /* ================================================================ *
   * cesarmanzocode-rice
   * ================================================================ */
  {
    slug: 'cesarmanzocode-rice',
    name: 'cesarmanzocode-rice',
    category: 'environment',
    weight: 'minor',
    depth: 'note',
    year: '2026',
    kind: { en: 'Hyprland environment · Bash · Lua', es: 'Entorno Hyprland · Bash · Lua' },
    status: { en: 'Open repository', es: 'Repositorio abierto' },
    statusTone: 'complete',
    thesis: {
      en: 'My Linux desktop as a reusable, reproducible install — with themes, behaviour and personal preferences kept apart.',
      es: 'Mi escritorio Linux como una instalación reutilizable y reproducible — con temas, comportamiento y preferencias personales separados.',
    },
    why: {
      en: 'Dotfiles usually mix everything together, so changing a theme breaks a keybind and pulling updates overwrites your settings.',
      es: 'Los dotfiles suelen mezclarlo todo, así que cambiar un tema rompe un atajo y bajar actualizaciones sobrescribe tu configuración.',
    },
    proof: [
      {
        en: 'Dry-run mode, automatic backups and validation scripts.',
        es: 'Modo de simulación, respaldos automáticos y scripts de validación.',
      },
    ],
    stats: [],
    cover: 'rice-signal',
    points: [],
    tags: ['linux'],
    links: [{ label: L.repo, href: `${GH}/cesarmanzocode-rice` }],
    figures: [
      {
        media: 'rice-signal',
        dark: true,
        alt: {
          en: 'The monochrome “signal” wallpaper shipped with the environment: thin grey lines and points on black.',
          es: 'El fondo de pantalla monocromo «signal» que trae el entorno: líneas y puntos grises sobre negro.',
        },
        caption: {
          en: 'One of the wallpapers the repository ships with its monochrome theme.',
          es: 'Uno de los fondos que el repositorio trae con su tema monocromo.',
        },
      },
    ],
  },
  /* ================================================================ *
   * vidrio
   * ================================================================ */
  {
    slug: 'vidrio',
    name: 'vidrio',
    category: 'systems',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Browser engine from scratch · Rust', es: 'Motor de navegador desde cero · Rust' },
    status: { en: 'v0.1.0 · K0–K5 closed · Arch Linux x86-64 with X11', es: 'v0.1.0 · K0–K5 cerradas · Arch Linux x86-64 con X11' },
    statusTone: 'active',
    thesis: {
      en: 'A web browser engine written from scratch — HTML, CSS, layout, painting, its own TLS and its own JavaScript engine — measured only with the official suites, against real browsers on the same PC.',
      es: 'Un motor de navegador escrito desde cero — HTML, CSS, layout, pintado, su propio TLS y su propio motor de JavaScript — medido solo con las suites oficiales, contra navegadores reales en la misma PC.',
    },
    why: {
      en: 'Its only dependencies are the kernel, glibc and X11: no V8, no Servo, no WebKit, no Gecko. The question is not whether it can draw a page but how close it gets, measured the way browsers measure themselves — web-platform-tests against Firefox, Chromium and Servo, and test262 against Boa.',
      es: 'Sus únicas dependencias son el kernel, glibc y X11: nada de V8, Servo, WebKit ni Gecko. La pregunta no es si puede dibujar una página sino qué tan cerca llega, medido como se miden los navegadores — web-platform-tests contra Firefox, Chromium y Servo, y test262 contra Boa.',
    },
    proof: [
      {
        en: 'On 26 directories of web-platform-tests it passes 1,321,759 units against Servo’s 1,319,965 — ahead by 1,794 in a single run, a margin the project itself says can flip.',
        es: 'En 26 directorios de web-platform-tests pasa 1,321,759 unidades contra 1,319,965 de Servo — arriba por 1,794 en una sola corrida, un margen que el propio proyecto dice que puede invertirse.',
      },
      {
        en: 'Its JavaScript engine passes 91,984 of 92,012 test262 scenarios; Boa passes 90,598.',
        es: 'Su motor de JavaScript pasa 91,984 de 92,012 escenarios de test262; Boa pasa 90,598.',
      },
      {
        en: 'It renders real pages over its own TLS 1.3 — the captures on this page come from it.',
        es: 'Renderiza páginas reales con su propio TLS 1.3 — las capturas de esta página salen de él.',
      },
    ],
    stats: [
      { value: '0.9883', label: { en: 'R(total) against Firefox · Servo: 0.9869, one run', es: 'R(total) contra Firefox · Servo: 0.9869, una corrida' } },
      { value: '91,984', label: { en: 'of 92,012 test262 scenarios passed by vjs', es: 'de 92,012 escenarios de test262 que pasa vjs' } },
      { value: '171,119', label: { en: 'lines of product code, no engine underneath', es: 'líneas de producto, sin otro motor debajo' } },
    ],
    cover: 'vidrio-gnu',
    points: [
      {
        title: { en: 'Measured the way browsers are.', es: 'Medido como se miden los navegadores.' },
        body: {
          en: 'web-platform-tests run through the official `./wpt run` harness, driven over vidrio’s own WebDriver server; test262 runs with one runner for every engine. Pinned revisions, the same PC, real Firefox 159, Chromium 156, Servo 0.8.0 and Boa 0.22.0.',
          es: 'web-platform-tests corre con el arnés oficial `./wpt run`, manejado por el propio servidor WebDriver de vidrio; test262 corre con un mismo corredor para todos los motores. Revisiones fijadas, la misma PC, Firefox 159, Chromium 156, Servo 0.8.0 y Boa 0.22.0 reales.',
        },
      },
      {
        title: { en: 'Ahead of Servo — once, and barely.', es: 'Arriba de Servo — una vez, y por poco.' },
        body: {
          en: 'R(total) is 0.9883 against Servo’s 0.9869: 1,794 PASS units, 0.13% of vidrio’s, from one run of each product. vidrio is still below Servo in 13 of the 26 directories; the lead comes mostly from selectors and fonts.',
          es: 'R(total) es 0.9883 contra 0.9869 de Servo: 1,794 unidades PASS, el 0.13 % de las de vidrio, de una sola corrida de cada producto. vidrio sigue por debajo de Servo en 13 de los 26 directorios; la ventaja sale sobre todo de selectores y fuentes.',
        },
      },
      {
        title: { en: 'Everything underneath is its own.', es: 'Todo lo de abajo es propio.' },
        body: {
          en: 'HTTP/1.1, TLS 1.3 and X.509; gzip, deflate and Brotli; the standard HTML parser; CSS with cascade layers; flex, grid with subgrid and tables; text shaping and bidi; PNG, GIF and JPEG; a bytecode interpreter whose garbage collector is shared with the DOM.',
          es: 'HTTP/1.1, TLS 1.3 y X.509; gzip, deflate y Brotli; el parser HTML del estándar; CSS con capas de cascada; flex, grid con subgrid y tablas; shaping de texto y bidi; PNG, GIF y JPEG; un intérprete de bytecode cuyo recolector de basura comparte con el DOM.',
        },
      },
      {
        title: { en: 'What it is not.', es: 'Lo que no es.' },
        body: {
          en: 'One process, no sandbox, no JIT. Its TLS is not claimed to be constant-time, so it is for loading the test server, not for browsing safely. Browsing real pages outside the suites is not measured.',
          es: 'Un solo proceso, sin sandbox, sin JIT. Su TLS no se afirma de tiempo constante, así que sirve para cargar el servidor de pruebas, no para navegar con seguridad. Navegar páginas reales fuera de las suites no se mide.',
        },
      },
    ],
    tags: ['rust', 'verification'],
    links: [
      { label: L.repo, href: `${GH}/vidrio` },
      { label: { en: 'What it does not prove', es: 'Lo que no demuestra' }, href: `${GH}/vidrio/blob/main/LIMITATIONS.md` },
    ],
    figures: [
      {
        media: 'vidrio-gnu',
        alt: { en: 'gnu.org rendered by vidrio: the purple donation banner, the GNU logo and the red navigation bar.', es: 'gnu.org renderizado por vidrio: el banner morado de donación, el logo de GNU y la barra roja de navegación.' },
        caption: { en: 'gnu.org, same session. A capture, not a measurement: browsing real pages is outside what vidrio measures.', es: 'gnu.org, misma sesión. Una captura, no una medición: navegar páginas reales queda fuera de lo que vidrio mide.' },
      },
      {
        media: 'vidrio-rust',
        alt: { en: 'rust-lang.org rendered by vidrio: navigation links, the language selector, the “Rust” title in its web font and the yellow Get Started button.', es: 'rust-lang.org renderizado por vidrio: enlaces de navegación, el selector de idioma, el título «Rust» en su fuente web y el botón amarillo Get Started.' },
        caption: { en: 'rust-lang.org with its web fonts, laid out and rasterised by vidrio.', es: 'rust-lang.org con sus fuentes web, acomodado y rasterizado por vidrio.' },
      },
      {
        media: 'vidrio-python',
        alt: { en: 'python.org rendered by vidrio, with the site’s own red notice that its interactive scripts did not run.', es: 'python.org renderizado por vidrio, con el aviso rojo del propio sitio de que sus scripts interactivos no corrieron.' },
        caption: { en: 'python.org, rendered by vidrio 0.1.0 over its own TLS 1.3 in an 800×600 window, 2026-12-03. The red notice is the site’s own fallback: its interactive scripts did not run under vidrio — shown as it came out.', es: 'python.org, renderizado por vidrio 0.1.0 con su propio TLS 1.3 en una ventana de 800×600, 2026-12-03. El aviso rojo es el respaldo del propio sitio: sus scripts interactivos no corrieron en vidrio — se muestra tal como salió.' },
      },
      {
        media: 'vidrio-mdn',
        alt: { en: 'MDN Web Docs home rendered by vidrio: the headline “Resources for Developers, by Developers” and a text-art illustration.', es: 'El inicio de MDN Web Docs renderizado por vidrio: el titular «Resources for Developers, by Developers» y una ilustración de texto.' },
        caption: { en: 'MDN’s home, same session. Four pages rendered; seven others came out blank and are not shown.', es: 'El inicio de MDN, misma sesión. Se renderizaron cuatro páginas; otras siete salieron en blanco y no se muestran.' },
      },
    ],
  },

  /* ================================================================ *
   * CommitProof
   * ================================================================ */
  {
    slug: 'commitproof',
    name: 'CommitProof',
    category: 'devtools',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Jepsen-style durability verifier · Go', es: 'Verificador de durabilidad al estilo Jepsen · Go' },
    status: { en: 'v1.0.0 · K1–K7 closed · finding packages not published upstream', es: 'v1.0.0 · K1–K7 cerradas · paquetes de hallazgos sin publicar upstream' },
    statusTone: 'complete',
    thesis: {
      en: 'Searches for counterexamples to what Multigres publicly guarantees — that an acknowledged commit survives failovers, split brain and membership changes — and reports bounded evidence, never a proof.',
      es: 'Busca contraejemplos a lo que Multigres garantiza en público — que un commit reconocido sobrevive a failovers, split brain y cambios de membresía — y reporta evidencia acotada, nunca una prueba.',
    },
    why: {
      en: 'A durability promise is tested by trying to break it. CommitProof builds Multigres from source at one pinned commit, runs it as a multi-container cluster, injects seeded faults that only count once a predicate confirms them, and judges the history with checkers that were themselves validated on synthetic histories.',
      es: 'Una promesa de durabilidad se prueba intentando romperla. CommitProof compila Multigres desde la fuente en un commit fijado, lo corre como un clúster de varios contenedores, inyecta fallas sembradas que solo cuentan cuando un predicado las confirma y juzga el historial con comprobadores que a su vez se validaron sobre historiales sintéticos.',
    },
    proof: [
      { en: 'No acknowledged write was lost in any of 130 valid runs on the real build.', es: 'Ninguna escritura reconocida se perdió en ninguna de 130 corridas válidas sobre el build real.' },
      { en: '19 runs failed; they became 14 finding packages, each sealed, minimized and replayable with one command.', es: '19 corridas fallaron; se volvieron 14 paquetes de hallazgos, cada uno sellado, reducido y repetible con un comando.' },
      { en: 'Five mutants planted in Multigres, each caught by a directed fault schedule.', es: 'Cinco mutantes sembrados en Multigres, cada uno detectado por un calendario de fallas dirigido.' },
    ],
    stats: [
      { value: '130', label: { en: 'valid runs on Multigres e3cbdbb · 19 failed', es: 'corridas válidas sobre Multigres e3cbdbb · 19 fallaron' } },
      { value: '0', label: { en: 'acknowledged writes lost', es: 'escrituras reconocidas perdidas' } },
      { value: '14', label: { en: 'finding packages, sealed and replayable', es: 'paquetes de hallazgos, sellados y repetibles' } },
    ],
    cover: 'commitproof-timeline',
    points: [
      {
        title: { en: 'Bounded, not proven.', es: 'Acotado, no probado.' },
        body: {
          en: 'A clean result is a count: in N valid runs of a stated fault schedule no violation was seen, so at 95% confidence the per-run violation probability is below a bound — 0.259 for 10 runs. What was not tested is written next to it.',
          es: 'Un resultado limpio es una cuenta: en N corridas válidas de un calendario de fallas declarado no se vio ninguna violación, así que con 95 % de confianza la probabilidad de violación por corrida está bajo una cota — 0.259 para 10 corridas. Lo que no se probó va escrito al lado.',
        },
      },
      {
        title: { en: 'A fault counts once it is confirmed.', es: 'Una falla cuenta cuando se confirma.' },
        body: {
          en: 'Partitions, kills, slow disks and membership changes come from a seeded schedule, and each one is checked by a predicate before it counts. A run whose faults could not be confirmed is INVALID, re-run with the same seed, and never counted.',
          es: 'Particiones, muertes, discos lentos y cambios de membresía salen de un calendario sembrado, y cada uno se comprueba con un predicado antes de contar. Una corrida cuyas fallas no se pudieron confirmar es INVALID, se repite con la misma semilla y nunca se cuenta.',
        },
      },
      {
        title: { en: 'What vanished was never acknowledged.', es: 'Lo que desapareció nunca se reconoció.' },
        body: {
          en: 'The high-severity findings are reads of writes their client was never told had succeeded, which the next failover removes: PostgreSQL behaviour — a cancelled synchronous-replication wait commits locally — exposed by Multigres’ cancel-on-timeout path.',
          es: 'Los hallazgos de severidad alta son lecturas de escrituras que a su cliente nunca se le confirmaron y que el siguiente failover elimina: comportamiento de PostgreSQL — una espera de replicación síncrona cancelada confirma en local — expuesto por la ruta de cancelación por tiempo de Multigres.',
        },
      },
      {
        title: { en: 'Sealed, and rendered from the seal.', es: 'Sellado, y renderizado desde el sello.' },
        body: {
          en: 'Each run is a hash-chained history under a Merkle seal. The incident report is computed only from the sealed run; re-rendered on 2026-12-03, it came out byte-identical to the committed one.',
          es: 'Cada corrida es un historial encadenado por hash bajo un sello Merkle. El reporte de incidente se calcula solo a partir de la corrida sellada; re-renderizado el 2026-12-03, salió idéntico byte a byte al versionado.',
        },
      },
    ],
    tags: ['go', 'verification', 'postgres'],
    links: [
      { label: L.repo, href: `${GH}/commitproof` },
      { label: { en: 'Limitations', es: 'Limitaciones' }, href: `${GH}/commitproof/blob/main/docs/LIMITATIONS.md` },
    ],
    figures: [
      {
        media: 'commitproof-timeline',
        zoom: 'lg',
        alt: {
          en: 'The timeline of a real incident report: fault windows, the observed leader moving from n1 to n2, per-client lanes of ok, failed and unknown operations, completions per gateway, WAL position and status-probe latency over 60 seconds.',
          es: 'La línea de tiempo de un reporte de incidente real: ventanas de falla, el líder observado pasando de n1 a n2, carriles por cliente de operaciones ok, fallidas y de resultado desconocido, completadas por gateway, posición del WAL y latencia de la sonda de estado en 60 segundos.',
        },
        caption: {
          en: 'Campaign C2, seed 3, real build, verdict FAIL. Rendered by cpreport from the sealed run — every mark comes from the history and the checkers.',
          es: 'Campaña C2, semilla 3, build real, veredicto FAIL. Renderizado por cpreport desde la corrida sellada — cada marca sale del historial y de los comprobadores.',
        },
      },
      {
        media: 'commitproof-campaign',
        zoom: 'lg',
        alt: {
          en: 'The K7 campaign summary page: one row per campaign and profile with valid, INVALID, PASS and FAIL runs, violations with Wilson 95% intervals, bounds, operations, ok writes, confirmed faults and exposure.',
          es: 'La página de resumen de la campaña K7: un renglón por campaña y perfil con corridas válidas, INVALID, PASS y FAIL, violaciones con intervalos de Wilson al 95 %, cotas, operaciones, escrituras ok, fallas confirmadas y exposición.',
        },
        caption: {
          en: 'The K7 campaign page, as committed in evidence/K7/report: INVALID runs listed, never counted.',
          es: 'La página de la campaña K7, como está versionada en evidence/K7/report: las corridas INVALID se listan, nunca se cuentan.',
        },
      },
    ],
    note: {
      en: 'Independent project. Not affiliated with or endorsed by Multigres or Supabase. The finding packages are written in the upstream issue format and have not been published.',
      es: 'Proyecto independiente. Sin afiliación ni respaldo de Multigres ni de Supabase. Los paquetes de hallazgos están escritos en el formato de issue upstream y no se han publicado.',
    },
  },

  /* ================================================================ *
   * bitacora
   * ================================================================ */
  {
    slug: 'bitacora',
    name: 'bitacora',
    category: 'data',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Log-structured block storage · Rust', es: 'Almacenamiento de bloques log-structured · Rust' },
    status: { en: 'K1–K3 closed · ublk frontend built, not demonstrated (needs root)', es: 'K1–K3 cerradas · frontend ublk compilado, no demostrado (requiere root)' },
    statusTone: 'active',
    thesis: {
      en: 'A block storage engine written from scratch: volumes of 4 KiB blocks in an ordinary file, with explicit durability, checksums, garbage collection, snapshots, online backups, live migration and replication with fencing.',
      es: 'Un motor de almacenamiento de bloques escrito desde cero: volúmenes de bloques de 4 KiB en un archivo ordinario, con durabilidad explícita, checksums, recolección de basura, snapshots, backups en línea, migración en vivo y replicación con fencing.',
    },
    why: {
      en: 'It is the runnable, open answer to an interview prompt — design a storage engine to power something like Railway’s volumes. It does not describe or imitate Railway’s engine: the only Railway figure it uses is the published one, 3,000 read and 3,000 write IOPS per volume.',
      es: 'Es la respuesta ejecutable y abierta a una pregunta de entrevista — diseñar un motor de almacenamiento para algo como los volúmenes de Railway. No describe ni imita el motor de Railway: la única cifra suya que usa es la publicada, 3,000 IOPS de lectura y 3,000 de escritura por volumen.',
    },
    proof: [
      {
        en: '28,500 read and 11,348 write IOPS on one desktop machine — above the 3,000 reference, which is not the same contract or the same machine.',
        es: '28,500 IOPS de lectura y 11,348 de escritura en una máquina de escritorio — sobre la referencia de 3,000, que no es el mismo contrato ni la misma máquina.',
      },
      {
        en: 'Garbage-collection write amplification brought from 3.9964 to 2.4526 by one design decision, under its 2.5 threshold.',
        es: 'La amplificación de escritura del GC bajó de 3.9964 a 2.4526 con una decisión de diseño, bajo su umbral de 2.5.',
      },
      {
        en: 'Three replicas, a follower killed: all three volumes converge to the model’s SHA-256.',
        es: 'Tres réplicas, un seguidor matado: los tres volúmenes convergen al SHA-256 del modelo.',
      },
    ],
    stats: [
      { value: '28,500', label: { en: 'read IOPS · random 4 KiB, 8 threads', es: 'IOPS de lectura · 4 KiB aleatorios, 8 hilos' } },
      { value: '2.4526', label: { en: 'GC write amplification, hot/cold load', es: 'amplificación de escritura del GC, carga caliente/fría' } },
      { value: '1,000', label: { en: 'seeded power cuts on a simulated disk', es: 'cortes de energía sembrados en un disco simulado' } },
    ],
    points: [
      {
        title: { en: 'Durability is explicit.', es: 'La durabilidad es explícita.' },
        body: {
          en: 'A write is durable after FLUSH or FUA, not before. Recovery reads the log back; a block of the last batch before a cut that fails its checksum is treated as never written, not as data.',
          es: 'Una escritura es durable después de FLUSH o FUA, no antes. La recuperación relee el log; un bloque del último lote antes de un corte que no pasa su checksum se trata como no escrito, no como dato.',
        },
      },
      {
        title: { en: 'A skipped check is not a pass.', es: 'Una comprobación omitida no es un aprobado.' },
        body: {
          en: 'Every figure comes from a file in results/ with the machine, the command, the date and the commit. The two criteria that need root — a real ublk block device under ext4 — exit 77 and are listed as skipped.',
          es: 'Toda cifra sale de un archivo de results/ con la máquina, el comando, la fecha y el commit. Los dos criterios que necesitan root — un dispositivo ublk real con ext4 — salen con 77 y se listan como omitidos.',
        },
      },
      {
        title: { en: 'Replication with epochs.', es: 'Replicación con épocas.' },
        body: {
          en: 'Three fixed replicas and a primary. A stale primary that comes back is fenced by its epoch; a follower that falls behind is resynchronized by delta, or in full.',
          es: 'Tres réplicas fijas y un principal. Un principal viejo que regresa queda fuera por su época; un seguidor que se atrasa se resincroniza por delta, o completo.',
        },
      },
    ],
    tags: ['rust', 'linux', 'verification'],
    links: [
      { label: L.repo, href: `${GH}/bitacora` },
      { label: { en: 'What it does not prove', es: 'Lo que no demuestra' }, href: `${GH}/bitacora/blob/main/LIMITATIONS.md` },
    ],
    figures: [],
    note: {
      en: 'Independent project. Not affiliated with Railway; it does not describe Railway’s internal engine.',
      es: 'Proyecto independiente. Sin afiliación con Railway; no describe el motor interno de Railway.',
    },
  },

  /* ================================================================ *
   * mta-proof
   * ================================================================ */
  {
    slug: 'mta-proof',
    name: 'mta-proof',
    category: 'devtools',
    weight: 'major',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Test bench for an outbound MTA · Go · Python', es: 'Banco de pruebas de un MTA saliente · Go · Python' },
    status: { en: 'v1.0.0 · K0–K3 closed · one machine, no real deliverability', es: 'v1.0.0 · K0–K3 cerradas · una máquina, sin entregabilidad real' },
    statusTone: 'complete',
    thesis: {
      en: 'A Jepsen-style bench for the sending side of a transactional email service: a simulator of mailbox providers, a delivery engine written here, and an independent verifier that kills it and decides what happened.',
      es: 'Un banco al estilo Jepsen para el lado que envía de un servicio de correo transaccional: un simulador de proveedores de buzones, un motor de entrega escrito aquí y un verificador independiente que lo mata y decide qué pasó.',
    },
    why: {
      en: 'Email delivery fails slowly and quietly: a deferral that never expires, a duplicate after a crash, one tenant starving the rest. The bench makes those failures happen on purpose and decides 22 safety and liveness properties from the raw traces.',
      es: 'La entrega de correo falla lento y en silencio: un diferimiento que nunca expira, un duplicado tras una caída, un tenant que deja sin turno a los demás. El banco provoca esas fallas a propósito y decide 22 propiedades de seguridad y vivacidad sobre las trazas crudas.',
    },
    proof: [
      {
        en: '10,000 messages, 30 kill -9 of the engine, 0 lost; every duplicate had a kill inside its window.',
        es: '10,000 mensajes, 30 kill -9 del motor, 0 perdidos; cada duplicado tuvo una muerte dentro de su ventana.',
      },
      { en: 'Each of six planted mutants makes its own property fail.', es: 'Cada uno de seis mutantes sembrados hace fallar su propia propiedad.' },
      {
        en: 'An external MTA, Haraka 3.3.5, judged by the same receiver: 10,015 messages, 0 violations.',
        es: 'Un MTA externo, Haraka 3.3.5, juzgado por el mismo receptor: 10,015 mensajes, 0 violaciones.',
      },
    ],
    stats: [
      { value: '0', label: { en: 'messages lost across 30 kill -9', es: 'mensajes perdidos en 30 kill -9' } },
      { value: '22', label: { en: 'properties decided from raw traces', es: 'propiedades decididas sobre trazas crudas' } },
      { value: '6/6', label: { en: 'mutants caught by their property', es: 'mutantes detectados por su propiedad' } },
    ],
    points: [
      {
        title: { en: 'Every rule cites its source.', es: 'Cada regla cita su fuente.' },
        body: {
          en: 'Provider profiles are declarative, and each limit is either a public source or an assumption marked as one. Real provider limits are not published, and the bench says so instead of guessing.',
          es: 'Los perfiles de proveedor son declarativos, y cada límite es una fuente pública o un supuesto marcado como tal. Los límites reales de los proveedores no se publican, y el banco lo dice en lugar de adivinar.',
        },
      },
      {
        title: { en: 'Killed in the worst window.', es: 'Matado en la peor ventana.' },
        body: {
          en: 'Five of the 30 kills land between the receiver’s 250 and the engine recording it — the instant a duplicate cannot be avoided. Duplicates are allowed only there.',
          es: 'Cinco de las 30 muertes caen entre el 250 del receptor y el momento en que el motor lo registra — el instante en que un duplicado no se puede evitar. Los duplicados solo se admiten ahí.',
        },
      },
      {
        title: { en: 'Deterministic where it can be.', es: 'Determinista donde se puede.' },
        body: {
          en: 'In simulated mode the clock is virtual: two runs with the same seed give the same trace hash, another seed a different one. Re-run on 2026-12-03, the hashes matched the README’s.',
          es: 'En modo simulado el reloj es virtual: dos corridas con la misma semilla dan el mismo hash de traza, otra semilla uno distinto. Re-corrido el 2026-12-03, los hashes coincidieron con los del README.',
        },
      },
      {
        title: { en: 'Debuggable afterwards.', es: 'Depurable después.' },
        body: {
          en: '`mtaq` reads the event log read-only and rebuilds the causal timeline of any message: each attempt, its route, IP and TLS, the answer, and how it was classified.',
          es: '`mtaq` lee el registro de eventos en solo lectura y reconstruye la línea de tiempo causal de cualquier mensaje: cada intento, su ruta, IP y TLS, la respuesta y cómo se clasificó.',
        },
      },
    ],
    tags: ['go', 'python', 'verification'],
    links: [
      { label: L.repo, href: `${GH}/mta-proof` },
      { label: { en: 'What it does not prove', es: 'Lo que no demuestra' }, href: `${GH}/mta-proof/blob/main/LIMITATIONS.md` },
    ],
    figures: [],
  },

  /* ================================================================ *
   * chispa
   * ================================================================ */
  {
    slug: 'chispa',
    name: 'chispa',
    category: 'systems',
    weight: 'standard',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Multi-tenant edge functions runtime · Rust', es: 'Runtime multi-tenant de edge functions · Rust' },
    status: { en: 'v0.1.0 · K0–K3 closed · one local machine', es: 'v0.1.0 · K0–K3 cerradas · una máquina local' },
    statusTone: 'active',
    thesis: {
      en: 'One function contract on two tiers: V8 isolates for short, numerous work, and Firecracker microVMs restored from a snapshot when a stronger boundary is needed.',
      es: 'Un solo contrato de función en dos niveles: isolates de V8 para lo corto y numeroso, y microVMs Firecracker restauradas desde un snapshot cuando hace falta una frontera más fuerte.',
    },
    why: {
      en: 'An edge platform has to cut off a runaway function without hurting its neighbour, deploy without dropping requests, and keep one tenant’s secrets out of another’s. Each of those is a script in acceptance/ that passes or fails.',
      es: 'Una plataforma edge tiene que cortar una función desbocada sin dañar a su vecina, desplegar sin tirar peticiones y mantener los secretos de un tenant fuera de los de otro. Cada una de esas cosas es un script en acceptance/ que pasa o falla.',
    },
    proof: [
      {
        en: 'A function spinning forever is cut at its 200 ms CPU limit while a healthy one keeps answering in the same process.',
        es: 'Una función que gira para siempre se corta en su límite de 200 ms de CPU mientras una sana sigue respondiendo en el mismo proceso.',
      },
      { en: 'Median cold start: 18.00 ms without pool or snapshot, 3.63 ms with both.', es: 'Arranque en frío mediano: 18.00 ms sin pool ni snapshot, 3.63 ms con ambos.' },
      {
        en: 'The same function answers identically in an isolate and inside a microVM restored in 24.887 ms.',
        es: 'La misma función responde igual en un isolate y dentro de una microVM restaurada en 24.887 ms.',
      },
    ],
    stats: [
      { value: '3.63 ms', label: { en: 'median cold start with pool and snapshot', es: 'arranque en frío mediano con pool y snapshot' } },
      { value: '28', label: { en: 'acceptance scripts passing with no network', es: 'scripts de aceptación que pasan sin red' } },
      { value: '319 MiB', label: { en: 'peak RSS of the whole suite · cap 3072', es: 'pico de RSS de toda la suite · tope 3072' } },
    ],
    points: [
      {
        title: { en: 'Supabase’s function API.', es: 'La API de funciones de Supabase.' },
        body: {
          en: 'Functions are written against `Deno.serve`, `Deno.env.get`, `Deno.upgradeWebSocket` and `EdgeRuntime.waitUntil`, and routed by `/<project>/<function>` to the deployed version, with hot deploys that drop nothing.',
          es: 'Las funciones se escriben contra `Deno.serve`, `Deno.env.get`, `Deno.upgradeWebSocket` y `EdgeRuntime.waitUntil`, y se enrutan por `/<proyecto>/<función>` a la versión desplegada, con despliegues en caliente que no tiran nada.',
        },
      },
      {
        title: { en: 'Limits that land — near the limit.', es: 'Límites que se cumplen — cerca del límite.' },
        body: {
          en: 'CPU, heap and wall clock per invocation, answered with 546 or 504. The cut is not exact: with `cpu_ms: 200` the 546 arrived 0.206 s after the request.',
          es: 'CPU, heap y reloj de pared por invocación, respondidos con 546 o 504. El corte no es exacto: con `cpu_ms: 200` el 546 llegó 0.206 s después de la petición.',
        },
      },
      {
        title: { en: 'One span and one metric per invocation.', es: 'Un span y una métrica por invocación.' },
        body: {
          en: 'Each invocation leaves exactly one OpenTelemetry span and one data point with eight attributes, a line in `invocations.jsonl`, and feeds the error-rate and latency alerts.',
          es: 'Cada invocación deja exactamente un span de OpenTelemetry y un punto con ocho atributos, una línea en `invocations.jsonl`, y alimenta las alertas de tasa de error y de latencia.',
        },
      },
      {
        title: { en: 'Where the boundary is.', es: 'Dónde está la frontera.' },
        body: {
          en: 'All isolates share a process: the isolate is a logical boundary that a V8 bug could cross. The microVM is the strong one — and it runs without a jailer, with no network inside.',
          es: 'Todos los isolates comparten un proceso: el isolate es una frontera lógica que un bug de V8 podría cruzar. La microVM es la fuerte — y corre sin jailer, sin red dentro.',
        },
      },
    ],
    tags: ['rust', 'typescript', 'supabase'],
    links: [{ label: L.repo, href: `${GH}/chispa` }],
    figures: [],
    note: { en: 'Independent project. Not affiliated with or endorsed by Supabase.', es: 'Proyecto independiente. Sin afiliación ni respaldo de Supabase.' },
  },

  /* ================================================================ *
   * sello
   * ================================================================ */
  {
    slug: 'sello',
    name: 'sello',
    category: 'devtools',
    weight: 'standard',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Auth conformance and concurrency verifier · Go', es: 'Verificador de conformidad y concurrencia de Auth · Go' },
    status: { en: 'K0–K3 closed · pinned supabase/auth releases, local only', es: 'K0–K3 cerradas · versiones fijadas de supabase/auth, solo en local' },
    statusTone: 'complete',
    thesis: {
      en: 'Turns the MUST and MUST NOT clauses of OAuth, OpenID Connect, JWT and SAML into executable tests against Supabase’s Auth server, checks concurrent sessions against a model, and reproduces published advisories on the vulnerable and the fixed release.',
      es: 'Convierte las cláusulas MUST y MUST NOT de OAuth, OpenID Connect, JWT y SAML en pruebas ejecutables contra el servidor de Auth de Supabase, comprueba las sesiones concurrentes contra un modelo y reproduce advisories publicados en la versión vulnerable y en la corregida.',
    },
    why: {
      en: 'Security specifications are long, and an auth server implements a slice of them. sello makes the slice explicit: every clause is traced to a test, or marked not applicable with a written reason.',
      es: 'Las especificaciones de seguridad son largas y un servidor de auth implementa una parte. sello hace explícita esa parte: cada cláusula se traza a una prueba, o se marca como no aplicable con un motivo escrito.',
    },
    proof: [
      {
        en: '1,149 clauses extracted from ten normative texts; 508 applicable, each cited by at least one of 182 tests.',
        es: '1,149 cláusulas extraídas de diez textos normativos; 508 aplicables, cada una citada por al menos una de 182 pruebas.',
      },
      {
        en: 'Three published advisories reproduced: observed on the vulnerable release, absent on the fixed one.',
        es: 'Tres advisories publicados reproducidos: observados en la versión vulnerable, ausentes en la corregida.',
      },
      {
        en: 'Concurrent refresh-token races judged against a session model and against Postgres itself.',
        es: 'Carreras de refresh tokens concurrentes juzgadas contra un modelo de sesiones y contra el propio Postgres.',
      },
    ],
    stats: [
      { value: '1,149', label: { en: 'clauses from 10 normative texts', es: 'cláusulas de 10 textos normativos' } },
      { value: '508', label: { en: 'applicable, each traced to a test', es: 'aplicables, cada una trazada a una prueba' } },
      { value: '3', label: { en: 'published advisories, before and after the fix', es: 'advisories publicados, antes y después de la corrección' } },
    ],
    points: [
      {
        title: { en: 'Clause → test → result.', es: 'Cláusula → prueba → resultado.' },
        body: {
          en: 'The ten normative texts are pinned by SHA-256. `sello trace` fails if an applicable clause has no test, or a test cites no clause.',
          es: 'Los diez textos normativos están fijados por SHA-256. `sello trace` falla si una cláusula aplicable no tiene prueba o si una prueba no cita ninguna cláusula.',
        },
      },
      {
        title: { en: 'A model for sessions.', es: 'Un modelo para las sesiones.' },
        body: {
          en: 'Concurrent refreshes, logouts and password changes are checked against a written model and against what Postgres holds. A violation is reduced to a minimal history that `sello repro` replays with one command.',
          es: 'Refrescos concurrentes, cierres de sesión y cambios de contraseña se comprueban contra un modelo escrito y contra lo que guarda Postgres. Una violación se reduce a un historial mínimo que `sello repro` repite con un comando.',
        },
      },
      {
        title: { en: 'Not a certification.', es: 'No es una certificación.' },
        body: {
          en: 'Passing sello, or the OpenID Conformance Suite’s Basic OP plan run locally, is not an OpenID Foundation certification. Whether a clause applies is an engineering judgement, written down with its reason.',
          es: 'Pasar sello, o el plan Basic OP de la OpenID Conformance Suite corrido en local, no es una certificación de la OpenID Foundation. Si una cláusula aplica es un juicio de ingeniería, escrito con su motivo.',
        },
      },
    ],
    tags: ['go', 'verification', 'supabase'],
    links: [{ label: L.repo, href: `${GH}/sello` }],
    figures: [],
    note: {
      en: 'Independent project. Not affiliated with or endorsed by Supabase or the OpenID Foundation.',
      es: 'Proyecto independiente. Sin afiliación ni respaldo de Supabase ni de la OpenID Foundation.',
    },
  },

  /* ================================================================ *
   * paridad
   * ================================================================ */
  {
    slug: 'paridad',
    name: 'paridad',
    category: 'devtools',
    weight: 'standard',
    depth: 'deep',
    year: '2026',
    kind: { en: 'SDK toolchain from an OpenAPI spec · TypeScript · Python · Go', es: 'Cadena de SDKs desde una spec OpenAPI · TypeScript · Python · Go' },
    status: { en: 'v0.1.0 · K0–K3 closed · never calls the real API', es: 'v0.1.0 · K0–K3 cerradas · nunca llama a la API real' },
    statusTone: 'complete',
    thesis: {
      en: 'Takes Resend’s public OpenAPI specification at a pinned commit, lowers it to one intermediate representation, and generates three SDKs, a CLI, an MCP server, an agent skill and the docs — then checks that all five surfaces send the same requests.',
      es: 'Toma la especificación OpenAPI pública de Resend fijada a un commit, la baja a una sola representación intermedia y genera tres SDKs, un CLI, un servidor MCP, una skill para agentes y la documentación — y luego comprueba que las cinco superficies envíen las mismas peticiones.',
    },
    why: {
      en: 'Generated SDKs drift: one retries and another does not, one leaks the key into an error. paridad measures sameness with external tools — the official SDKs, prism, oasdiff, api-extractor — instead of asserting it.',
      es: 'Los SDKs generados se desvían: uno reintenta y otro no, uno filtra la clave en un error. paridad mide la igualdad con herramientas externas — los SDKs oficiales, prism, oasdiff, api-extractor — en lugar de afirmarla.',
    },
    proof: [
      {
        en: '144 operations sending identical requests across TypeScript, Python, Go, the CLI and MCP.',
        es: '144 operaciones que envían peticiones idénticas en TypeScript, Python, Go, el CLI y MCP.',
      },
      {
        en: '0 unjustified differences from the official SDKs; 204 justified ones listed.',
        es: '0 diferencias sin justificar con los SDKs oficiales; 204 justificadas, listadas.',
      },
      {
        en: 'Its contract-change check agrees with oasdiff on 117 of 117 pairs.',
        es: 'Su revisión de cambios de contrato coincide con oasdiff en 117 de 117 pares.',
      },
    ],
    stats: [
      { value: '144', label: { en: 'operations × 5 surfaces, 0 different', es: 'operaciones × 5 superficies, 0 distintas' } },
      { value: '0', label: { en: 'appearances of the API key in 10,809 outputs', es: 'apariciones de la clave en 10,809 salidas' } },
      { value: '117', label: { en: 'spec pairs, 0 disagreements with oasdiff', es: 'pares de spec, 0 desacuerdos con oasdiff' } },
    ],
    cover: 'paridad-docs',
    points: [
      {
        title: { en: 'One IR, five surfaces.', es: 'Una IR, cinco superficies.' },
        body: {
          en: 'SDKs, CLI, MCP server, skill and docs are all generated from the same intermediate representation. `make generate` is deterministic: run again on 2026-12-03, it changed no file.',
          es: 'SDKs, CLI, servidor MCP, skill y docs se generan todos desde la misma representación intermedia. `make generate` es determinista: corrido de nuevo el 2026-12-03, no cambió ningún archivo.',
        },
      },
      {
        title: { en: 'Behaviour, not only shape.', es: 'Comportamiento, no solo forma.' },
        body: {
          en: 'Authentication, errors, retries on 429 by `retry-after`, idempotency keys, pagination and partial failures behave the same in all five, checked through a fault proxy.',
          es: 'Autenticación, errores, reintentos ante 429 según `retry-after`, claves de idempotencia, paginación y fallos parciales se comportan igual en las cinco, comprobado con un proxy de fallos.',
        },
      },
      {
        title: { en: 'A release service that survives a kill.', es: 'Un servicio de releases que sobrevive a una muerte.' },
        body: {
          en: 'Releases go to local npm, PyPI and Go registries through a persistent queue; killed with SIGKILL at each of 8 cut points, it converges to the same state.',
          es: 'Los releases van a registros locales de npm, PyPI y Go por una cola persistente; matado con SIGKILL en cada uno de 8 puntos de corte, converge al mismo estado.',
        },
      },
    ],
    tags: ['typescript', 'python', 'go', 'verification'],
    links: [{ label: L.repo, href: `${GH}/paridad` }],
    figures: [
      {
        media: 'paridad-docs',
        zoom: 'md',
        alt: {
          en: 'The generated documentation page for the emails resource: a list of 14 operations, and emails/cancel with its TypeScript and Python examples.',
          es: 'La página de documentación generada del recurso emails: una lista de 14 operaciones, y emails/cancel con sus ejemplos en TypeScript y Python.',
        },
        caption: {
          en: 'docs/emails.html as generated. Each of its 576 examples is checked to produce the request of its operation.',
          es: 'docs/emails.html tal como se genera. Cada uno de sus 576 ejemplos se comprueba que produzca la petición de su operación.',
        },
      },
    ],
    note: { en: 'Independent project. Not affiliated with or endorsed by Resend.', es: 'Proyecto independiente. Sin afiliación ni respaldo de Resend.' },
  },

  /* ================================================================ *
   * Andén
   * ================================================================ */
  {
    slug: 'anden',
    name: 'Andén',
    category: 'systems',
    weight: 'standard',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Scale-to-zero container platform · Go', es: 'Plataforma de contenedores scale-to-zero · Go' },
    status: { en: 'K0–K6 closed · 3 simulated nodes on one machine, no root', es: 'K0–K6 cerradas · 3 nodos simulados en una máquina, sin root' },
    statusTone: 'complete',
    thesis: {
      en: 'Runs process containers with its own OCI runtime, puts any idle TCP service to sleep and wakes it transparently by holding the first connection — built around the cold-start budget.',
      es: 'Corre contenedores de proceso con su propio runtime OCI, duerme cualquier servicio TCP sin tráfico y lo despierta de forma transparente reteniendo la primera conexión — construido alrededor del presupuesto de arranque en frío.',
    },
    why: {
      en: 'Scale-to-zero only helps if waking is fast and nothing is lost meanwhile. Andén measures the wake from an external client to the first byte, splits it into seven phases, and compares its two wake routes with runc, crun and CRIU.',
      es: 'El scale-to-zero solo ayuda si despertar es rápido y no se pierde nada mientras. Andén mide el despertar desde un cliente externo hasta el primer byte, lo parte en siete fases y compara sus dos rutas de despertar con runc, crun y CRIU.',
    },
    proof: [
      { en: 'Warm wake by relaunch: p50 53.4 ms, p99 250.8 ms over 300 wakes.', es: 'Despertar tibio por relanzamiento: p50 53.4 ms, p99 250.8 ms en 300 despertares.' },
      {
        en: '1,600 concurrent requests to a sleeping service: none lost, none duplicated.',
        es: '1,600 peticiones concurrentes a un servicio dormido: ninguna perdida, ninguna duplicada.',
      },
      { en: 'A node killed: its services back on another node 4.70 s later.', es: 'Un nodo matado: sus servicios de vuelta en otro nodo 4.70 s después.' },
    ],
    stats: [
      { value: '53.4 ms', label: { en: 'p50 warm wake to first byte', es: 'p50 del despertar tibio al primer byte' } },
      { value: '0', label: { en: 'requests lost of 1,600 to a sleeping service', es: 'peticiones perdidas de 1,600 a un servicio dormido' } },
      { value: '112.4 KiB', label: { en: 'per sleeping service, with 1,000 asleep', es: 'por servicio dormido, con 1,000 dormidos' } },
    ],
    points: [
      {
        title: { en: 'Seven phases that add up.', es: 'Siete fases que suman.' },
        body: {
          en: 'Every wake is logged as detection, placement, rootfs, network, start, readiness and first byte, and their sum has to match what the client measured. On 2026-12-03, 200 of 200 did.',
          es: 'Cada despertar se registra como detección, colocación, rootfs, red, arranque, disponibilidad y primer byte, y su suma tiene que coincidir con lo que midió el cliente. El 2026-12-03, 200 de 200 coincidieron.',
        },
      },
      {
        title: { en: 'Compared with honest labels.', es: 'Comparado con etiquetas honestas.' },
        body: {
          en: 'Relaunch against runc and crun is comparable; restore against plain `criu restore` is equivalent in mechanism — and CRIU alone is faster, 16.6 ms at p50 against 35.3 ms.',
          es: 'Relanzar contra runc y crun es comparable; restaurar contra `criu restore` directo es equivalente en el mecanismo — y CRIU solo es más rápido, 16.6 ms en p50 contra 35.3 ms.',
        },
      },
      {
        title: { en: 'Placement checked by brute force.', es: 'Colocación comprobada por fuerza bruta.' },
        body: {
          en: 'On 50 seeded instances the scheduler violated no capacity or anti-affinity rule, and placed 289 services where exhaustive search placed 362: the gap is real and published.',
          es: 'En 50 instancias sembradas el scheduler no violó ninguna regla de capacidad ni de anti-afinidad, y colocó 289 servicios donde la búsqueda exhaustiva colocó 362: la brecha es real y se publica.',
        },
      },
    ],
    tags: ['go', 'linux'],
    links: [{ label: L.repo, href: `${GH}/anden` }],
    figures: [],
  },

  /* ================================================================ *
   * calco
   * ================================================================ */
  {
    slug: 'calco',
    name: 'calco',
    category: 'systems',
    weight: 'standard',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Dynamic binary translator with a JIT · Rust', es: 'Traductor binario dinámico con JIT · Rust' },
    status: { en: 'K0–K3 closed · x86-64 Linux user mode', es: 'K0–K3 cerradas · modo usuario de Linux x86-64' },
    statusTone: 'complete',
    thesis: {
      en: 'Runs real x86-64 Linux programs through a JIT of its own, in the line of qemu-user — and never executes a page of the guest directly.',
      es: 'Corre programas x86-64 de Linux reales con un JIT propio, en la línea de qemu-user — y nunca ejecuta directamente una página del invitado.',
    },
    why: {
      en: 'A translator is right only if what comes out is the same. calco is checked against the CPU itself on random instruction sequences, against native execution byte for byte on real programs, and against qemu-x86_64 on time.',
      es: 'Un traductor solo está bien si lo que sale es lo mismo. calco se comprueba contra el propio CPU en secuencias aleatorias de instrucciones, contra la ejecución nativa byte a byte en programas reales y contra qemu-x86_64 en tiempo.',
    },
    proof: [
      {
        en: '100,000 random instruction sequences compared against the CPU: 0 discrepancies.',
        es: '100,000 secuencias aleatorias de instrucciones comparadas contra el CPU: 0 discrepancias.',
      },
      {
        en: 'TCC compiles itself under calco into a binary with the same SHA-256 as natively.',
        es: 'TCC se compila a sí mismo bajo calco en un binario con el mismo SHA-256 que en nativo.',
      },
      { en: 'Geometric mean of 0.3241 of qemu-x86_64’s time on five workloads.', es: 'Media geométrica de 0.3241 del tiempo de qemu-x86_64 en cinco cargas.' },
    ],
    stats: [
      { value: '0.3241', label: { en: 'of qemu-x86_64’s time, geometric mean', es: 'del tiempo de qemu-x86_64, media geométrica' } },
      { value: '470/470', label: { en: 'mnemonics of its scope covered', es: 'mnemónicos de su alcance cubiertos' } },
      { value: '903/903', label: { en: 'busybox suite PASS, as natively', es: 'PASS de la suite de busybox, igual que en nativo' } },
    ],
    points: [
      {
        title: { en: 'Same ISA, no IR.', es: 'Misma ISA, sin IR.' },
        body: {
          en: 'Guest and host are both x86-64, so calco decodes each guest instruction and re-encodes it into its own code cache, with guest registers living in the host’s. Blocks are chained by patching a jump.',
          es: 'Invitado y anfitrión son x86-64, así que calco decodifica cada instrucción del invitado y la vuelve a codificar en su propia caché de código, con los registros del invitado viviendo en los del anfitrión. Los bloques se encadenan parchando un salto.',
        },
      },
      {
        title: { en: 'Signals, threads, execve.', es: 'Señales, hilos, execve.' },
        body: {
          en: 'Synchronous and asynchronous signals with exact state, threads sharing one code cache, self-modifying code invalidated by range, and `execve` that re-runs calco so the child is translated too.',
          es: 'Señales síncronas y asíncronas con estado exacto, hilos que comparten una caché de código, código automodificable invalidado por rango, y `execve` que vuelve a ejecutar calco para que el hijo también corra traducido.',
        },
      },
      {
        title: { en: 'One CPU as the oracle.', es: 'Un CPU como oráculo.' },
        body: {
          en: 'Instruction exactness is shown against one CPU, a Zen 3. CPUID advertises only x86-64-v2, so AVX and later extensions are refused with SIGILL.',
          es: 'La exactitud de instrucción se demuestra contra un CPU, un Zen 3. CPUID anuncia solo x86-64-v2, así que AVX y las extensiones posteriores se rechazan con SIGILL.',
        },
      },
    ],
    tags: ['rust', 'linux', 'verification'],
    links: [{ label: L.repo, href: `${GH}/calco` }],
    figures: [],
  },

  /* ================================================================ *
   * veta
   * ================================================================ */
  {
    slug: 'veta',
    name: 'veta',
    category: 'data',
    weight: 'standard',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Columnar analytical SQL engine · Rust', es: 'Motor SQL analítico columnar · Rust' },
    status: { en: 'K0–K4 closed · one node, one process per query', es: 'K0–K4 cerradas · un nodo, un proceso por consulta' },
    statusTone: 'complete',
    thesis: {
      en: 'Immutable parts sorted by primary key with a sparse index, its own codecs and compressor, background merges that survive kill -9, vectorised multi-threaded execution, a cost-based optimizer, and its own Parquet reader and writer.',
      es: 'Partes inmutables ordenadas por clave primaria con índice disperso, códecs y compresor propios, fusiones en segundo plano que sobreviven a kill -9, ejecución vectorizada y multihilo, un optimizador por costo y lectura y escritura propias de Parquet.',
    },
    why: {
      en: 'An analytical engine is judged by its answers and its time. veta is compared with ClickHouse 26.8.34.13 and DuckDB 2.0.0 on the same machine, over ClickBench (43 queries, 10 M rows) and TPC-H (22 queries, SF1 and SF10).',
      es: 'Un motor analítico se juzga por sus respuestas y su tiempo. veta se compara con ClickHouse 26.8.34.13 y DuckDB 2.0.0 en la misma máquina, sobre ClickBench (43 consultas, 10 M filas) y TPC-H (22 consultas, SF1 y SF10).',
    },
    proof: [
      { en: 'All 43 ClickBench queries return the same results as DuckDB and as ClickHouse.', es: 'Las 43 consultas de ClickBench dan los mismos resultados que DuckDB y que ClickHouse.' },
      {
        en: 'TPC-H: 22 of 22 equal to the official answers at SF1, and to DuckDB at SF10.',
        es: 'TPC-H: 22 de 22 iguales a las respuestas oficiales en SF1, y a DuckDB en SF10.',
      },
      {
        en: 'Every query within 15 times each reference’s time and a geometric mean within 4 — verdicts recorded, the ratios themselves not.',
        es: 'Cada consulta dentro de 15 veces el tiempo de cada referencia y una media geométrica dentro de 4 — se registraron los veredictos, no los cocientes.',
      },
    ],
    stats: [
      { value: '43/43', label: { en: 'ClickBench equal to DuckDB and ClickHouse', es: 'ClickBench igual a DuckDB y ClickHouse' } },
      { value: '1,065', label: { en: 'queries with the optimizer on and off, 0 different', es: 'consultas con el optimizador encendido y apagado, 0 distintas' } },
      { value: '6.509', label: { en: 'compression ratio of its own vlz · lz4: 5.008', es: 'razón de compresión de su vlz · lz4: 5.008' } },
    ],
    points: [
      {
        title: { en: 'Parts, a sparse index, and pruning.', es: 'Partes, un índice disperso y poda.' },
        body: {
          en: 'Data lands as immutable parts sorted by key. A sparse index lets a query skip granules: in the demo of 2026-12-03, a range filter over 1,000,000 rows scanned 24,576.',
          es: 'Los datos llegan como partes inmutables ordenadas por clave. Un índice disperso deja que una consulta se salte gránulos: en la demo del 2026-12-03, un filtro por rango sobre 1,000,000 filas leyó 24,576.',
        },
      },
      {
        title: { en: 'Merges that survive a kill.', es: 'Fusiones que sobreviven a una muerte.' },
        body: {
          en: 'At least 100 kill -9 during merges and 100 during loads: after `recover`, every result is correct, no half batch is visible, and no temporary part is left behind.',
          es: 'Al menos 100 kill -9 durante fusiones y 100 durante cargas: tras `recover`, cada resultado es correcto, no se ve ningún lote a medias y no queda ninguna parte temporal.',
        },
      },
      {
        title: { en: 'Oracles for the optimizer.', es: 'Oráculos para el optimizador.' },
        body: {
          en: 'Ternary logic partitioning over 1,000 generated queries, and the same 1,065 queries with the optimizer on and off: 0 discrepancies. Join reordering by cost is 1.961 times faster than syntactic order on TPC-H SF1.',
          es: 'Particionado lógico ternario sobre 1,000 consultas generadas, y las mismas 1,065 consultas con el optimizador encendido y apagado: 0 discrepancias. Reordenar joins por costo es 1.961 veces más rápido que el orden sintáctico en TPC-H SF1.',
        },
      },
    ],
    tags: ['rust', 'verification'],
    links: [{ label: L.repo, href: `${GH}/veta` }],
    figures: [],
  },

  /* ================================================================ *
   * oteadero
   * ================================================================ */
  {
    slug: 'oteadero',
    name: 'oteadero',
    category: 'data',
    weight: 'standard',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Real-time telemetry engine · Go', es: 'Motor de telemetría en tiempo real · Go' },
    status: { en: 'K0–K3 closed · one machine', es: 'K0–K3 cerradas · una máquina' },
    statusTone: 'complete',
    thesis: {
      en: 'Ingests multi-tenant metrics and logs with backpressure and fair share, persists them before acknowledging, aggregates by event-time windows, estimates percentiles and cardinality with published bounds, and notifies each incident once in effect.',
      es: 'Ingiere métricas y logs de varios inquilinos con contrapresión y reparto justo, los persiste antes de confirmarlos, agrega por ventanas de tiempo de evento, estima percentiles y cardinalidad con cotas publicadas y notifica cada incidente una sola vez en efecto.',
    },
    why: {
      en: 'Correctness is measured, not asserted: an independent oracle recomputes every result from the raw log, a declared subset of rules is compared with vmalert and Prometheus, and the engine also runs inside a deterministic simulation with injected faults.',
      es: 'La corrección se mide, no se afirma: un oráculo independiente recalcula cada resultado desde el log crudo, un subconjunto declarado de reglas se compara con vmalert y Prometheus, y el motor corre también dentro de una simulación determinista con fallas inyectadas.',
    },
    proof: [
      {
        en: '271,733 windows recomputed by the oracle: 0 differences, and 0 again after kill -9 and a truncated log.',
        es: '271,733 ventanas recalculadas por el oráculo: 0 diferencias, y 0 otra vez tras kill -9 y un log truncado.',
      },
      {
        en: 'Quantiles within 1% relative error of the exact value; the worst of 25,704 was 0.0099.',
        es: 'Cuantiles dentro del 1 % de error relativo del valor exacto; el peor de 25,704 fue 0.0099.',
      },
      {
        en: 'Under seeded kills of its replicated evaluators: 0 incidents lost, 0 effective duplicates.',
        es: 'Con muertes sembradas de sus evaluadores replicados: 0 incidentes perdidos, 0 duplicados efectivos.',
      },
    ],
    stats: [
      { value: '0', label: { en: 'differences from the oracle in 271,733 windows', es: 'diferencias con el oráculo en 271,733 ventanas' } },
      { value: '200', label: { en: 'seeded simulations with faults, 0 failed', es: 'simulaciones sembradas con fallas, 0 fallidas' } },
      { value: '8/8', label: { en: 'mutants detected', es: 'mutantes detectados' } },
    ],
    points: [
      {
        title: { en: 'An oracle that never reads the engine.', es: 'Un oráculo que nunca lee al motor.' },
        body: {
          en: 'The oracle is a separate program, and a check fails the build if it imports, reads or invokes the engine. It recomputes windows, late events and transitions from the raw log only.',
          es: 'El oráculo es un programa aparte, y una comprobación falla el build si importa, lee o invoca al motor. Recalcula ventanas, eventos tardíos y transiciones solo desde el log crudo.',
        },
      },
      {
        title: { en: 'Notify once, with failover.', es: 'Notificar una vez, con failover.' },
        body: {
          en: 'Alert rules run on replicated evaluators with leases and epochs. With seeded kills, the receiver saw no lost incident and no effective duplicate, and no two evaluators were accepted in the same epoch.',
          es: 'Las reglas de alerta corren en evaluadores replicados con arrendamientos y épocas. Con muertes sembradas, el receptor no vio incidentes perdidos ni duplicados efectivos, y nunca se aceptaron dos evaluadores en la misma época.',
        },
      },
      {
        title: { en: 'Comparable, not equivalent.', es: 'Comparable, no equivalente.' },
        body: {
          en: 'It sustains at least 1,000,000 events per second with fsync on 8 logical CPUs, and VictoriaMetrics ran on the same load and cores — a comparison the project labels comparable, never equivalent.',
          es: 'Sostiene al menos 1,000,000 eventos por segundo con fsync en 8 CPUs lógicas, y VictoriaMetrics corrió con la misma carga y núcleos — una comparación que el proyecto etiqueta como comparable, nunca equivalente.',
        },
      },
    ],
    tags: ['go', 'verification'],
    links: [{ label: L.repo, href: `${GH}/oteadero` }],
    figures: [],
  },

  /* ================================================================ *
   * malla-wg
   * ================================================================ */
  {
    slug: 'malla-wg',
    name: 'malla-wg',
    category: 'data',
    weight: 'standard',
    depth: 'deep',
    year: '2026',
    kind: { en: 'Mesh VPN from scratch · Go', es: 'VPN en malla desde cero · Go' },
    status: { en: 'K0–K3 closed · own cryptography, unaudited', es: 'K0–K3 cerradas · criptografía propia, sin auditar' },
    statusTone: 'complete',
    thesis: {
      en: 'A Tailscale-like mesh written from scratch: userspace WireGuard with its own cryptography, NAT traversal with path selection, relay-to-direct migration without a cut, an HTTPS relay, and a coordination server with access policies.',
      es: 'Una malla tipo Tailscale escrita desde cero: WireGuard en espacio de usuario con criptografía propia, traversal de NAT con elección de camino, migración de relay a directo sin corte, un relay HTTPS y un servidor de coordinación con políticas de acceso.',
    },
    why: {
      en: 'Its correctness is shown from outside: byte-level interoperability with the Linux kernel’s WireGuard and with wireguard-go, both ways, and a NAT matrix that must match RFC 4787’s theory — in a deterministic simulator and in real Linux NATs built in network namespaces.',
      es: 'Su corrección se demuestra desde fuera: interoperabilidad byte a byte con el WireGuard del kernel de Linux y con wireguard-go, en ambos sentidos, y una matriz de NAT que tiene que coincidir con la teoría de RFC 4787 — en un simulador determinista y en NATs reales de Linux armados en espacios de red.',
    },
    proof: [
      {
        en: 'Handshakes and pings with the kernel’s WireGuard and with wireguard-go, as initiator and as responder.',
        es: 'Handshakes y pings con el WireGuard del kernel y con wireguard-go, como iniciador y como respondedor.',
      },
      {
        en: '185 NAT cells predicted from RFC 4787; where an oracle disagreed, the cell is recorded as a finding, not patched over.',
        es: '185 celdas de NAT predichas desde RFC 4787; donde un oráculo no coincidió, la celda se registra como hallazgo, no se tapa.',
      },
      {
        en: '16 MiB that started on the relay moved to a direct path mid-transfer: same SHA-256, no new handshake.',
        es: '16 MiB que empezaron por el relay pasaron a camino directo a media transferencia: mismo SHA-256, sin handshake nuevo.',
      },
    ],
    stats: [
      { value: '185', label: { en: 'NAT cells in the theoretical matrix', es: 'celdas de NAT en la matriz teórica' } },
      { value: '2,000', label: { en: 'pings answered by the kernel across a rekey', es: 'pings respondidos por el kernel a través de un rekey' } },
      { value: '16 MiB', label: { en: 'moved relay → direct without a cut', es: 'pasados de relay a directo sin corte' } },
    ],
    points: [
      {
        title: { en: 'Own cryptography, checked against vectors.', es: 'Criptografía propia, comprobada con vectores.' },
        body: {
          en: 'X25519, ChaCha20-Poly1305, XChaCha20-Poly1305, BLAKE2s and HKDF are written here and pass the RFC and Wycheproof vectors. That is not an audit, and it does not show resistance to side channels.',
          es: 'X25519, ChaCha20-Poly1305, XChaCha20-Poly1305, BLAKE2s y HKDF están escritas aquí y pasan los vectores RFC y Wycheproof. Eso no es una auditoría, y no demuestra resistencia a canales laterales.',
        },
      },
      {
        title: { en: 'Findings, not fixes.', es: 'Hallazgos, no arreglos.' },
        body: {
          en: 'When the simulator or the real NATs disagreed with the theory, nothing was changed to make them agree: each cell went into matrix/findings.json with its explanation.',
          es: 'Cuando el simulador o los NATs reales no coincidieron con la teoría, nada se cambió para hacerlos coincidir: cada celda fue a matrix/findings.json con su explicación.',
        },
      },
      {
        title: { en: 'A mutant per property.', es: 'Un mutante por propiedad.' },
        body: {
          en: 'Builds without anti-replay, without rekey timers or without hole punching each make their property fail and name it — checked again on 2026-12-03.',
          es: 'Builds sin anti-replay, sin temporizadores de rekey o sin hole punching hacen fallar cada uno su propiedad y la nombran — comprobado de nuevo el 2026-12-03.',
        },
      },
    ],
    tags: ['go', 'linux', 'verification'],
    links: [{ label: L.repo, href: `${GH}/malla-wg` }],
    figures: [],
  },
];

/* -------------------------------------------------------------------- *
 * The selection — the only projects presented at the root of the site.
 *
 * `/` is the surface almost every visitor sees, so it presents five
 * projects in full rather than twenty-four in part. Everything else lives in
 * the index, the evidence ledger and its own project page.
 *
 * Each selected project is shown next to what judged it: the real thing
 * it was checked against. Numbers here are the ones already quoted in the
 * project’s own entry above.
 * -------------------------------------------------------------------- */
export const SELECTED = ['vidrio', 'commitproof', 'bitacora', 'mta-proof', 'ferrol'] as const;
export type SelectedSlug = (typeof SELECTED)[number];

export type Selection = {
  slug: SelectedSlug;
  /** What it is, in two or three words. */
  short: T;
  /** What it was checked against — completes “Checked against …”. */
  against: T;
  /** One line of evidence behind that, for the opening index. */
  verdict: T;
};

export const SELECTION: Selection[] = [
  {
    slug: 'vidrio',
    short: { en: 'Browser engine', es: 'Motor de navegador' },
    against: { en: 'web-platform-tests and test262', es: 'web-platform-tests y test262' },
    verdict: {
      en: 'R(total) 0.9883 against Servo’s 0.9869 — one run, ahead by 1,794 units. vjs passes 91,984 of 92,012 test262 scenarios.',
      es: 'R(total) 0.9883 contra 0.9869 de Servo — una sola corrida, arriba por 1,794 unidades. vjs pasa 91,984 de 92,012 escenarios de test262.',
    },
  },
  {
    slug: 'commitproof',
    short: { en: 'Durability verifier', es: 'Verificador de durabilidad' },
    against: { en: 'Multigres under faults', es: 'Multigres bajo fallas' },
    verdict: {
      en: '130 valid runs on one pinned commit, 19 failed. No acknowledged write lost; 14 sealed, replayable findings.',
      es: '130 corridas válidas sobre un commit fijado, 19 fallaron. Ninguna escritura reconocida perdida; 14 hallazgos sellados y repetibles.',
    },
  },
  {
    slug: 'bitacora',
    short: { en: 'Block storage', es: 'Almacenamiento de bloques' },
    against: { en: 'Railway’s published 3,000 IOPS', es: 'los 3,000 IOPS publicados de Railway' },
    verdict: {
      en: '28,500 read and 11,348 write IOPS on one desktop — a different contract and machine. Three replicas converge after a kill.',
      es: '28,500 IOPS de lectura y 11,348 de escritura en un escritorio — otro contrato y otra máquina. Tres réplicas convergen tras una muerte.',
    },
  },
  {
    slug: 'mta-proof',
    short: { en: 'Email delivery bench', es: 'Banco de entrega de correo' },
    against: { en: '30 kill -9 and Haraka', es: '30 kill -9 y Haraka' },
    verdict: {
      en: '10,000 messages, 30 kills of the engine, 0 lost. Six planted mutants, six properties failing as they should.',
      es: '10,000 mensajes, 30 muertes del motor, 0 perdidos. Seis mutantes sembrados, seis propiedades que fallan como deben.',
    },
  },
  {
    slug: 'ferrol',
    short: { en: 'Hardware store', es: 'Ferretería' },
    against: { en: '12,027 real products', es: '12,027 productos reales' },
    verdict: {
      en: 'A hardware store’s own catalogue, supplier files and tax rules — not a demo dataset.',
      es: 'El catálogo, los archivos de proveedores y las reglas fiscales de una ferretería — no datos de demostración.',
    },
  },
];

/** The rest of the work, in the order the index and the ledger continue with. */
export const REST = [
  'thalyx',
  'chispa',
  'sello',
  'paridad',
  'anden',
  'calco',
  'veta',
  'oteadero',
  'malla-wg',
  'thalyx-kernel',
  'indice-cero',
  'orux',
  'supadiff',
  'supakernel',
  'acredita-bach',
  'studymation',
  'ennard',
  'one',
  'cesarmanzocode-rice',
] as const;

export function selection(slug: string): Selection | undefined {
  return SELECTION.find((s) => s.slug === slug);
}

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function projectsIn(category: CategoryId): Project[] {
  return PROJECTS.filter((p) => p.category === category);
}

export function bySlugs(slugs: readonly string[]): Project[] {
  return slugs.map((slug) => {
    const p = getProject(slug);
    if (!p) throw new Error(`Project not found: ${slug}`);
    return p;
  });
}

/** Site order: the selection (01–05), then the rest of the work. */
export function ordered(): Project[] {
  return bySlugs([...SELECTED, ...REST]);
}
