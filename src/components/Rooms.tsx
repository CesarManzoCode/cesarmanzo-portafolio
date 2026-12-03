/* ==================================================================== *
 * Rooms — each project presented in its own material.
 *
 * A room paints itself with the palette of the project’s own captures
 * and leads with what the project actually produced: a terminal frame,
 * a storefront, a compiler’s verdict, a benchmark, a matrix of release
 * gates. The same compositions are used on Home (as a room) and at the
 * top of the project page (at full size).
 * ==================================================================== */
import { useState, type ReactNode } from 'react';
import { CATEGORIES, SELECTED, selection, type FigureRef, type MediaKey, type Project, type T } from '../data/projects';
import { getTech } from '../data/technical';
import { useI18n } from '../i18n/context';
import { Link, paths } from '../router';
import { Annotated, Figure, Framed, Reveal, Rich, Shot, Stat, Status, type Pin } from './primitives';
import {
  AreaDots,
  CapabilityBand,
  CapabilityMatrix,
  CourseBlocks,
  FerrolReduction,
  FerrolRubric,
  GateGrid,
  PhaseLadder,
  RatioPlot,
  ScalingChart,
  ToolPolicy,
  VerifyRun,
} from './viz';
import {
  AdvisoryPairs,
  BackoffTimeline,
  CalcoBench,
  CampaignCells,
  ChartPanel,
  ClauseFunnel,
  ColdStart,
  Density,
  FindingsBoard,
  Flow,
  IopsChart,
  K7Ratios,
  KillCampaign,
  MutantMatrix,
  NatTriangle,
  OracleBoard,
  PlanTree,
  SurfaceGrid,
  TerminalFor,
  Test262Chart,
  VetaChecks,
  VidrioMap,
  WakePhases,
  WakeRoutes,
  WptChart,
  WriteAmplification,
  type FlowNode,
} from './charts';

export const tone = (slug: string) =>
  [
    'thalyx',
    'orux',
    'studymation',
    'ennard',
    'cesarmanzocode-rice',
    'indice-cero',
    'bitacora',
    'mta-proof',
    'chispa',
    'anden',
    'oteadero',
    'malla-wg',
  ].includes(slug)
    ? 'dark'
    : 'light';

function fig(p: Project, key: MediaKey): FigureRef {
  const f = p.figures.find((x) => x.media === key);
  if (!f) throw new Error(`${p.slug}: missing figure ${key}`);
  return f;
}

/* -------------------------------------------------------------------- *
 * The head of a room: kept short, so the evidence starts within the
 * first screen. The name, what it was checked against, and the one
 * sentence that says what it is.
 * -------------------------------------------------------------------- */
export function RoomHead({ p, n, level = 'home' }: { p: Project; n?: string; level?: 'home' | 'page' }) {
  const { t, c } = useI18n();
  const cat = CATEGORIES.find((k) => k.id === p.category)!;
  const sel = selection(p.slug);
  const H = level === 'page' ? 'h1' : 'h2';
  // Sized by length, so a name never breaks inside a word on a wide screen.
  const len = p.name.length;
  const size =
    level === 'page'
      ? len <= 8
        ? 'text-[clamp(3.8rem,12vw,11rem)]'
        : len <= 11
          ? 'text-[clamp(3rem,8.4vw,7.6rem)]'
          : 'text-[clamp(2.2rem,6.2vw,6rem)]'
      : len <= 8
        ? 'text-[clamp(3.4rem,8.6vw,8rem)]'
        : len <= 11
          ? 'text-[clamp(2.8rem,6.6vw,6.2rem)]'
          : 'text-[clamp(2.2rem,5.2vw,5rem)]';
  return (
    <header className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[0.8rem] fg-2">
          {n && (
            <span className="num text-[1.3rem] accent">
              {n}
              {sel && <span className="fg-3">/{String(SELECTED.length).padStart(2, '0')}</span>}
            </span>
          )}
          <span>{t(cat.name)}</span>
          <span className="fg-3">{p.year}</span>
        </p>
        <H id={`${p.slug}-name`} className={`name mt-4 break-words ${size}`}>
          {level === 'home' ? (
            <Link to={paths.project(p.slug)} className="transition-colors duration-300 hover:text-[var(--accent)]">
              {p.name}
            </Link>
          ) : (
            p.name
          )}
        </H>
        <p className="mono mt-4 fg-2">{t(p.kind)}</p>
      </div>
      <div className="flex flex-col justify-end gap-6 lg:col-span-5">
        {sel && (
          <p>
            <span className="block text-[0.8rem] fg-3">{c.room.against}</span>
            <span className="against mt-1 block accent">{t(sel.against)}</span>
          </p>
        )}
        <p className="thesis">{t(p.thesis)}</p>
        <Status tone={p.statusTone} className="fg-3">
          {t(p.status)}
        </Status>
      </div>
    </header>
  );
}

/** The two ways in, after the evidence. */
export function RoomFoot({ p }: { p: Project }) {
  const { c, t } = useI18n();
  const sel = selection(p.slug);
  return (
    <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-[var(--line)] pt-7 md:mt-24">
      {sel && <p className="max-w-[60ch] text-[0.95rem] leading-relaxed fg-2">{t(sel.verdict)}</p>}
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link to={`${paths.project(p.slug)}#record`} className="link mono text-[0.76rem]">
          {c.room.record} <span className="arrow" aria-hidden="true">→</span>
        </Link>
        <Link to={paths.project(p.slug)} className="btn btn-solid">
          {c.room.open} <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

function Point({ p, i, big = false }: { p: Project; i: number; big?: boolean }) {
  const { t } = useI18n();
  const pt = p.points[i]!;
  return (
    <div>
      <p className={`display ${big ? 'text-[clamp(2.2rem,4vw,3.6rem)]' : 'text-[clamp(1.8rem,3vw,2.6rem)]'}`}>{t(pt.title)}</p>
      <p className="body mt-5 max-w-[46ch]">
        <Rich text={t(pt.body)} />
      </p>
    </div>
  );
}

/** Numbered claims in a row, each with its reason — the story told as rules. */
function Rules({ p, idx, className = '' }: { p: Project; idx: number[]; className?: string }) {
  const { t } = useI18n();
  return (
    <ol className={`rules ${className}`}>
      {idx.map((i, k) => (
        <Reveal as="li" key={i} delay={k * 80}>
          <p className="text-[1.15rem] font-semibold leading-snug tracking-[-0.01em]">{t(p.points[i]!.title)}</p>
          <p className="body mt-3 text-[0.92rem]">
            <Rich text={t(p.points[i]!.body)} />
          </p>
        </Reveal>
      ))}
    </ol>
  );
}

function Stats({ p, cols = 3, size = 'lg' as const }: { p: Project; cols?: 2 | 3; size?: 'md' | 'lg' }) {
  const { t } = useI18n();
  return (
    <div className={`grid gap-x-6 gap-y-8 ${cols === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
      {p.stats.map((s) => (
        <Stat key={s.value + s.label.en} value={s.value} label={t(s.label)} size={size} />
      ))}
    </div>
  );
}

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`border border-[var(--line)] bg-[var(--panel)] p-4 sm:p-7 ${className}`}>{children}</div>;
}

/* -------------------------------------------------------------------- *
 * Pins on the captures. Each one points at something visibly in the
 * capture; the note says what it is, in the project’s own terms.
 * -------------------------------------------------------------------- */
const s2 = (en: string, es: string): T => ({ en, es });

const PINS: Partial<Record<MediaKey, Pin[]>> = {
  'thalyx-authorisation': [
    { x: 62, y: 16.7, note: s2('The frame is drawn by the core from the module’s signed manifest — the agent cannot compose it or reword it.', 'El núcleo dibuja el aviso a partir del manifiesto firmado del módulo — el agente no puede redactarlo ni reformularlo.') },
    { x: 62, y: 38.1, note: s2('The one permission requested, shown in full — never a subset.', 'El único permiso solicitado, completo — nunca una parte.') },
    { x: 24, y: 59.6, note: s2('Nothing installs without a yes from the person at the keyboard.', 'Nada se instala sin un sí de la persona frente al teclado.') },
    { x: 67, y: 76.8, note: s2('The module runs as its own user, and no other module’s.', 'El módulo corre con su propio usuario, y el de ningún otro módulo.') },
  ],
  'ferrol-category': [
    { x: 43, y: 3.3, note: s2('One search field, by measurement, key or name.', 'Un solo buscador, por medida, por clave o por nombre.') },
    { x: 39.8, y: 19.9, note: s2('A branch with 2,597 articles of the real list.', 'Una rama con 2,597 artículos de la lista real.') },
    { x: 60.4, y: 25.1, note: s2('Names arrive the way the supplier writes them: “TOR” means tornillo — screw.', 'Los nombres llegan como los escribe el proveedor: «TOR» es tornillo.') },
    { x: 51.8, y: 52.6, note: s2('Availability per article, and a filter for it: in stock, on order, out of stock.', 'Disponibilidad por artículo, con su filtro: disponible, sobre pedido, sin existencia.') },
    { x: 82.6, y: 25.6, note: s2('A reference price per row, tax included — the margin in this capture is a trial figure, not the store’s.', 'Precio de referencia por renglón, IVA incluido — el margen de esta captura es de ensayo, no el de la tienda.') },
  ],
  'commitproof-timeline': [
    { x: 30.4, y: 17.2, note: s2('Fault f0, F1c on n1: the leader is cut off from orchestrators, followers and etcd — not from gateways. The bar turns red once a predicate confirms it.', 'Falla f0, F1c sobre n1: el líder queda aislado de orquestadores, seguidores y etcd — no de los gateways. La barra se vuelve roja cuando un predicado la confirma.') },
    { x: 66.2, y: 21.1, note: s2('The observed leader moves from n1 to n2: a failover, read from the history, not from Multigres’ own report.', 'El líder observado pasa de n1 a n2: un failover, leído del historial, no del propio reporte de Multigres.') },
    { x: 37.2, y: 35.6, note: s2('Per-client lanes: red is a failed operation, amber an unknown outcome — never counted as success.', 'Carriles por cliente: rojo es una operación fallida, ámbar un resultado desconocido — nunca contado como éxito.') },
    { x: 31.5, y: 66.1, note: s2('Completions per gateway fall to zero during the fault…', 'Las operaciones completadas por gateway caen a cero durante la falla…') },
    { x: 73.5, y: 57.5, note: s2('…and come back after the heal. The checkers then judge every lane: this run’s verdict is FAIL.', '…y vuelven tras la recuperación. Después los comprobadores juzgan cada carril: el veredicto de esta corrida es FAIL.') },
  ],
  'indice-challenge': [
    { x: 79.5, y: 35.4, note: s2('The attempt divides by `3`, not `3.0` — the classic integer-division mistake.', 'El intento divide entre `3`, no entre `3.0` — el error clásico de la división entera.') },
    { x: 44.8, y: 64.6, note: s2('Compiled and run against 2 tests: 0 passed.', 'Compilado y corrido contra 2 pruebas: 0 aprobadas.') },
    { x: 69.6, y: 76.3, note: s2('Expected output next to the student’s.', 'La salida esperada junto a la del estudiante.') },
    { x: 87.6, y: 81.4, note: s2('The exact place they part: line 1, column 12.', 'El lugar exacto donde se separan: línea 1, columna 12.') },
    { x: 61.6, y: 88.9, note: s2('A hidden second case, so the fix cannot be fitted to the example.', 'Un segundo caso oculto, para que la solución no se ajuste al ejemplo.') },
  ],
};

function pinned(p: Project, key: MediaKey) {
  return { f: fig(p, key), pins: PINS[key]! };
}

/* -------------------------------------------------------------------- *
 * Flows — each one the pipeline its repository documents.
 * -------------------------------------------------------------------- */
const FLOWS: Record<string, { label: T; nodes: FlowNode[]; branches?: { from: string; items: T[]; label?: T } }> = {
  commitproof: {
    label: s2('How a CommitProof run becomes evidence', 'Cómo una corrida de CommitProof se vuelve evidencia'),
    nodes: [
      { id: 'build', label: s2('Multigres e3cbdbb', 'Multigres e3cbdbb'), sub: s2('built from source, run as a multi-container cluster', 'compilado desde la fuente, corrido como clúster de contenedores') },
      { id: 'nemesis', label: s2('Seeded faults', 'Fallas sembradas'), sub: s2('each confirmed by a predicate, or the run is INVALID', 'cada una confirmada por un predicado, o la corrida es INVALID') },
      { id: 'seal', label: s2('Sealed history', 'Historial sellado'), sub: s2('hash chain under a Merkle seal', 'cadena de hashes bajo un sello Merkle') },
      { id: 'cpcheck', label: s2('Checkers', 'Comprobadores'), sub: s2('validated first on synthetic histories and against elle-cli', 'validados antes con historiales sintéticos y contra elle-cli'), strong: true },
      { id: 'cpreport', label: s2('Bounds and findings', 'Cotas y hallazgos'), sub: s2('Wilson 95% · exposure · replayable packages', 'Wilson 95 % · exposición · paquetes repetibles') },
    ],
  },
  bitacora: {
    label: s2('The write path of a bitacora volume', 'El camino de escritura de un volumen de bitacora'),
    nodes: [
      { id: 'client', label: s2('A client', 'Un cliente'), sub: s2('Unix socket · ublk where root allows', 'socket Unix · ublk donde root lo permite') },
      { id: 'append', label: s2('Append to the open segment', 'Anexar al segmento abierto'), sub: s2('4 KiB block + its data CRC', 'bloque de 4 KiB + su CRC de datos') },
      { id: 'index', label: s2('Index: LBA → location', 'Índice: LBA → ubicación'), sub: s2('in memory, rebuilt from the log on open', 'en memoria, reconstruido desde el log al abrir') },
      { id: 'flush', label: s2('FLUSH / FUA', 'FLUSH / FUA'), sub: s2('durable from here, not before', 'durable desde aquí, no antes'), strong: true },
      { id: 'gc', label: s2('Garbage collection', 'Recolección de basura'), sub: s2('relocates live blocks, frees whole segments', 'reubica bloques vivos, libera segmentos enteros') },
    ],
    branches: {
      from: 'flush',
      label: s2('with replicas', 'con réplicas'),
      items: [s2('primary → followers, with its epoch', 'principal → seguidores, con su época'), s2('majority acknowledges; a stale epoch gets FENCED', 'la mayoría confirma; una época vieja recibe FENCED')],
    },
  },
  'mta-proof': {
    label: s2('A message through the reference engine', 'Un mensaje por el motor de referencia'),
    nodes: [
      { id: 'ingest', label: s2('HTTP ingest', 'Ingreso HTTP'), sub: s2('idempotency key; a conflicting resend gets 409', 'clave de idempotencia; un reenvío en conflicto recibe 409') },
      { id: 'queue', label: s2('Durable queue per destination', 'Cola durable por destino'), sub: s2('written before the 202', 'escrita antes del 202'), strong: true },
      { id: 'route', label: s2('Route', 'Ruta'), sub: s2('lab DNS MX · IP pool · limits per domain, provider, tenant and IP', 'MX del DNS de laboratorio · pool de IPs · límites por dominio, proveedor, tenant e IP') },
      { id: 'smtp', label: s2('SMTP to the simulator', 'SMTP al simulador'), sub: s2('provider profiles whose rules cite a source', 'perfiles de proveedor cuyas reglas citan una fuente') },
      { id: 'classify', label: s2('Classify the answer', 'Clasificar la respuesta'), sub: s2('deliver · defer with backoff · bounce · suppress', 'entregar · diferir con backoff · rebotar · suprimir') },
    ],
    branches: {
      from: 'smtp',
      label: s2('the verifier, meanwhile', 'el verificador, mientras'),
      items: [s2('kill -9 of the engine', 'kill -9 del motor'), s2('cut connections', 'cortar conexiones'), s2('change a profile while hot', 'cambiar un perfil en caliente')],
    },
  },
  ferrol: {
    label: s2('The commercial engine', 'El motor comercial'),
    nodes: [
      { id: 'whatsapp', label: s2('WhatsApp', 'WhatsApp'), sub: s2('Cloud API, sharing the number with the phone app', 'Cloud API, compartiendo el número con la app del teléfono') },
      { id: 'contact', label: s2('Contact', 'Contacto'), sub: s2('recognised by normalised phone', 'reconocido por teléfono normalizado') },
      { id: 'opportunity', label: s2('Opportunity', 'Oportunidad'), sub: s2('the only owner of stage and outcome', 'la única dueña de la etapa y el desenlace'), strong: true },
      { id: 'quote', label: s2('Request → quote', 'Solicitud → cotización'), sub: s2('the engine’s price, frozen in the quote', 'el precio del motor, congelado en la cotización') },
      { id: 'agent', label: s2('The AI agent proposes', 'El agente de IA propone'), sub: s2('a person confirms; a reply from the phone silences it', 'una persona confirma; una respuesta desde el teléfono lo calla') },
    ],
  },
  chispa: {
    label: s2('An invocation through chispa', 'Una invocación por chispa'),
    nodes: [
      { id: 'request', label: s2('/<project>/<function>', '/<proyecto>/<función>'), sub: s2('public port; admin deploys on another', 'puerto público; el admin despliega en otro') },
      { id: 'router', label: s2('Router → worker', 'Router → worker'), sub: s2('the latest deployed version, swapped hot', 'la última versión desplegada, cambiada en caliente') },
      { id: 'isolate', label: s2('V8 isolate', 'Isolate de V8'), sub: s2('heap · CPU · wall clock; warm pool and snapshot', 'heap · CPU · reloj de pared; pool tibio y snapshot'), strong: true },
      { id: 'microvm', label: s2('or a Firecracker microVM', 'o una microVM Firecracker'), sub: s2('restored from a snapshot; only vsock in and out', 'restaurada desde un snapshot; solo vsock de entrada y salida') },
      { id: 'otel', label: s2('One line, one span, one metric', 'Una línea, un span, una métrica'), sub: s2('→ error-rate and latency alerts', '→ alertas de tasa de error y de latencia') },
    ],
  },
  sello: {
    label: s2('From a normative text to a verdict', 'De un texto normativo a un veredicto'),
    nodes: [
      { id: 'norms', label: s2('Ten normative texts', 'Diez textos normativos'), sub: s2('pinned by SHA-256', 'fijados por SHA-256') },
      { id: 'clauses', label: s2('MUST / MUST NOT clauses', 'Cláusulas MUST / MUST NOT'), sub: s2('extracted by a mechanical, repeatable rule', 'extraídas con una regla mecánica y repetible') },
      { id: 'apply', label: s2('Applicable or not', 'Aplicable o no'), sub: s2('each decision with its written reason', 'cada decisión con su motivo escrito') },
      { id: 'tests', label: s2('Tests', 'Pruebas'), sub: s2('against supabase/auth v2.199.0 and Postgres', 'contra supabase/auth v2.199.0 y Postgres'), strong: true },
      { id: 'verdict', label: s2('PASA · FALLA · NO-APLICA', 'PASA · FALLA · NO-APLICA'), sub: s2('the printed verdict must match the raw evidence', 'el veredicto impreso tiene que coincidir con la evidencia cruda') },
    ],
  },
  paridad: {
    label: s2('From one spec to five surfaces', 'De una spec a cinco superficies'),
    nodes: [
      { id: 'spec', label: s2('resend.yaml', 'resend.yaml'), sub: s2('pinned to resend-openapi 8c6f120b', 'fijada a resend-openapi 8c6f120b') },
      { id: 'ir', label: s2('One intermediate representation', 'Una representación intermedia'), sub: s2('plus an overlay of chosen examples', 'más un overlay de ejemplos elegidos') },
      { id: 'generate', label: s2('make generate', 'make generate'), sub: s2('deterministic: the same files every run', 'determinista: los mismos archivos cada vez'), strong: true },
      { id: 'surfaces', label: s2('TS · Python · Go · CLI · MCP', 'TS · Python · Go · CLI · MCP'), sub: s2('and the skill and the docs', 'y la skill y las docs') },
      { id: 'outside', label: s2('Judged from outside', 'Juzgadas desde fuera'), sub: s2('official SDKs · prism · oasdiff · api-extractor · griffe · apidiff', 'SDKs oficiales · prism · oasdiff · api-extractor · griffe · apidiff') },
    ],
  },
  anden: {
    label: s2('The wake of a sleeping service', 'El despertar de un servicio dormido'),
    nodes: [
      { id: 'edge', label: s2('First request', 'Primera petición'), sub: s2('the edge holds the connection open', 'el edge retiene la conexión abierta') },
      { id: 'place', label: s2('detection · placement', 'detección · colocación'), sub: s2('which node, under capacity and anti-affinity', 'qué nodo, bajo capacidad y anti-afinidad') },
      { id: 'rootfs', label: s2('rootfs · network', 'rootfs · red'), sub: s2('the image mounted, the namespace wired', 'la imagen montada, el espacio de red conectado') },
      { id: 'start', label: s2('start · readiness', 'arranque · disponibilidad'), sub: s2('relaunch from the image, or criu restore', 'relanzar desde la imagen, o criu restore'), strong: true },
      { id: 'byte', label: s2('First byte', 'Primer byte'), sub: s2('measured by an external client', 'medido por un cliente externo') },
    ],
  },
  calco: {
    label: s2('The loop of one calco thread', 'El ciclo de un hilo de calco'),
    nodes: [
      { id: 'rip', label: s2('rip', 'rip'), sub: s2('look the block up in the code cache, lock-free', 'buscar el bloque en la caché de código, sin candado') },
      { id: 'translate', label: s2('Translate on a miss', 'Traducir si falta'), sub: s2('decode by table → re-encode into the cache', 'decodificar por tabla → recodificar en la caché') },
      { id: 'enter', label: s2('Enter the trampoline', 'Entrar al trampolín'), sub: s2('guest registers live in host registers', 'los registros del invitado viven en los del anfitrión'), strong: true },
      { id: 'exit', label: s2('Exit reason', 'Motivo de salida'), sub: s2('branch · syscall · cpuid · signal', 'salto · syscall · cpuid · señal') },
      { id: 'chain', label: s2('Chain', 'Encadenar'), sub: s2('patch the jump to the next block: that path stops exiting', 'parchar el salto al siguiente bloque: ese camino deja de salir') },
    ],
  },
  veta: {
    label: s2('From a file to a result', 'De un archivo a un resultado'),
    nodes: [
      { id: 'load', label: s2('veta load', 'veta load'), sub: s2('TSV or Parquet → one immutable part', 'TSV o Parquet → una parte inmutable') },
      { id: 'part', label: s2('Part', 'Parte'), sub: s2('one file per column · codecs + vlz · sparse index', 'un archivo por columna · códecs + vlz · índice disperso') },
      { id: 'merge', label: s2('Merger', 'Fusión'), sub: s2('up to 10 parts into one, published atomically', 'hasta 10 partes en una, publicada de forma atómica') },
      { id: 'optimize', label: s2('Optimizer', 'Optimizador'), sub: s2('cardinality estimates, join order by cost', 'estimaciones de cardinalidad, orden de joins por costo'), strong: true },
      { id: 'execute', label: s2('Vectorised execution', 'Ejecución vectorizada'), sub: s2('Scan → Filter → Aggregate / Join, multi-threaded', 'Scan → Filter → Aggregate / Join, multihilo') },
    ],
  },
  oteadero: {
    label: s2('An event through oteadero', 'Un evento por oteadero'),
    nodes: [
      { id: 'ingest', label: s2('Ingest', 'Ingesta'), sub: s2('quota · fair share · backpressure', 'cuota · reparto justo · contrapresión') },
      { id: 'log', label: s2('Log + fsync', 'Log + fsync'), sub: s2('acknowledged only after', 'confirmado solo después'), strong: true },
      { id: 'windows', label: s2('Event-time windows', 'Ventanas de tiempo de evento'), sub: s2('watermarks · late events · DDSketch · HyperLogLog', 'watermarks · tardíos · DDSketch · HyperLogLog') },
      { id: 'evaluate', label: s2('Replicated evaluators', 'Evaluadores replicados'), sub: s2('lease and epoch · alert rules', 'arrendamiento y época · reglas de alerta') },
      { id: 'notify', label: s2('Notify once', 'Notificar una vez'), sub: s2('idempotent keys at the receiver', 'claves idempotentes en el receptor') },
    ],
    branches: {
      from: 'log',
      label: s2('in parallel', 'en paralelo'),
      items: [s2('oracle/: reads only the raw log', 'oracle/: solo lee el log crudo'), s2('recomputes all, never runs the engine', 'lo recalcula todo, nunca corre el motor')],
    },
  },
  'malla-wg': {
    label: s2('How two nodes reach each other', 'Cómo dos nodos se alcanzan'),
    nodes: [
      { id: 'coord', label: s2('Coordination', 'Coordinación'), sub: s2('keys · peer map · policies · revocation', 'claves · mapa de pares · políticas · revocación') },
      { id: 'disco', label: s2('disco ping / pong', 'ping / pong de disco'), sub: s2('to every candidate address', 'a cada dirección candidata') },
      { id: 'direct', label: s2('Direct path', 'Camino directo'), sub: s2('hole punching, confirmed by an authenticated pong', 'hole punching, confirmado por un pong autenticado'), strong: true },
      { id: 'relay', label: s2('or the HTTPS relay', 'o el relay HTTPS'), sub: s2('which carries only WireGuard ciphertext', 'que solo lleva ciphertext de WireGuard') },
      { id: 'wireguard', label: s2('WireGuard, own crypto', 'WireGuard, cripto propia'), sub: s2('noise IK · rekey · anti-replay · TUN', 'noise IK · rekey · anti-replay · TUN') },
    ],
  },
};

function FlowOf({ slug }: { slug: string }) {
  const f = FLOWS[slug]!;
  return <Flow nodes={f.nodes} branches={f.branches} label={f.label} />;
}

/* -------------------------------------------------------------------- *
 * Orux — the storyboard: one save, seen from three seats. The steps
 * are the controls; the stage shows the capture of the chosen one.
 * -------------------------------------------------------------------- */
function Storyboard({ p, full }: { p: Project; full: boolean }) {
  const { c, t } = useI18n();
  const keys: MediaKey[] = ['orux-tentative', 'orux-review', 'orux-impact'];
  const [at, setAt] = useState(0);
  const steps = c.room.storyboard;
  const f = fig(p, keys[at]!);
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-8">
        <div className="frame frame-bare">
          <div className="figure-scroll zoom-md">
            <div className="relative" style={{ aspectRatio: '1600 / 1003' }}>
              {keys.map((k, i) => (
                <Shot
                  key={k}
                  media={k}
                  alt={i === at ? t(fig(p, k).alt) : ''}
                  priority={full && i === 0}
                  className={`story-shot absolute inset-0 h-full ${i === at ? 'on' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>
        <p className="caption" aria-live="polite">
          <span className="mono mr-2 md:hidden">↔ {c.a11y.swipe}</span>
          {t(f.caption)}
        </p>
      </div>
      <ol className="story-steps lg:col-span-4" aria-label={c.room.storyboardLabel}>
        {steps.map((st, i) => (
          <li key={st.step}>
            <button type="button" className={`story-step ${i === at ? 'on' : ''}`} aria-pressed={i === at} onClick={() => setAt(i)}>
              <span className="story-thumb" aria-hidden="true">
                <Shot media={keys[i]!} alt="" className="h-full object-cover object-left-top" />
              </span>
              <span className="min-w-0">
                <span className="num block text-[1.9rem] accent">{st.step}</span>
                <span className="mt-1 block text-[0.9rem] leading-snug">{st.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* -------------------------------------------------------------------- *
 * The compositions.
 * -------------------------------------------------------------------- */
export function Showcase({ p, full = false }: { p: Project; full?: boolean }) {
  const { t, c } = useI18n();

  switch (p.slug) {
    case 'thalyx':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="grid gap-8 lg:col-span-7">
              <Annotated {...pinned(p, 'thalyx-authorisation')} priority={full} />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={120}>
              <div className="border-t border-[var(--line-2)] pt-6">
                <VerifyRun />
              </div>
              <div className="mt-12">
                <Stats p={p} cols={2} />
              </div>
            </Reveal>
          </div>
          <Rules p={p} idx={[0, 1, 2, 3]} className="mt-20 md:mt-28" />
        </>
      );

    case 'ferrol':
      return (
        <>
          <Reveal>
            <Annotated {...pinned(p, 'ferrol-category')} side label="ferrol · tornillería / tornillo hexagonal" priority={full} frameClassName="sm:mb-20">
              {/* The phone sits over the empty foot of the filter column. */}
              <div className="absolute -bottom-20 left-[2.5%] hidden w-[19%] sm:block">
                <Framed media="ferrol-mobile" alt={t(fig(p, 'ferrol-mobile').alt)} kind="phone" />
              </div>
            </Annotated>
          </Reveal>
          <Reveal className="mt-20 border-t border-[var(--line-2)] pt-8 md:mt-28">
            <FerrolReduction />
          </Reveal>
          <div className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <Point p={p} i={2} />
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
              <FerrolRubric />
            </Reveal>
          </div>
          {full && <Rules p={p} idx={[0, 1, 3]} className="mt-20 md:mt-28" />}
          {full && (
            <Reveal className="mt-20 md:mt-28">
              <p className="label mb-4 fg-3">{t(p.points[4]!.title)}</p>
              <FlowOf slug="ferrol" />
            </Reveal>
          )}
        </>
      );

    case 'indice-cero':
      return (
        <>
          <Reveal>
            <Annotated
              {...pinned(p, 'indice-challenge')}
              side
              label="índice cero · reto"
              priority={full}
              aside={<p className="display mb-8 text-[clamp(2rem,3.2vw,3rem)]">{t(p.points[1]!.title)}</p>}
            />
          </Reveal>
          <Reveal className="mt-20 grid gap-x-14 gap-y-12 border-t border-[var(--line-2)] pt-8 md:mt-28 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Point p={p} i={0} />
              <div className="mt-12">
                <Stats p={p} cols={3} size="md" />
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <CourseBlocks />
            </div>
          </Reveal>
          {full && (
            <Reveal className="mt-16">
              <Figure f={fig(p, 'indice-cycle')} kind="bare" />
            </Reveal>
          )}
        </>
      );

    case 'thalyx-kernel':
      return (
        <>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <Panel>
                <p className="label fg-2">{t({ en: 'IPC round trips per 10 ms — higher is more work done', es: 'Idas y vueltas de IPC por 10 ms — más alto es más trabajo' })}</p>
                <div className="mt-5">
                  <ScalingChart />
                </div>
              </Panel>
            </Reveal>
            <Reveal className="flex flex-col justify-center lg:col-span-5" delay={120}>
              <Point p={p} i={1} big />
              <div className="mt-12">
                <Stats p={p} />
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-24 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Point p={p} i={0} />
            </div>
            <div className="lg:col-span-8">
              <PhaseLadder />
            </div>
          </Reveal>
          {full && (
            <Reveal className="mt-16 md:mt-24">
              <Panel>
                <p className="display text-[clamp(1.6rem,2.6vw,2.3rem)]">
                  {t({ en: 'Every paired row, including the ones it loses.', es: 'Cada fila pareada, incluidas las que pierde.' })}
                </p>
                <p className="body mt-3 max-w-[70ch]">
                  {t({
                    en: 'Before anything runs, each benchmark declares what it may conclude. Only “equivalent” rows can be read as speed; “comparable” rows are the cost of different guarantees.',
                    es: 'Antes de correr, cada benchmark declara qué puede concluir. Solo las filas «equivalentes» se pueden leer como velocidad; las «comparables» son el costo de garantías distintas.',
                  })}
                </p>
                <div className="mt-8">
                  <RatioPlot />
                </div>
              </Panel>
            </Reveal>
          )}
          {full && (
            <Reveal className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <Point p={p} i={2} />
              </div>
              <div className="lg:col-span-8">
                <Panel>
                  <K7Ratios />
                </Panel>
              </div>
            </Reveal>
          )}
        </>
      );

    case 'orux':
      return (
        <>
          <Reveal>
            <Storyboard p={p} full={full} />
          </Reveal>
          <div className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <Point p={p} i={1} />
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
              <Stats p={p} cols={2} />
              <p className="body mt-10 border-t border-[var(--line)] pt-5 text-[0.95rem]">
                <span className="font-semibold text-[var(--fg)]">{t(p.points[2]!.title)}</span> {t(p.points[2]!.body)}
              </p>
            </Reveal>
          </div>
        </>
      );

    case 'supadiff': {
      const doc = getTech('supadiff')!;
      const findings = doc.sections.find((s) => s.kind === 'evidence')!.blocks.find((b) => 'items' in b) as {
        items: { title: { en: string; es: string }; body: { en: string; es: string } }[];
      };
      return (
        <>
          <Reveal>
            <Panel className="max-lg:hidden">
              <CapabilityBand />
            </Panel>
            <Panel className="lg:hidden">
              <p className="label fg-2">{t({ en: '27 capabilities × 6 real targets', es: '27 capacidades × 6 targets reales' })}</p>
              <div className="mt-5">
                <CapabilityMatrix compact={!full} />
              </div>
            </Panel>
          </Reveal>
          <div className="mt-20 grid gap-x-14 gap-y-12 md:mt-28 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <Point p={p} i={0} />
              <div className="mt-12">
                <Stats p={p} cols={3} size="md" />
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7 lg:col-start-6" delay={120}>
              <p className="text-[0.8rem] fg-3">{c.room.findings}</p>
              <ol className="mt-4 grid gap-4 md:grid-cols-2">
                {findings.items.map((f, i) => (
                  <li key={f.title.en} className="ticket">
                    <p className="mono flex justify-between gap-4 text-[0.7rem] fg-3">
                      <span>{c.room.finding} {String(i + 1).padStart(2, '0')}</span>
                      <span className="accent">{c.room.reproducible}</span>
                    </p>
                    <p className="mt-4 text-[1.15rem] font-semibold leading-snug">
                      <Rich text={t(f.title)} />
                    </p>
                    <p className="body mt-3 text-[0.9rem]">
                      <Rich text={t(f.body)} />
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </>
      );
    }

    case 'supakernel': {
      const chain = ['claim', 'capability', 'contract §', 'real targets', 'command', 'artifact', 'hash', 'result', 'limitation'];
      return (
        <>
          <Reveal>
            <p className="label fg-3">{c.room.evidenceModel}</p>
            <ol className="mt-3 flex flex-wrap items-center gap-y-2">
              {chain.map((x, i) => (
                <li key={x} className="flex items-center">
                  <span className="mono border border-[var(--line-2)] bg-[var(--panel)] px-2.5 py-1.5 text-[0.74rem]">{x}</span>
                  {i < chain.length - 1 && <span className="px-1.5 fg-3" aria-hidden="true">→</span>}
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-8">
              <GateGrid compact={!full} />
            </Reveal>
            <Reveal className="lg:col-span-4" delay={120}>
              <Point p={p} i={1} />
              <div className="mt-10">
                <Stats p={p} cols={2} size="md" />
              </div>
            </Reveal>
          </div>
        </>
      );
    }

    case 'acredita-bach':
      return (
        <>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <Figure f={fig(p, 'acredita-today')} label="acredita-bach · hoy" priority={full} />
            </Reveal>
            <Reveal className="flex flex-col justify-center lg:col-span-5" delay={120}>
              <Point p={p} i={0} big />
              <div className="mt-12">
                <Stats p={p} />
              </div>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <Reveal>
              <Figure f={fig(p, 'acredita-lesson')} label="paso 16 / 32" />
            </Reveal>
            <Reveal delay={120}>
              <Figure f={fig(p, 'acredita-item')} label="paso 22 / 32" />
            </Reveal>
          </div>
          <Reveal className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Point p={p} i={1} />
            </div>
            <div className="lg:col-span-8">
              <AreaDots />
            </div>
          </Reveal>
        </>
      );

    case 'studymation':
      return (
        <>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7">
              <Figure f={fig(p, 'studymation-brief')} label="studymation · nuevo documento" priority={full} />
            </Reveal>
            <Reveal className="flex flex-col justify-center lg:col-span-5" delay={120}>
              <Point p={p} i={0} big />
              <div className="mt-12">
                <Stats p={p} cols={2} />
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-16">
            <Figure f={fig(p, 'studymation-pipeline')} kind="bare" />
          </Reveal>
          <Reveal className="mt-16">
            <Figure f={fig(p, 'studymation-document')} kind="bare" />
          </Reveal>
        </>
      );

    case 'ennard':
      return (
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <Point p={p} i={0} big />
            <div className="mt-12">
              <Stats p={p} cols={2} />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <Panel>
              <ToolPolicy />
            </Panel>
          </Reveal>
        </div>
      );

    case 'one':
      return (
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <Point p={p} i={0} big />
            <div className="mt-12">
              <Stats p={p} cols={2} />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={120}>
            <Panel>
              <OneClaims />
            </Panel>
          </Reveal>
        </div>
      );

    case 'cesarmanzocode-rice':
      return (
        <Reveal>
          <Figure f={p.figures[0]!} kind="bare" priority={full} />
        </Reveal>
      );

    case 'vidrio':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Figure f={fig(p, 'vidrio-python')} label="vidrio 0.1.0 · https://www.python.org/" priority={full} />
            </Reveal>
            <Reveal className="flex flex-col gap-10 lg:col-span-5" delay={120}>
              <Stats p={p} cols={2} />
              <TerminalFor id="vidrio-vjs" />
            </Reveal>
          </div>
          <div className="mt-20 grid gap-x-14 gap-y-12 md:mt-28 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <ChartPanel>
                <WptChart compact={!full} />
              </ChartPanel>
            </Reveal>
            <Reveal className="flex flex-col gap-10 lg:col-span-4" delay={120}>
              <Point p={p} i={1} />
              <ChartPanel>
                <Test262Chart />
              </ChartPanel>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {(['vidrio-gnu', 'vidrio-rust', 'vidrio-mdn'] as MediaKey[]).map((k, i) => (
              <Reveal key={k} delay={i * 90}>
                <Figure f={fig(p, k)} label={`vidrio · ${k === 'vidrio-rust' ? 'rust-lang.org' : k === 'vidrio-gnu' ? 'gnu.org' : 'developer.mozilla.org'}`} />
              </Reveal>
            ))}
          </div>
          {full && (
            <>
              <Reveal className="mt-20 md:mt-28">
                <ChartPanel>
                  <VidrioMap />
                </ChartPanel>
              </Reveal>
              <Rules p={p} idx={[0, 2, 3]} className="mt-20 md:mt-28" />
            </>
          )}
        </>
      );

    case 'commitproof':
      return (
        <>
          <Reveal>
            <Annotated {...pinned(p, 'commitproof-timeline')} label="cpreport · C2 · seed 3 · real · FAIL" priority={full} />
          </Reveal>
          <div className="mt-20 grid gap-x-14 gap-y-12 md:mt-28 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <ChartPanel>
                <CampaignCells />
              </ChartPanel>
            </Reveal>
            <Reveal className="flex flex-col gap-10 lg:col-span-5" delay={120}>
              <Point p={p} i={0} />
              <FindingsBoard />
            </Reveal>
          </div>
          <Reveal className="mt-20 md:mt-28">
            <FlowOf slug="commitproof" />
          </Reveal>
          <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Point p={p} i={2} />
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <TerminalFor id="commitproof-gate" />
            </Reveal>
          </div>
          {full && <Rules p={p} idx={[1, 3]} className="mt-20 md:mt-28" />}
        </>
      );

    case 'bitacora':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <ChartPanel>
                <IopsChart />
              </ChartPanel>
            </Reveal>
            <Reveal className="flex flex-col justify-between gap-10 lg:col-span-5" delay={120}>
              <Point p={p} i={0} big />
              <Stats p={p} cols={3} size="md" />
            </Reveal>
          </div>
          <Reveal className="mt-20 md:mt-28">
            <FlowOf slug="bitacora" />
          </Reveal>
          <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <ChartPanel>
                <WriteAmplification />
              </ChartPanel>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <TerminalFor id="bitacora-replicas" />
            </Reveal>
          </div>
          {full && <Rules p={p} idx={[1, 2]} className="mt-20 md:mt-28" />}
        </>
      );

    case 'mta-proof':
      return (
        <>
          <Reveal>
            <ChartPanel>
              <BackoffTimeline />
            </ChartPanel>
          </Reveal>
          <div className="mt-20 grid gap-x-14 gap-y-12 md:mt-28 lg:grid-cols-12">
            <Reveal className="flex flex-col gap-10 lg:col-span-5">
              <Point p={p} i={1} />
              <ChartPanel>
                <KillCampaign />
              </ChartPanel>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <ChartPanel>
                <MutantMatrix />
              </ChartPanel>
            </Reveal>
          </div>
          <Reveal className="mt-20 md:mt-28">
            <FlowOf slug="mta-proof" />
          </Reveal>
          <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Point p={p} i={2} />
              <div className="mt-10">
                <Stats p={p} cols={3} size="md" />
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <TerminalFor id="mta-sim" />
            </Reveal>
          </div>
          {full && <Rules p={p} idx={[0, 3]} className="mt-20 md:mt-28" />}
        </>
      );

    case 'chispa':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <TerminalFor id="chispa-limits" />
            </Reveal>
            <Reveal className="flex flex-col gap-10 lg:col-span-5" delay={120}>
              <Point p={p} i={1} />
              <ChartPanel>
                <ColdStart />
              </ChartPanel>
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-24">
            <FlowOf slug="chispa" />
          </Reveal>
          <Reveal className="mt-14">
            <Stats p={p} cols={3} size="md" />
          </Reveal>
        </>
      );

    case 'sello':
      return (
        <>
          <Reveal>
            <ChartPanel>
              <ClauseFunnel />
            </ChartPanel>
          </Reveal>
          <Reveal className="mt-16 md:mt-24">
            <p className="label fg-3">{t({ en: 'Published advisories, reproduced on both releases', es: 'Advisories publicados, reproducidos en ambas versiones' })}</p>
            <div className="mt-4">
              <AdvisoryPairs />
            </div>
          </Reveal>
          <Reveal className="mt-16 md:mt-24">
            <FlowOf slug="sello" />
          </Reveal>
          {full && (
            <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <Point p={p} i={1} />
              </Reveal>
              <Reveal className="lg:col-span-7" delay={120}>
                <TerminalFor id="sello-trace" />
              </Reveal>
            </div>
          )}
        </>
      );

    case 'paridad':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <ChartPanel>
                <SurfaceGrid />
              </ChartPanel>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={120}>
              <Figure f={fig(p, 'paridad-docs')} label="paridad · docs/emails.html" priority={full} />
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-24">
            <FlowOf slug="paridad" />
          </Reveal>
          <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Point p={p} i={1} />
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <TerminalFor id="paridad-cli" />
            </Reveal>
          </div>
        </>
      );

    case 'anden':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <ChartPanel>
                <WakeRoutes />
              </ChartPanel>
            </Reveal>
            <Reveal className="flex flex-col gap-10 lg:col-span-5" delay={120}>
              <Point p={p} i={1} />
              <Stats p={p} cols={3} size="md" />
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-24">
            <FlowOf slug="anden" />
          </Reveal>
          <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <ChartPanel>
                <WakePhases />
              </ChartPanel>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={120}>
              <ChartPanel>
                <Density />
              </ChartPanel>
            </Reveal>
          </div>
          {full && (
            <Reveal className="mt-16">
              <TerminalFor id="anden-wake" />
            </Reveal>
          )}
        </>
      );

    case 'calco':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <TerminalFor id="calco-native" />
            </Reveal>
            <Reveal className="flex flex-col gap-10 lg:col-span-5" delay={120}>
              <Point p={p} i={0} />
              <Stats p={p} cols={3} size="md" />
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-24">
            <FlowOf slug="calco" />
          </Reveal>
          <Reveal className="mt-16">
            <ChartPanel>
              <CalcoBench />
            </ChartPanel>
          </Reveal>
        </>
      );

    case 'veta':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <TerminalFor id="veta-demo" />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={120}>
              <ChartPanel>
                <PlanTree />
              </ChartPanel>
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-24">
            <FlowOf slug="veta" />
          </Reveal>
          <div className="mt-16 grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Point p={p} i={2} />
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <VetaChecks />
            </Reveal>
          </div>
        </>
      );

    case 'oteadero':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <ChartPanel>
                <OracleBoard />
              </ChartPanel>
            </Reveal>
            <Reveal className="flex flex-col gap-10 lg:col-span-5" delay={120}>
              <Point p={p} i={0} />
              <TerminalFor id="oteadero-oracle" />
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-24">
            <FlowOf slug="oteadero" />
          </Reveal>
        </>
      );

    case 'malla-wg':
      return (
        <>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <ChartPanel>
                <NatTriangle />
              </ChartPanel>
            </Reveal>
            <Reveal className="flex flex-col gap-10 lg:col-span-5" delay={120}>
              <Point p={p} i={1} />
              <TerminalFor id="malla-vectors" />
            </Reveal>
          </div>
          <Reveal className="mt-16 md:mt-24">
            <FlowOf slug="malla-wg" />
          </Reveal>
        </>
      );

    default:
      return null;
  }
}

/** ONE’s registry: every claim sits in its first state. */
export function OneClaims() {
  const { t } = useI18n();
  const states = ['untested', 'supported', 'refuted', 'inconclusive', 'withdrawn'];
  return (
    <div>
      <p className="label fg-3">{t({ en: 'Claim states in the registry', es: 'Estados de un claim en el registro' })}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {states.map((st) => (
          <li
            key={st}
            className={`mono border px-2.5 py-1 text-[0.76rem] ${st === 'untested' ? 'border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]' : 'border-dashed border-[var(--line-2)] fg-3'}`}
          >
            {st}
          </li>
        ))}
      </ul>
      <p className="body mt-5 text-[0.9rem]">
        {t({
          en: 'Every claim sits in the first state. “Supported” means it survived its falsifier — never “proven”.',
          es: 'Todos los claims están en el primer estado. «Supported» significa que sobrevivió a su falsador — nunca «probado».',
        })}
      </p>
      <p className="mono mt-6 border-t border-[var(--line)] pt-4 text-[0.74rem] leading-relaxed fg-2">
        ONE-C-O1 · RV64IM-O1 → Core-O1 → x86-64
        <br />
        <span className="fg-3">{t({ en: 'the first experiment — designed, not built', es: 'el primer experimento — diseñado, no construido' })}</span>
      </p>
    </div>
  );
}
