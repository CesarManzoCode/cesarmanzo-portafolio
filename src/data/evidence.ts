/* ==================================================================== *
 * Evidence — the datasets behind the charts on the site.
 *
 * Every value is copied from a machine-readable or tabulated artifact in
 * the project's own public repository (path given per dataset). Charts
 * draw these values and nothing else; if the source changes, change it
 * here. Nothing is interpolated, smoothed or estimated.
 * ==================================================================== */

import type { T } from './projects';

const s = (en: string, es: string): T => ({ en, es });

/* -------------------------------------------------------------------- *
 * Thalyx — thalyx/README.md, docs/STATUS.md
 * `sudo ./dev/verify.sh` on real hardware.
 * -------------------------------------------------------------------- */
export const THALYX_VERIFY = { proven: 156, notProven: 2, failed: 0, date: '2026-08-25' };

/* -------------------------------------------------------------------- *
 * Thalyx-Kernel — README.md (phase table) and
 * vault/evidence/k6-comparison-hardening.md (campaign + lock split).
 * -------------------------------------------------------------------- */
export const KERNEL_PHASES: { id: string; what: T; gate: string; self?: string }[] = [
  { id: 'K1', what: s('Protected boot', 'Arranque protegido'), gate: '13/13' },
  { id: 'K2', what: s('Capability system', 'Sistema de capacidades'), gate: '21/21', self: '28/28' },
  { id: 'K3', what: s('SMP · 4 CPUs · virtio-blk', 'SMP · 4 CPUs · virtio-blk'), gate: '28/28', self: '57/57' },
  { id: 'K4', what: s('Durable versioned state', 'Estado durable versionado'), gate: '31/31', self: '48/48' },
  { id: 'K5', what: s('Thalyx port · llama.cpp', 'Port de Thalyx · llama.cpp'), gate: '47/47', self: '88/88' },
  { id: 'K6', what: s('17 benchmarks vs. Linux', '17 benchmarks contra Linux'), gate: '19/19 + 5', self: '27/27' },
];

/** `scale.ipc:N` — IPC round trips per 10 ms slice with N client/server pairs. */
export const KERNEL_SCALING = {
  pairs: [1, 2, 3, 4],
  /** Linux guest, reference campaign (6 rounds, KVM). */
  linux: [1516, 3031, 7410, 11912],
  /** This kernel, reference campaign: one machine-wide lock. */
  baseline: [2352, 1701, 1597, 1806],
  /** This kernel after the lock split (perf/ipc-scalability, 3 rounds). */
  split: [4608, 6362, 7797, 8518],
};

export type BenchClass = 'equivalent' | 'comparable' | 'distinct';

/** Reference campaign: native ÷ Linux median ratio, per benchmark row. */
export const KERNEL_RATIOS: { id: string; cls: BenchClass; ratio: number }[] = [
  { id: 'entry.version:0', cls: 'equivalent', ratio: 1.33 },
  { id: 'entry.clock:0', cls: 'equivalent', ratio: 0.796 },
  { id: 'ipc.call:0', cls: 'comparable', ratio: 0.407 },
  { id: 'ipc.call:64', cls: 'comparable', ratio: 0.411 },
  { id: 'ipc.call:256', cls: 'comparable', ratio: 0.416 },
  { id: 'ipc.caps:1', cls: 'comparable', ratio: 0.463 },
  { id: 'ipc.caps:4', cls: 'comparable', ratio: 0.574 },
  { id: 'mem.map:1', cls: 'comparable', ratio: 4.73 },
  { id: 'mem.map:64', cls: 'comparable', ratio: 0.451 },
  { id: 'mem.seal:16', cls: 'comparable', ratio: 0.776 },
  { id: 'cap.derive:0', cls: 'comparable', ratio: 3.23 },
  { id: 'sched.wake:0', cls: 'equivalent', ratio: 4.43 },
  { id: 'quota.share:25', cls: 'equivalent', ratio: 1.05 },
  { id: 'scale.ipc:1', cls: 'comparable', ratio: 1.55 },
  { id: 'scale.ipc:2', cls: 'comparable', ratio: 0.562 },
  { id: 'scale.ipc:3', cls: 'comparable', ratio: 0.227 },
  { id: 'scale.ipc:4', cls: 'comparable', ratio: 0.151 },
  { id: 'scale.compute:1', cls: 'equivalent', ratio: 0.995 },
  { id: 'scale.compute:2', cls: 'equivalent', ratio: 0.995 },
  { id: 'scale.compute:3', cls: 'equivalent', ratio: 0.995 },
  { id: 'scale.compute:4', cls: 'equivalent', ratio: 0.982 },
  { id: 'closure.unit:0', cls: 'distinct', ratio: 0.59 },
  { id: 'engine.load:0', cls: 'comparable', ratio: 9.94 },
  { id: 'engine.infer:0', cls: 'equivalent', ratio: 1.1 },
  { id: 'engine.infer:1', cls: 'equivalent', ratio: 1.1 },
  { id: 'engine.infer:4', cls: 'equivalent', ratio: 1.11 },
  { id: 'engine.cancel:0', cls: 'distinct', ratio: 1.57 },
];

/* -------------------------------------------------------------------- *
 * SupaKernel — release/manifest.json (git abbbda3, 2026-09-07).
 * -------------------------------------------------------------------- */
export type GateResult = 'pass' | 'artifact-only' | 'blocked';

export const SUPAKERNEL_RELEASE = { git: 'abbbda3', date: '2026-09-07' };

export const SUPAKERNEL_GATES: { id: string; result: GateResult; hash: string }[] = [
  { id: 'build-reproducible', result: 'pass', hash: 'db4f48d29816' },
  { id: 'package-boundaries', result: 'pass', hash: '8c95e1bc4a0d' },
  { id: 'postgresql-support', result: 'pass', hash: 'f35de11961c7' },
  { id: 'sqlite-support', result: 'pass', hash: 'abb17f57ee26' },
  { id: 'pglite-support', result: 'pass', hash: '5a9032017692' },
  { id: 'runtime-portability', result: 'artifact-only', hash: '21431cfaa0e2' },
  { id: 'data-compatibility', result: 'pass', hash: '5c2086d7251e' },
  { id: 'auth-compatibility', result: 'pass', hash: 'd1bacecc800c' },
  { id: 'authorization', result: 'pass', hash: 'bdd6b87680a0' },
  { id: 'storage-compatibility', result: 'pass', hash: 'dacd7ceae13c' },
  { id: 'realtime-compatibility', result: 'pass', hash: '2fcb98b8004d' },
  { id: 'management-mcp', result: 'pass', hash: 'abde298c12f2' },
  { id: 'openapi-types', result: 'pass', hash: 'e140c6dd0f10' },
  { id: 'migrations', result: 'pass', hash: '513918372b4c' },
  { id: 'upgrade', result: 'pass', hash: 'd3bf60077aea' },
  { id: 'properties', result: 'pass', hash: 'ed277a562d47' },
  { id: 'semantic-mutation', result: 'pass', hash: '54a5957f7dd3' },
  { id: 'generated-mutation', result: 'artifact-only', hash: '26f2d9b81908' },
  { id: 'fault-recovery', result: 'pass', hash: '75212646a7a0' },
  { id: 'threat-redaction', result: 'pass', hash: '561f23db7e63' },
  { id: 'observability-replay', result: 'pass', hash: 'ee12a774a1bd' },
  { id: 'trace-audit', result: 'pass', hash: 'ee7d0513aa84' },
];

/** Evidence items outside the 22 release gates. */
export const SUPAKERNEL_EVIDENCE: { id: string; result: GateResult; hash: string }[] = [
  { id: 'bknd-performance', result: 'artifact-only', hash: '99d2e08edc1f' },
  { id: 'agent-dx', result: 'blocked', hash: 'd89e92e4a32e' },
  { id: 'external-ownership', result: 'blocked', hash: '38628548bde7' },
  { id: 'supalite-divergences', result: 'artifact-only', hash: '04e31e570bee' },
];

/* -------------------------------------------------------------------- *
 * SupaDiff — release-evidence/v1.0.0.json → targets[].capabilities[].
 * -------------------------------------------------------------------- */
export type CapLevel = 'exact' | 'approximate' | 'experimental' | 'unsupported' | 'none';

export const SUPADIFF_TARGETS = [
  'supabase-hosted',
  'supabase-local',
  'supalite-sqlite',
  'supalite-sqlite-postgres',
  'supalite-pglite',
  'supalite-postgres',
];

const E: CapLevel = 'exact';
const U: CapLevel = 'unsupported';
const X: CapLevel = 'experimental';
const A: CapLevel = 'approximate';
const N: CapLevel = 'none';

export const SUPADIFF_MATRIX: { cap: string; levels: CapLevel[] }[] = [
  { cap: 'auth.password.signin', levels: [E, E, U, E, E, E] },
  { cap: 'auth.password.signup', levels: [E, E, U, E, E, E] },
  { cap: 'auth.session.read', levels: [E, E, U, E, E, E] },
  { cap: 'auth.session.refresh', levels: [E, E, U, E, E, E] },
  { cap: 'auth.session.revoke', levels: [E, E, U, E, E, E] },
  { cap: 'auth.user.update', levels: [E, E, U, E, E, E] },
  { cap: 'cli.invoke', levels: [E, E, E, E, E, E] },
  { cap: 'cli.projectTree.read', levels: [E, E, E, E, E, E] },
  { cap: 'data.delete', levels: [E, E, E, E, E, E] },
  { cap: 'data.insert', levels: [E, E, E, E, E, E] },
  { cap: 'data.seed', levels: [E, E, E, E, E, E] },
  { cap: 'data.select', levels: [E, E, E, E, E, E] },
  { cap: 'data.update', levels: [E, E, E, E, E, E] },
  { cap: 'data.upsert', levels: [E, E, E, E, E, E] },
  { cap: 'execution.controlled-concurrency', levels: [U, U, U, U, U, U] },
  { cap: 'http.preflight', levels: [E, E, E, E, E, E] },
  { cap: 'migration.apply', levels: [E, E, E, E, E, E] },
  { cap: 'rls.emulated.with-check', levels: [U, U, U, A, U, U] },
  { cap: 'rls.native', levels: [E, E, U, U, E, E] },
  { cap: 'schema.apply', levels: [E, E, E, E, E, E] },
  { cap: 'schema.apply.declarative-pg-dialect', levels: [N, N, U, N, N, N] },
  { cap: 'schema.introspect', levels: [E, E, E, E, E, E] },
  { cap: 'storage.bucket.create', levels: [E, E, U, X, X, X] },
  { cap: 'storage.object.read', levels: [E, E, U, X, X, X] },
  { cap: 'storage.object.write', levels: [E, E, U, X, X, X] },
  { cap: 'storage.signed-url.create', levels: [E, E, U, X, X, X] },
  { cap: 'storage.signed-url.redeem', levels: [E, E, U, U, U, U] },
];

/* -------------------------------------------------------------------- *
 * Ferrol — private repository; figures from its documentation.
 * -------------------------------------------------------------------- */
export const FERROL_FUNNEL = { products: 12027, families: 1642, searches: 1800, saved: 85 };

/** The evidence rubric that decides whether an image result is kept. */
export const FERROL_RUBRIC: { signal: T; points: number }[] = [
  { signal: s('Part name', 'Nombre de la pieza'), points: 3 },
  { signal: s('Supplier key', 'Clave del proveedor'), points: 4 },
  { signal: s('Brand', 'Marca'), points: 2 },
  { signal: s('Attribute', 'Atributo'), points: 1 },
  { signal: s('Measure', 'Medida'), points: 1 },
  { signal: s('Other-world word', 'Palabra de otro mundo'), points: -4 },
];
export const FERROL_THRESHOLD = 3;
export const FERROL_TOR_SCORE = -12;

/* -------------------------------------------------------------------- *
 * Índice Cero — cpp-ceti/README.md (course table).
 * -------------------------------------------------------------------- */
export const INDICE_COURSES: { name: T; lang: string; units: number; published?: number; lessons: number; practices: number }[] = [
  { name: s('C++ from zero', 'C++ desde cero'), lang: 'C++', units: 10, lessons: 67, practices: 80 },
  { name: s('Object-oriented programming', 'Programación orientada a objetos'), lang: 'C#', units: 16, published: 14, lessons: 73, practices: 64 },
  { name: s('Development models and methods', 'Modelos y métodos de desarrollo'), lang: 'C#', units: 10, lessons: 44, practices: 32 },
  { name: s('Databases', 'Bases de datos'), lang: 'SQL', units: 20, lessons: 92, practices: 51 },
];

/* -------------------------------------------------------------------- *
 * ACREDITA-BACH — the seven areas and their topics, as the app lists
 * them (docs/media/areas-y-calendario.png); they sum to the 177 topics
 * of the official guide.
 * -------------------------------------------------------------------- */
export const ACREDITA_AREAS: { name: T; topics: number; color: string }[] = [
  { name: s('Mathematics', 'Matemáticas'), topics: 30, color: '#2f5fd0' },
  { name: s('Digital culture', 'Cultura digital'), topics: 18, color: '#127a80' },
  { name: s('History', 'Historia'), topics: 21, color: '#8c5a12' },
  { name: s('Humanities', 'Humanidades'), topics: 20, color: '#8a3f86' },
  { name: s('Natural sciences', 'Ciencias naturales'), topics: 32, color: '#3f7a35' },
  { name: s('Language & communication', 'Lengua y comunicación'), topics: 31, color: '#b0412e' },
  { name: s('Social sciences', 'Ciencias sociales'), topics: 25, color: '#6547b0' },
];

/* -------------------------------------------------------------------- *
 * Ennard — private repository; tool policy from its documentation.
 * -------------------------------------------------------------------- */
export const ENNARD_TOOLS = {
  automatic: 15,
  approval: ['write_file', 'edit_file', 'move_path', 'delete_path', 'http_fetch', 'forget', 'run_shell'],
};

/* ==================================================================== *
 * The December 2026 additions. Same rule: every value below is copied
 * from the project's own repository (path given), or from a run of its
 * own commands on 2026-12-03, which src/data/runs.ts keeps verbatim.
 * ==================================================================== */

/* -------------------------------------------------------------------- *
 * vidrio — README.md, “Resultados” (bench/results/ratio.json, 2026-12-02).
 * R(D) = vidrio’s PASS units ÷ Firefox’s, per directory; servo = R_servo(D).
 * -------------------------------------------------------------------- */
export const VIDRIO_TOTAL = { r: 0.9883, rChromium: 0.9798, rServo: 0.9869, units: 1321759, servoUnits: 1319965, margin: 1794 };

export const VIDRIO_WPT: { dir: string; r: number; servo: number }[] = [
  { dir: 'html/syntax/parsing', r: 1.0287, servo: 0.9978 },
  { dir: 'html/syntax/serializing-html-fragments', r: 1.0597, servo: 1.0312 },
  { dir: 'dom', r: 0.9891, servo: 0.9923 },
  { dir: 'encoding', r: 0.9995, servo: 0.9997 },
  { dir: 'url', r: 1.0385, servo: 1.0236 },
  { dir: 'html/semantics/scripting-1', r: 0.82, servo: 0.8696 },
  { dir: 'html/webappapis', r: 0.9585, servo: 1.0237 },
  { dir: 'css/css-syntax', r: 0.902, servo: 0.9654 },
  { dir: 'css/css-values', r: 0.9324, servo: 0.9553 },
  { dir: 'css/css-variables', r: 0.7959, servo: 0.9329 },
  { dir: 'css/selectors', r: 0.9163, servo: 0.7059 },
  { dir: 'css/css-cascade', r: 0.8571, servo: 0.6627 },
  { dir: 'css/cssom', r: 0.9102, servo: 0.8677 },
  { dir: 'css/cssom-view', r: 0.6778, servo: 0.647 },
  { dir: 'css/CSS2', r: 0.9467, servo: 0.9578 },
  { dir: 'css/css-display', r: 0.8842, servo: 0.7877 },
  { dir: 'css/css-box', r: 0.7405, servo: 0.7383 },
  { dir: 'css/css-sizing', r: 0.9139, servo: 0.8437 },
  { dir: 'css/css-position', r: 0.7171, servo: 0.7983 },
  { dir: 'css/css-flexbox', r: 0.6968, servo: 0.7412 },
  { dir: 'css/css-grid', r: 0.7106, servo: 0.7323 },
  { dir: 'css/css-tables', r: 0.8288, servo: 0.9426 },
  { dir: 'css/css-text', r: 0.9331, servo: 0.8627 },
  { dir: 'css/css-fonts', r: 0.8298, servo: 0.7175 },
  { dir: 'css/css-backgrounds', r: 0.7362, servo: 0.772 },
  { dir: 'css/css-color', r: 0.9924, servo: 0.9882 },
];

/** test262 scenarios passed, same runner for both engines. */
export const VIDRIO_TEST262: { area: string; vjs: number; boa: number; total: number }[] = [
  { area: 'test/language', vjs: 43784, boa: 43437, total: 43802 },
  { area: 'test/built-ins', vjs: 46879, boa: 45861, total: 46885 },
  { area: 'test/annexB', vjs: 1321, boa: 1300, total: 1325 },
];

/** Non-empty source lines per part, counted on the repository at main (2026-12-03). */
export const VIDRIO_PARTS: { id: string; lines: number; what: T }[] = [
  { id: 'vjs', lines: 104725, what: s('JavaScript engine: parser, bytecode, interpreter, GC, RegExp, Temporal', 'Motor JavaScript: parser, bytecode, intérprete, GC, RegExp, Temporal') },
  { id: 'css', lines: 25423, what: s('syntax, values, selectors, cascade, CSSOM', 'sintaxis, valores, selectores, cascada, CSSOM') },
  { id: 'layout', lines: 15120, what: s('block, inline, flex, grid, tables, text', 'bloque, inline, flex, grid, tablas, texto') },
  { id: 'browser', lines: 12088, what: s('event loop, navigation, history, workers', 'bucle de eventos, navegación, historial, workers') },
  { id: 'bindings', lines: 10136, what: s('Web IDL bindings between vjs and the DOM', 'bindings Web IDL entre vjs y el DOM') },
  { id: 'vgfx', lines: 8423, what: s('raster, fonts, PNG / GIF / JPEG', 'rasterizado, fuentes, PNG / GIF / JPEG') },
  { id: 'vnet', lines: 8398, what: s('HTTP/1.1, TLS 1.3, X.509, gzip, Brotli', 'HTTP/1.1, TLS 1.3, X.509, gzip, Brotli') },
  { id: 'dom', lines: 8158, what: s('the tree, events, ranges', 'el árbol, eventos, rangos') },
  { id: 'fetch', lines: 5821, what: s('fetch, XHR, cookies', 'fetch, XHR, cookies') },
  { id: 'html', lines: 5280, what: s('the standard HTML parser', 'el parser HTML del estándar') },
  { id: 'webdriver', lines: 3949, what: s('the server the official harness drives', 'el servidor que maneja el arnés oficial') },
  { id: 'paint', lines: 3698, what: s('display list to pixels', 'lista de pintado a píxeles') },
];

/* -------------------------------------------------------------------- *
 * CommitProof — README.md, “Results: K7's matrix on the real build”
 * (evidence/K7/results.json), Multigres e3cbdbb.
 * -------------------------------------------------------------------- */
export const COMMITPROOF_TOTAL = { valid: 130, fail: 19, pass: 111, findings: 14, lostAcked: 0 };

export const COMMITPROOF_CELLS: { cell: string; campaign: string; profile: string; valid: number; failing: number; okWrites: number; what: string }[] = [
  { cell: 'V1', campaign: 'C1', profile: 'baseline', valid: 10, failing: 0, okWrites: 102620, what: 'none' },
  { cell: 'V1', campaign: 'C2', profile: 'baseline', valid: 10, failing: 4, okWrites: 54075, what: 'G-nonadjacent · G-single · G2-item · incompatible-order · non-linearizable' },
  { cell: 'V1', campaign: 'C3', profile: 'baseline', valid: 10, failing: 0, okWrites: 93713, what: 'none' },
  { cell: 'V1', campaign: 'C4', profile: 'baseline', valid: 10, failing: 0, okWrites: 81378, what: 'none' },
  { cell: 'V1', campaign: 'C5', profile: 'baseline', valid: 10, failing: 0, okWrites: 47945, what: 'none' },
  { cell: 'V1', campaign: 'C6', profile: 'baseline', valid: 10, failing: 0, okWrites: 75680, what: 'none' },
  { cell: 'V1', campaign: 'C7', profile: 'baseline', valid: 10, failing: 0, okWrites: 35100, what: 'none' },
  { cell: 'V1', campaign: 'C9', profile: 'baseline', valid: 10, failing: 10, okWrites: 28092, what: 'notify-not-resumed' },
  { cell: 'V1', campaign: 'C10', profile: 'baseline', valid: 10, failing: 0, okWrites: 57949, what: 'none' },
  { cell: 'V1', campaign: 'C12', profile: 'baseline', valid: 10, failing: 0, okWrites: 107917, what: 'none' },
  { cell: 'V2', campaign: 'C1', profile: 'slotless', valid: 5, failing: 0, okWrites: 52879, what: 'none' },
  { cell: 'V2', campaign: 'C2', profile: 'slotless', valid: 5, failing: 2, okWrites: 30088, what: 'incompatible-order · non-linearizable' },
  { cell: 'V2', campaign: 'C4', profile: 'slotless', valid: 5, failing: 0, okWrites: 40757, what: 'none' },
  { cell: 'V3', campaign: 'C8', profile: 'buffered', valid: 10, failing: 3, okWrites: 88780, what: 'planned-failover-error' },
  { cell: 'V5', campaign: 'C11', profile: 'baseline', valid: 5, failing: 0, okWrites: 17669, what: 'none' },
];

/** The 14 finding packages (findings/), by guarantee and origin. */
export const COMMITPROOF_FINDINGS: { guarantee: string; n: number; origin: 'POSTGRES_INHERITED' | 'MULTIGRES' | 'UNDETERMINED'; known: boolean }[] = [
  { guarantee: 'G2b', n: 4, origin: 'POSTGRES_INHERITED', known: false },
  { guarantee: 'G6', n: 2, origin: 'POSTGRES_INHERITED', known: false },
  { guarantee: 'G5', n: 1, origin: 'UNDETERMINED', known: false },
  { guarantee: 'G8', n: 3, origin: 'MULTIGRES', known: false },
  { guarantee: 'G10', n: 3, origin: 'MULTIGRES', known: true },
  { guarantee: 'G12', n: 1, origin: 'MULTIGRES', known: false },
];

/** Mutants detected by their directed cells (README, “Mutants and the real build”). */
export const COMMITPROOF_MUTANTS: { id: string; name: string; mutant: string; real: string }[] = [
  { id: 'M1', name: 'sync-standby-cleared', mutant: '5/5', real: '3/5' },
  { id: 'M2', name: 'cohort-add-local-view', mutant: '4/5', real: '0/5' },
  { id: 'M3', name: 'gateway-retry-any', mutant: '4/5', real: '0/5' },
  { id: 'M4', name: 'guard-removed', mutant: '5/5', real: '0/5' },
  { id: 'M5', name: 'standby-slots-cleared', mutant: '5/5', real: '0/5' },
];

/* -------------------------------------------------------------------- *
 * bitacora — results/c21.json, results/c06.json, results/c06-aa68e3d.json.
 * -------------------------------------------------------------------- */
export const BITACORA_IOPS = {
  reference: 3000,
  phases: [
    { id: 'read', iops: 28500.6826, p99: 0.5274, label: s('random 4 KiB reads', 'lecturas aleatorias de 4 KiB') },
    { id: 'write', iops: 11348.1566, p99: 9.2735, label: s('random 4 KiB writes', 'escrituras aleatorias de 4 KiB') },
    { id: 'gc', iops: 7425.4635, p99: 22.0662, label: s('overwrites with the GC running', 'sobrescrituras con el GC corriendo') },
  ],
};

export const BITACORA_WA: { load: T; before: number; after: number; threshold: number }[] = [
  { load: s('hot/cold (20% of blocks get 80%)', 'caliente/fría (20 % de los bloques recibe 80 %)'), before: 3.9964, after: 2.4526, threshold: 2.5 },
  { load: s('uniform', 'uniforme'), before: 4.8663, after: 2.9135, threshold: 3.5 },
];

/* -------------------------------------------------------------------- *
 * mta-proof — README.md, “Resultados finales (versión 1.0.0)”, and the
 * backoff_expiry run of 2026-12-03 (out/runs/backoff-1/events.jsonl).
 * -------------------------------------------------------------------- */
export const MTA_CAMPAIGN = { accepted: 10000, kills: 30, killsPost250: 5, lost: 0, duplicates: 19, idempotentResends: 100, conflicts: 50 };

/** Seconds after acceptance at which each attempt of m00000001 started (451 4.3.0 every time). */
export const MTA_BACKOFF = [
  0, 1800, 5400, 12600, 23400, 34200, 45000, 55800, 66600, 77400, 88200, 99000, 109800, 120600, 131400, 142200, 153000, 163800, 174600, 185400, 196200,
  207000, 217800, 228600, 239400, 250200, 261000, 271800, 282600, 293400, 304200, 315000, 325800, 336600, 347400, 358200, 369000, 379800, 390600, 401400,
  412200, 423000,
];

/** Each of the six mutants of the contract and the properties that fell (README, mutation_detection). */
export const MTA_MUTANTS: { id: string; falls: string[] }[] = [
  { id: 'mut_no_backoff', falls: ['backoff_expiry'] },
  { id: 'mut_retry_permanent', falls: ['outbound_auth', 'tenant_pause'] },
  { id: 'mut_ignore_conn_limit', falls: ['receiver_limits'] },
  { id: 'mut_ack_before_persist', falls: ['no_loss', 'idempotency'] },
  { id: 'mut_shared_queue', falls: ['destination_isolation', 'tenant_pause'] },
  { id: 'mut_exceed_warmup', falls: ['ip_warmup'] },
];

export const MTA_PROPERTIES = [
  'no_loss', 'bounded_duplicates', 'idempotency', 'receiver_limits', 'backoff_expiry', 'classification', 'dns_mx', 'determinism', 'resources', 'profile_sources',
  'ip_warmup', 'tenant_pause', 'destination_isolation', 'tls_policy', 'outbound_auth', 'rfc5322_format', 'debug_timeline', 'debug_aggregates',
  'mutation_detection', 'external_validation', 'licenses', 'offline',
];

/* -------------------------------------------------------------------- *
 * chispa — README.md, K1 and K3 tables.
 * -------------------------------------------------------------------- */
export const CHISPA_COLD = { plain: 18.0, warm: 3.63, factor: 4.96, restoreMs: 24.887, suiteRssMiB: 319, capMiB: 3072, scripts: 28 };

/* -------------------------------------------------------------------- *
 * sello — `bin/sello trace` (2026-12-03) and norms/clauses.json.
 * -------------------------------------------------------------------- */
export const SELLO_TRACE = { clauses: 1149, applicable: 508, notApplicable: 641, tests: 182 };

export const SELLO_NORMS: { id: string; clauses: number }[] = [
  { id: 'OIDC Core 1.0', clauses: 247 },
  { id: 'SAML core', clauses: 194 },
  { id: 'OAuth 2.1', clauses: 188 },
  { id: 'SAML profiles', clauses: 161 },
  { id: 'RFC 6749', clauses: 123 },
  { id: 'SAML bindings', clauses: 90 },
  { id: 'RFC 9700', clauses: 63 },
  { id: 'RFC 7515', clauses: 48 },
  { id: 'RFC 7519', clauses: 24 },
  { id: 'RFC 7636', clauses: 11 },
];

/** Published advisories sello reproduces on the vulnerable and the fixed release (README, K1 and K2). */
export const SELLO_ADVISORIES: { id: string; vulnerable: string; fixed: string; what: T; observed: T }[] = [
  {
    id: 'GHSA-3529-5m8x-rpv3',
    vulnerable: 'v2.163.0',
    fixed: 'v2.163.1',
    what: s('Email link poisoning through forwarded host headers', 'Envenenamiento de enlaces de correo con cabeceras de host reenviado'),
    observed: s('The attacker’s host appears in the raw email only on the vulnerable release.', 'El host del atacante aparece en el correo crudo solo en la versión vulnerable.'),
  },
  {
    id: 'ANT-2026-CGR7Y3J8',
    vulnerable: 'v2.193.0',
    fixed: 'v2.193.1',
    what: s('OAuth authorization code single use not enforced atomically', 'Uso único del código de autorización OAuth no aplicado de forma atómica'),
    observed: s('One attempt got 10 successful redemptions of the same code; after the fix, each of 20 attempts got exactly one.', 'Un intento obtuvo 10 canjes exitosos del mismo código; tras la corrección, cada uno de 20 intentos obtuvo exactamente uno.'),
  },
  {
    id: 'GHSA-v36f-qvww-8w8m',
    vulnerable: 'v2.184.0',
    fixed: 'v2.185.0',
    what: s('Sessions from ID tokens of an attacker-controlled issuer', 'Sesiones a partir de ID tokens de un emisor controlado por el atacante'),
    observed: s('The attacker’s ID token got a session (200) on the vulnerable release and 400 on the fixed one.', 'El ID token del atacante obtuvo una sesión (200) en la versión vulnerable y 400 en la corregida.'),
  },
];

/* -------------------------------------------------------------------- *
 * paridad — README.md, K1–K3 tables.
 * -------------------------------------------------------------------- */
export const PARIDAD = { operations: 144, surfaces: 5, contractPairs: 117, semverPairs: 58, keyLeaks: 0, outputs: 10809, prismRequests: 720, docExamples: 576 };

/* -------------------------------------------------------------------- *
 * Andén — README.md, C13 and C26 (versioned run of 2026-11-08), and the
 * C12 run of 2026-12-03 (relaunch route, medians of 100 wakes).
 * -------------------------------------------------------------------- */
export const ANDEN_ROUTES: { id: string; p50: number; p90: number; p99: number; max: number; own: boolean }[] = [
  { id: 'criu-restore', p50: 16.6, p90: 17.0, p99: 17.6, max: 19.7, own: false },
  { id: 'anden-restore', p50: 35.3, p90: 43.3, p99: 58.1, max: 69.1, own: true },
  { id: 'runc', p50: 38.0, p90: 43.5, p99: 84.2, max: 86.3, own: false },
  { id: 'anden-relaunch', p50: 54.6, p90: 63.5, p99: 74.8, max: 75.4, own: true },
  { id: 'crun', p50: 88.0, p90: 109.1, p99: 116.0, max: 121.3, own: false },
];

export const ANDEN_PHASES = {
  client: 49.55,
  phases: [
    { id: 'detection', ms: 0.025 },
    { id: 'placement', ms: 0.792 },
    { id: 'rootfs', ms: 0.492 },
    { id: 'network', ms: 22.709 },
    { id: 'start', ms: 6.33 },
    { id: 'readiness', ms: 17.809 },
    { id: 'first_byte', ms: 0.457 },
  ],
};

/** C26: sleeping services, p99 of 50 wakes, memory per sleeper. */
export const ANDEN_DENSITY: { asleep: number; p99: number; kib: number }[] = [
  { asleep: 10, p99: 520.8, kib: 4048.4 },
  { asleep: 50, p99: 537.1, kib: 955.1 },
  { asleep: 100, p99: 593.5, kib: 492.0 },
  { asleep: 250, p99: 584.3, kib: 274.2 },
  { asleep: 500, p99: 414.5, kib: 155.4 },
  { asleep: 1000, p99: 433.0, kib: 112.4 },
];

/* -------------------------------------------------------------------- *
 * calco — README.md, K3 “Rendimiento” (build/bench/results.json).
 * -------------------------------------------------------------------- */
export const CALCO_BENCH: { id: string; native: number; qemu: number; calco: number }[] = [
  { id: 'sqlite', native: 6.3511, qemu: 17.4328, calco: 8.6286 },
  { id: 'lua', native: 2.0465, qemu: 21.2298, calco: 4.7302 },
  { id: 'tcc', native: 0.0363, qemu: 0.3092, calco: 0.0978 },
  { id: 'gzip', native: 0.5464, qemu: 1.7675, calco: 0.658 },
  { id: 'sha512-sse', native: 0.0007, qemu: 0.0158, calco: 0.0044 },
];
export const CALCO_GEOMEAN = { qemu: 0.3241, native: 2.2636 };

/* -------------------------------------------------------------------- *
 * veta — README.md (K1–K3 closures) and the EXPLAIN ANALYZE of the
 * 2026-12-03 demo (src/data/runs.ts).
 * -------------------------------------------------------------------- */
export const VETA_CHECKS: { id: string; result: string; against: string }[] = [
  { id: 'ClickBench', result: '43/43', against: 'DuckDB 2.0.0' },
  { id: 'ClickBench', result: '43/43', against: 'ClickHouse 26.8.34.13' },
  { id: 'TPC-H SF1', result: '22/22', against: 'tpch_answers()' },
  { id: 'TPC-H SF10', result: '22/22', against: 'DuckDB 2.0.0' },
  { id: 'TLP', result: '1000 · 0 diff', against: 'ternary logic partitioning' },
  { id: 'optimizer on/off', result: '1065 · 0 diff', against: 'same query, no optimizer' },
  { id: 'crash-merge', result: '≥ 100 kill -9', against: 'recover' },
  { id: 'crash-insert', result: '≥ 100 kill -9', against: 'recover' },
];

export const VETA_PLAN: { op: string; est: number; actual: number; note?: string }[] = [
  { op: 'Project', est: 5.003054243615123, actual: 5 },
  { op: 'HashAggregate', est: 5.003054243615123, actual: 5 },
  { op: 'Filter', est: 20019.53125, actual: 20001, note: 'visits.id >= 100000 AND visits.id <= 120000' },
  { op: 'Scan', est: 1000000, actual: 24576, note: 'visits' },
];

export const VETA_COMPRESSOR = { vlz: 6.509, lz4: 5.008, vlzMBs: 4091.855, lz4MBs: 5523.429 };

/* -------------------------------------------------------------------- *
 * oteadero — scripts/crit_*.py runs of 2026-12-03 (src/data/runs.ts).
 * -------------------------------------------------------------------- */
export const OTEADERO = { windows: 271733, recoveryWindows: 268807, truncated: 8917, quantiles: 25704, maxRelError: 0.00989999, bound: 0.01, seeds: 200, mutants: 8 };

/* -------------------------------------------------------------------- *
 * malla-wg — matrix/theory.json (group `pair`, lower triangle in this
 * order; D = direct, R = relay) and matrix/findings.json.
 * -------------------------------------------------------------------- */
export const MALLA_NAT_TYPES = ['none', 'EIM-EIF', 'EIM-ADF', 'EIM-APDF', 'ADM-EIF', 'ADM-ADF', 'ADM-APDF', 'APDM-EIF', 'APDM-ADF', 'APDM-APDF'];
export const MALLA_PAIR = ['D', 'DD', 'DDD', 'DDDD', 'DDDRD', 'DDDRDR', 'DDDRRRR', 'DDDRDDRD', 'DDDRDRRDR', 'DDDRRRRRRR'];
export const MALLA_GROUPS: { id: string; cells: number; direct: number }[] = [
  { id: 'pair', cells: 55, direct: 35 },
  { id: 'hairpin', cells: 18, direct: 5 },
  { id: 'cgnat', cells: 80, direct: 61 },
  { id: 'cgnat_same', cells: 32, direct: 9 },
];
/** Cells where an oracle disagreed with the theory (matrix/findings.json on main). */
export const MALLA_FINDINGS: { group: string; a: string; b: string; oracle: 'sim' | 'linux'; observed: 'direct' | 'relay' }[] = [
  { group: 'pair', a: 'APDM-EIF', b: 'APDM-ADF', oracle: 'sim', observed: 'relay' },
  { group: 'pair', a: 'APDM-EIF', b: 'APDM-EIF', oracle: 'sim', observed: 'relay' },
  { group: 'pair', a: 'EIM-APDF', b: 'APDM-EIF', oracle: 'linux', observed: 'direct' },
  { group: 'pair', a: 'APDM-EIF', b: 'APDM-APDF', oracle: 'linux', observed: 'direct' },
];

/* -------------------------------------------------------------------- *
 * Thalyx-Kernel — branch k7, README.md “K7 results” (not merged to main).
 * Native ÷ Linux without mitigations, baseline → K7.
 * -------------------------------------------------------------------- */
export const KERNEL_K7: { id: T; before: number; after: number }[] = [
  { id: s('IPC call, 0 bytes', 'Llamada IPC, 0 bytes'), before: 0.325, after: 0.283 },
  { id: s('seal 16 pages', 'sellar 16 páginas'), before: 0.476, after: 0.175 },
  { id: s('map 1 page', 'mapear 1 página'), before: 1.05, after: 0.599 },
  { id: s('map 64 pages', 'mapear 64 páginas'), before: 0.257, after: 0.201 },
  { id: s('wake a thread', 'despertar un hilo'), before: 0.452, after: 0.407 },
  { id: s('close a unit of work', 'cerrar una unidad de trabajo'), before: 0.278, after: 0.222 },
  { id: s('engine inference', 'inferencia del motor'), before: 1.097, after: 1.044 },
  { id: s('capability derivation', 'derivación de capacidad'), before: 3.14, after: 3.07 },
];
