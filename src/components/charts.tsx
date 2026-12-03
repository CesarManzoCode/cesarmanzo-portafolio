/* ==================================================================== *
 * Charts, diagrams and terminals for the December 2026 additions.
 *
 * Same rules as viz.tsx: every mark is a value from src/data/evidence.ts
 * (copied from the project’s repository) or a transcript from
 * src/data/runs.ts (its own commands, run on 2026-12-03). Diagrams draw
 * the structure the repository documents, nothing more. One motion per
 * chart, none under reduced motion.
 * ==================================================================== */
import type { CSSProperties, ReactNode } from 'react';
import {
  ANDEN_DENSITY,
  ANDEN_PHASES,
  ANDEN_ROUTES,
  BITACORA_IOPS,
  BITACORA_WA,
  CALCO_BENCH,
  CALCO_GEOMEAN,
  CHISPA_COLD,
  COMMITPROOF_CELLS,
  COMMITPROOF_FINDINGS,
  COMMITPROOF_MUTANTS,
  COMMITPROOF_TOTAL,
  KERNEL_K7,
  MALLA_FINDINGS,
  MALLA_GROUPS,
  MALLA_NAT_TYPES,
  MALLA_PAIR,
  MTA_BACKOFF,
  MTA_CAMPAIGN,
  MTA_MUTANTS,
  MTA_PROPERTIES,
  OTEADERO,
  PARIDAD,
  SELLO_ADVISORIES,
  SELLO_NORMS,
  SELLO_TRACE,
  VETA_CHECKS,
  VETA_COMPRESSOR,
  VETA_PLAN,
  VIDRIO_PARTS,
  VIDRIO_TEST262,
  VIDRIO_TOTAL,
  VIDRIO_WPT,
} from '../data/evidence';
import type { T } from '../data/projects';
import { RUNS, type Run } from '../data/runs';
import { useI18n } from '../i18n/context';
import { useInView } from './primitives';

const s = (en: string, es: string): T => ({ en, es });
const fmt = (n: number, lang: string, d = 0) =>
  n.toLocaleString(lang === 'es' ? 'es-MX' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

function Source({ children }: { children: string }) {
  return <p className="mono mt-4 text-[0.68rem] leading-relaxed fg-3">{children}</p>;
}

function Legend({ items }: { items: { swatch: CSSProperties; label: string }[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.74rem] fg-2">
      {items.map((it) => (
        <span key={it.label} className="flex items-center gap-2">
          <i className="block h-3 w-4 shrink-0" style={it.swatch} />
          {it.label}
        </span>
      ))}
    </div>
  );
}

const grow = (seen: boolean, delay: number): CSSProperties => ({
  transform: seen ? 'scaleX(1)' : 'scaleX(0)',
  transformOrigin: 'left',
  transition: `transform .9s cubic-bezier(.22,1,.36,1) ${delay}ms`,
});

/* ==================================================================== *
 * Terminal — a run, verbatim. Prompt lines carry the accent.
 * ==================================================================== */
export function Terminal({ run, className = '', max, focusable = true }: { run: Run; className?: string; max?: number; focusable?: boolean }) {
  const { t, c } = useI18n();
  const lines = run.text.split('\n');
  const shown = max && lines.length > max ? lines.slice(0, max) : lines;
  return (
    <figure className={className}>
      <div className="term">
        <div className="term-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{run.slug}</span>
        </div>
        <pre className="term-body" tabIndex={focusable ? 0 : undefined} aria-label={t(run.title)}>
          {shown.map((ln, i) => (
            <span key={i} className={ln.startsWith('$ ') ? 'term-cmd' : undefined}>
              {ln.startsWith('$ ') ? (
                <>
                  <b aria-hidden="true">$ </b>
                  {ln.slice(2)}
                </>
              ) : (
                ln
              )}
              {'\n'}
            </span>
          ))}
          {shown.length < lines.length && <span className="fg-3">{`… ${lines.length - shown.length} ${t(s('more lines', 'líneas más'))}\n`}</span>}
        </pre>
      </div>
      <figcaption className="caption">
        <span className="mono mr-2 fg-3">{run.date}</span>
        {t(run.title)}. {run.note ? t(run.note) : ''} <span className="fg-3">{c.room.verbatim}</span>
      </figcaption>
    </figure>
  );
}

export function TerminalFor({ id, className, max, focusable }: { id: string; className?: string; max?: number; focusable?: boolean }) {
  const run = RUNS.find((r) => r.id === id);
  if (!run) throw new Error(`run not found: ${id}`);
  return <Terminal run={run} className={className} max={max} focusable={focusable} />;
}

/* ==================================================================== *
 * Flow — a documented pipeline drawn as boxes and arrows. Horizontal on
 * a wide screen, vertical on a phone.
 * ==================================================================== */
export type FlowNode = { id: string; label: T; sub?: T; strong?: boolean };

export function Flow({ nodes, branches, label }: { nodes: FlowNode[]; branches?: { from: string; items: T[]; label?: T }; label: T }) {
  const { t } = useI18n();
  const [ref, seen] = useInView<HTMLOListElement>();
  return (
    <div>
      <ol ref={ref} className="flow" aria-label={t(label)}>
        {nodes.map((n, i) => (
          <li
            key={n.id}
            className={`flow-node ${n.strong ? 'flow-strong' : ''}`}
            style={{ opacity: seen ? 1 : 0, transform: seen ? 'none' : 'translateY(8px)', transition: `opacity .5s ease ${i * 110}ms, transform .6s ease ${i * 110}ms` }}
          >
            <span className="mono flow-id">{n.id}</span>
            <span className="flow-label">{t(n.label)}</span>
            {n.sub && <span className="flow-sub">{t(n.sub)}</span>}
            {branches && branches.from === n.id && (
              <ul className="flow-branches">
                {branches.label && <li className="label fg-3">{t(branches.label)}</li>}
                {branches.items.map((b) => (
                  <li key={b.en} className="mono">
                    ↳ {t(b)}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ==================================================================== *
 * vidrio
 * ==================================================================== */
export function WptChart({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const lo = 0.6;
  const hi = 1.1;
  const x = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const rows = compact ? VIDRIO_WPT.filter((r) => r.dir.startsWith('css/css-') || r.dir === 'css/selectors').slice(0, 10) : VIDRIO_WPT;
  return (
    <div ref={ref}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <p className="label fg-2">{t(s('web-platform-tests · R(D) against Firefox, per directory', 'web-platform-tests · R(D) contra Firefox, por directorio'))}</p>
        <p className="mono text-[0.7rem] fg-3">
          R(total) {fmt(VIDRIO_TOTAL.r, lang, 4)} · Servo {fmt(VIDRIO_TOTAL.rServo, lang, 4)}
        </p>
      </div>
      <div className="mt-4 grid gap-[5px]" role="table" aria-label={t(s('R(D) of vidrio and of Servo for each directory', 'R(D) de vidrio y de Servo por directorio'))}>
        {rows.map((r, i) => {
          const ahead = r.r >= r.servo;
          return (
            <div key={r.dir} role="row" className="grid grid-cols-[minmax(0,11.5rem)_1fr] items-center gap-3 max-sm:grid-cols-[minmax(0,7.5rem)_1fr]">
              <span role="rowheader" className="mono truncate text-[0.66rem] fg-2" title={r.dir}>
                {r.dir.replace(/^css\//, '').replace(/^html\//, 'html/')}
              </span>
              <span role="cell" className="relative block h-[14px]" aria-label={`vidrio ${r.r} · Servo ${r.servo}`}>
                <span className="absolute inset-y-[6px] left-0 right-0 bg-[var(--line)]" />
                <span className="absolute top-0 h-full w-px bg-[var(--fg-3)]" style={{ left: x(1) }} />
                <span
                  className="absolute top-[5px] h-[4px]"
                  style={{
                    left: x(Math.min(r.r, r.servo)),
                    width: `${(Math.abs(r.r - r.servo) / (hi - lo)) * 100}%`,
                    background: ahead ? 'var(--accent)' : 'var(--warn)',
                    opacity: seen ? 0.55 : 0,
                    transition: `opacity .4s ease ${300 + i * 25}ms`,
                  }}
                />
                <span className="absolute top-[1px] h-3 w-[2px] bg-[var(--fg)]" style={{ left: x(r.servo) }} />
                <span
                  className="absolute top-[2px] h-[10px] w-[10px] -translate-x-1/2 rounded-full"
                  style={{ left: seen ? x(r.r) : x(lo), background: ahead ? 'var(--accent)' : 'var(--warn)', transition: `left .9s cubic-bezier(.22,1,.36,1) ${i * 25}ms` }}
                />
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-2 grid grid-cols-[minmax(0,11.5rem)_1fr] gap-3 max-sm:grid-cols-[minmax(0,7.5rem)_1fr]" aria-hidden="true">
        <span />
        <span className="mono relative block h-4 text-[0.62rem] fg-3">
          {[0.6, 0.7, 0.8, 0.9, 1.0, 1.1].map((v) => (
            <span key={v} className="absolute -translate-x-1/2" style={{ left: x(v) }}>
              {v.toFixed(1)}
            </span>
          ))}
        </span>
      </div>
      <Legend
        items={[
          { swatch: { background: 'var(--accent)', borderRadius: 9 }, label: t(s('vidrio, at or above Servo', 'vidrio, igual o arriba de Servo')) },
          { swatch: { background: 'var(--warn)', borderRadius: 9 }, label: t(s('vidrio, below Servo', 'vidrio, debajo de Servo')) },
          { swatch: { background: 'var(--fg)', width: 2 }, label: t(s('Servo’s R(D)', 'R(D) de Servo')) },
        ]}
      />
      <Source>{`vidrio · README.md · bench/results/ratio.json · 2026-12-02${compact ? ' · CSS rows only' : ''}`}</Source>
    </div>
  );
}

export function Test262Chart() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const max = Math.max(...VIDRIO_TEST262.map((a) => a.total - a.boa));
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('test262 · scenarios not passed (fewer is better)', 'test262 · escenarios no pasados (menos es mejor)'))}</p>
      <div className="mt-5 grid gap-5">
        {VIDRIO_TEST262.map((a, i) => (
          <div key={a.area}>
            <p className="mono text-[0.72rem] fg-2">
              {a.area} <span className="fg-3">· {fmt(a.total, lang)}</span>
            </p>
            {[
              { who: 'vjs', miss: a.total - a.vjs, color: 'var(--accent)' },
              { who: 'Boa 0.22.0', miss: a.total - a.boa, color: 'var(--fg-3)' },
            ].map((b, k) => (
              <div key={b.who} className="mt-1.5 grid grid-cols-[5.5rem_1fr_3.5rem] items-center gap-3 text-[0.74rem]">
                <span className="fg-2">{b.who}</span>
                <span className="block h-2.5 bg-[var(--bg-2)]">
                  <span className="block h-full" style={{ width: `${Math.max(0.6, (b.miss / max) * 100)}%`, background: b.color, ...grow(seen, i * 150 + k * 80) }} />
                </span>
                <span className="mono text-right">{fmt(b.miss, lang)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 text-[0.8rem] leading-relaxed fg-2">
        {t(
          s(
            `vjs misses 28 of 92,012; Boa misses 1,414. Same runner, same 17 proposal features excluded for both.`,
            `vjs falla 28 de 92,012; Boa falla 1,414. Mismo corredor, las mismas 17 features en propuesta excluidas para los dos.`,
          ),
        )}
      </p>
      <Source>vidrio · README.md · bench/results/test262/vjs/c4269d58d363ddab.json</Source>
    </div>
  );
}

/** The four crates and how they depend on each other, sized by their own source lines. */
export function VidrioMap() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const total = VIDRIO_PARTS.reduce((a, p) => a + p.lines, 0);
  return (
    <div ref={ref}>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch">
        <div className="crate">
          <p className="mono accent">vnet</p>
          <p className="crate-sub">{t(s('HTTP/1.1 · TLS 1.3 · X.509 · gzip · Brotli', 'HTTP/1.1 · TLS 1.3 · X.509 · gzip · Brotli'))}</p>
          <p className="crate-dep mono">{t(s('no dependencies', 'sin dependencias'))}</p>
        </div>
        <span className="crate-arrow" aria-hidden="true">←</span>
        <div className="crate">
          <p className="mono accent">vgfx</p>
          <p className="crate-sub">{t(s('raster · fonts · PNG / GIF / JPEG', 'rasterizado · fuentes · PNG / GIF / JPEG'))}</p>
          <p className="crate-dep mono">→ vnet</p>
        </div>
        <span className="crate-arrow" aria-hidden="true">←</span>
        <div className="crate crate-main">
          <p className="mono accent">vidrio</p>
          <p className="crate-sub">{t(s('HTML · DOM · CSS · layout · paint · event loop · WebDriver', 'HTML · DOM · CSS · layout · pintado · bucle de eventos · WebDriver'))}</p>
          <p className="crate-dep mono">→ vgfx · vnet · vjs</p>
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <span className="max-sm:hidden" />
        <span className="max-sm:hidden" />
        <span className="max-sm:hidden" />
        <span className="max-sm:hidden" />
        <div className="crate">
          <p className="mono accent">vjs ↑</p>
          <p className="crate-sub">{t(s('JavaScript engine · standalone shell for test262', 'motor de JavaScript · shell independiente para test262'))}</p>
          <p className="crate-dep mono">{t(s('no dependencies', 'sin dependencias'))}</p>
        </div>
      </div>
      <p className="label mt-10 fg-2">{t(s('Where the lines are · non-empty source lines', 'Dónde están las líneas · líneas de código no vacías'))}</p>
      <div className="mt-3 flex h-10 w-full overflow-hidden" role="img" aria-label={VIDRIO_PARTS.map((p) => `${p.id} ${p.lines}`).join(', ')}>
        {VIDRIO_PARTS.map((p, i) => (
          <span
            key={p.id}
            className="block h-full border-r border-[var(--bg)]"
            title={`${p.id} · ${fmt(p.lines, lang)}`}
            style={{
              width: `${(p.lines / total) * 100}%`,
              background: i === 0 ? 'var(--accent)' : `color-mix(in srgb, var(--fg) ${70 - i * 4}%, transparent)`,
              opacity: seen ? 1 : 0,
              transition: `opacity .4s ease ${i * 60}ms`,
            }}
          />
        ))}
      </div>
      <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-[0.76rem] sm:grid-cols-2">
        {VIDRIO_PARTS.map((p) => (
          <li key={p.id} className="flex items-baseline gap-2">
            <span className="mono w-[4.6rem] shrink-0 fg">{p.id}</span>
            <span className="mono w-[4.2rem] shrink-0 text-right fg-3">{fmt(p.lines, lang)}</span>
            <span className="min-w-0 fg-2">{t(p.what)}</span>
          </li>
        ))}
      </ul>
      <Source>{t(s('Counted on main, 2026-12-03 · generated tables and tests excluded', 'Contadas en main, 2026-12-03 · sin tablas generadas ni pruebas'))}</Source>
    </div>
  );
}

/* ==================================================================== *
 * CommitProof
 * ==================================================================== */
export function CampaignCells() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  let k = 0;
  return (
    <div ref={ref}>
      <div className="flex flex-wrap items-end gap-x-10 gap-y-3">
        <p>
          <span className="num block text-[3rem]">{COMMITPROOF_TOTAL.valid}</span>
          <span className="label fg-2">{t(s('valid runs', 'corridas válidas'))}</span>
        </p>
        <p>
          <span className="num block text-[3rem]" style={{ color: 'var(--warn)' }}>
            {COMMITPROOF_TOTAL.fail}
          </span>
          <span className="label fg-2">FAIL</span>
        </p>
        <p>
          <span className="num block text-[3rem] accent">{COMMITPROOF_TOTAL.lostAcked}</span>
          <span className="label fg-2">{t(s('acknowledged writes lost', 'escrituras reconocidas perdidas'))}</span>
        </p>
      </div>
      <div className="mt-6 grid gap-1.5">
        {COMMITPROOF_CELLS.map((c) => (
          <div key={c.campaign + c.profile} className="grid grid-cols-[5.6rem_auto_1fr] items-center gap-3 max-sm:grid-cols-[4.6rem_1fr]">
            <span className="mono text-[0.68rem] fg-2">
              {c.campaign} <span className="fg-3">{c.profile === 'baseline' ? '' : c.profile}</span>
            </span>
            <span className="flex gap-[3px]" aria-label={`${c.valid} valid, ${c.failing} FAIL`}>
              {Array.from({ length: c.valid }, (_, i) => {
                const fail = i < c.failing;
                const idx = k++;
                return (
                  <i
                    key={i}
                    className="block h-[13px] w-[13px]"
                    style={{
                      background: fail ? 'var(--warn)' : 'var(--ok)',
                      opacity: seen ? 1 : 0.1,
                      transition: `opacity .25s ease ${idx * 9}ms`,
                    }}
                  />
                );
              })}
            </span>
            <span className="mono truncate text-[0.64rem] fg-3 max-sm:col-span-2 max-sm:-mt-1">
              {fmt(c.okWrites, lang)} ok · {c.what === 'none' ? t(s('no violation', 'sin violación')) : c.what}
            </span>
          </div>
        ))}
      </div>
      <Legend
        items={[
          { swatch: { background: 'var(--ok)' }, label: t(s('valid run, PASS', 'corrida válida, PASS')) },
          { swatch: { background: 'var(--warn)' }, label: t(s('valid run, FAIL', 'corrida válida, FAIL')) },
        ]}
      />
      <Source>commitproof · README.md · evidence/K7/results.json · Multigres e3cbdbb</Source>
    </div>
  );
}

const ORIGIN: Record<string, T> = {
  POSTGRES_INHERITED: s('inherited from PostgreSQL', 'heredado de PostgreSQL'),
  MULTIGRES: s('Multigres', 'Multigres'),
  UNDETERMINED: s('undetermined', 'indeterminado'),
};

export function FindingsBoard() {
  const { t } = useI18n();
  return (
    <div>
      <p className="label fg-2">{t(s('14 finding packages · by guarantee', '14 paquetes de hallazgos · por garantía'))}</p>
      <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {COMMITPROOF_FINDINGS.map((f) => (
          <li key={f.guarantee} className="ticket !p-4">
            <p className="flex items-baseline justify-between">
              <span className="num text-[1.9rem]">{f.guarantee}</span>
              <span className="flex gap-[3px]" aria-label={`${f.n}`}>
                {Array.from({ length: f.n }, (_, i) => (
                  <i key={i} className="block h-3 w-3" style={{ background: f.origin === 'MULTIGRES' ? 'var(--accent)' : f.origin === 'POSTGRES_INHERITED' ? 'var(--warn)' : 'var(--fg-3)' }} />
                ))}
              </span>
            </p>
            <p className="mt-2 text-[0.74rem] leading-snug fg-2">
              {t(ORIGIN[f.origin]!)}
              {f.known && <span className="fg-3"> · {t(s('known upstream', 'conocido upstream'))}</span>}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-[0.76rem]">
          <thead>
            <tr className="fg-3">
              <th className="py-1.5 pr-3 font-normal">{t(s('Mutant', 'Mutante'))}</th>
              <th className="py-1.5 pr-3 font-normal">{t(s('mutant build', 'build mutante'))}</th>
              <th className="py-1.5 font-normal">{t(s('real build', 'build real'))}</th>
            </tr>
          </thead>
          <tbody className="mono">
            {COMMITPROOF_MUTANTS.map((m) => (
              <tr key={m.id} className="border-t border-[var(--line)]">
                <td className="py-1.5 pr-3">
                  {m.id} <span className="fg-3">{m.name}</span>
                </td>
                <td className="py-1.5 pr-3" style={{ color: 'var(--warn)' }}>
                  {m.mutant} FAIL
                </td>
                <td className="py-1.5 fg-2">{m.real} FAIL</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Source>commitproof · README.md · findings/ · README-MUTANTS</Source>
    </div>
  );
}

/* ==================================================================== *
 * bitacora
 * ==================================================================== */
export function IopsChart() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const max = 30000;
  const ref3 = (BITACORA_IOPS.reference / max) * 100;
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('IOPS · 30 s per phase · 8 threads · 4 GiB volume, O_DIRECT', 'IOPS · 30 s por fase · 8 hilos · volumen de 4 GiB, O_DIRECT'))}</p>
      <div className="mt-6 grid gap-5">
        {BITACORA_IOPS.phases.map((p, i) => (
          <div key={p.id} className="grid grid-cols-[9.5rem_1fr_5.5rem] items-center gap-0 max-sm:grid-cols-[6rem_1fr_5rem]">
            <span className="pr-3 text-[0.78rem] leading-tight fg-2">{t(p.label)}</span>
            <span className="relative block h-6 bg-[var(--bg-2)]">
              <span className="block h-full" style={{ width: `${(p.iops / max) * 100}%`, background: i === 0 ? 'var(--accent)' : `color-mix(in srgb, var(--accent) ${75 - i * 20}%, var(--fg-3))`, ...grow(seen, i * 160) }} />
              <span className="absolute -inset-y-1.5 w-[2px] bg-[var(--fg)]" style={{ left: `${ref3}%` }} aria-hidden="true" />
            </span>
            <span className="mono pl-3 text-right text-[0.76rem]">{fmt(p.iops, lang, 2)}</span>
          </div>
        ))}
        <p className="text-[0.74rem] leading-snug fg-3">
          <span className="mr-2 inline-block h-3 w-[2px] translate-y-[2px] bg-[var(--fg)]" aria-hidden="true" />
          {t(s('3,000 IOPS: Railway’s published figure — another contract, another machine', '3,000 IOPS: la cifra publicada de Railway — otro contrato, otra máquina'))}
        </p>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[var(--line)] pt-4">
        {BITACORA_IOPS.phases.map((p) => (
          <p key={p.id}>
            <span className="num block text-[1.6rem]">{fmt(p.p99, lang, p.p99 < 1 ? 4 : 2)}</span>
            <span className="text-[0.7rem] leading-snug fg-3">p99 ms · {t(p.label)}</span>
          </p>
        ))}
      </div>
      <Source>bitacora · results/c21.json · AMD Ryzen 5 5600G · commit 187d5ba · 2026-10-25</Source>
    </div>
  );
}

export function WriteAmplification() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const max = 5;
  const x = (v: number) => `${(v / max) * 100}%`;
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('GC write amplification · before and after ADR 0001', 'Amplificación de escritura del GC · antes y después del ADR 0001'))}</p>
      <div className="mt-6 grid gap-7">
        {BITACORA_WA.map((w, i) => (
          <div key={w.load.en}>
            <p className="text-[0.82rem] fg-2">{t(w.load)}</p>
            <div className="relative mt-3 h-8">
              <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--line-2)]" />
              <span className="absolute top-0 h-full w-[2px]" style={{ left: x(w.threshold), background: 'var(--warn)' }} title="threshold" />
              <span className="mono absolute -top-4 -translate-x-1/2 text-[0.6rem]" style={{ left: x(w.threshold), color: 'var(--warn)' }}>
                {t(s('threshold', 'umbral'))} {fmt(w.threshold, lang, 1)}
              </span>
              <span className="absolute top-1/2 h-[3px] -translate-y-1/2" style={{ left: x(w.after), width: `${((w.before - w.after) / max) * 100}%`, background: 'var(--line-2)' }} />
              <span className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--fg-3)] bg-[var(--bg)]" style={{ left: x(w.before) }} />
              <span
                className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ left: seen ? x(w.after) : x(w.before), background: 'var(--accent)', transition: `left 1s cubic-bezier(.22,1,.36,1) ${200 + i * 200}ms` }}
              />
            </div>
            <p className="mono mt-1 text-[0.7rem] fg-3">
              {fmt(w.before, lang, 4)} → <span className="accent">{fmt(w.after, lang, 4)}</span>
            </p>
          </div>
        ))}
      </div>
      <Source>bitacora · results/c06-aa68e3d.json → results/c06.json</Source>
    </div>
  );
}

/* ==================================================================== *
 * mta-proof
 * ==================================================================== */
export function BackoffTimeline() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const end = 432000;
  const W = 900;
  const H = 120;
  const x = (sec: number) => 20 + (sec / end) * (W - 40);
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('One message to a domain that always defers · 42 attempts in 5 days', 'Un mensaje a un dominio que siempre difiere · 42 intentos en 5 días'))}</p>
      <div className="scroll-x mt-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="min-w-[560px] w-full" role="img" aria-label={t(s('Attempts at 0, 30 min, 1.5 h, 3.5 h, 6.5 h, then every 3 h until expiry after 5 days.', 'Intentos a los 0, 30 min, 1.5 h, 3.5 h, 6.5 h, luego cada 3 h hasta expirar a los 5 días.'))}>
          <line x1={20} x2={W - 20} y1={70} y2={70} stroke="var(--line-2)" />
          {[0, 1, 2, 3, 4, 5].map((d) => (
            <g key={d}>
              <line x1={x(d * 86400)} x2={x(d * 86400)} y1={64} y2={76} stroke="var(--fg-3)" />
              <text x={x(d * 86400)} y={96} textAnchor="middle" fontSize="11" fill="var(--fg-3)" fontFamily="var(--font-mono)">
                {t(s(`day ${d}`, `día ${d}`))}
              </text>
            </g>
          ))}
          {MTA_BACKOFF.map((sec, i) => (
            <line
              key={i}
              x1={x(sec)}
              x2={x(sec)}
              y1={i < 5 ? 30 : 44}
              y2={70}
              stroke={i === MTA_BACKOFF.length - 1 ? 'var(--warn)' : 'var(--accent)'}
              strokeWidth={i < 5 ? 2.2 : 1.4}
              style={{ opacity: seen ? 1 : 0, transition: `opacity .2s ease ${i * 35}ms` }}
            />
          ))}
          <text x={x(1800) + 4} y={24} fontSize="10.5" fill="var(--fg-2)" fontFamily="var(--font-mono)">
            +30m +1h +2h +3h
          </text>
          <text x={x(MTA_BACKOFF[MTA_BACKOFF.length - 1]!) - 4} y={38} textAnchor="end" fontSize="10.5" fill="var(--warn)" fontFamily="var(--font-mono)">
            expired → DSN, MAIL FROM:&lt;&gt;
          </text>
          <text x={x(54000)} y={38} fontSize="10.5" fill="var(--fg-3)" fontFamily="var(--font-mono)">
            {t(s('every 3 h, the cap', 'cada 3 h, el tope'))}
          </text>
        </svg>
      </div>
      <p className="mt-2 text-[0.8rem] leading-relaxed fg-2">
        {t(
          s(
            'Every attempt answered 451 4.3.0, classified transient: 1,800 s first, doubling to the 10,800 s cap, until the 432,000 s lifetime. Then a bounce with a null sender, so it cannot loop.',
            'Cada intento recibió 451 4.3.0, clasificado como transitorio: 1,800 s el primero, duplicando hasta el tope de 10,800 s, hasta la vida de 432,000 s. Después un rebote con remitente nulo, para que no pueda ciclar.',
          ),
        )}
      </p>
      <Source>{`mta-proof · out/runs/backoff-1/events.jsonl · m00000001 · run of 2026-12-03 · ${fmt(MTA_BACKOFF.length, lang)} attempts`}</Source>
    </div>
  );
}

export function MutantMatrix() {
  const { t } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('Six mutants × 22 properties · what fell', 'Seis mutantes × 22 propiedades · qué cayó'))}</p>
      <div className="mt-4 grid gap-3">
        {MTA_MUTANTS.map((m, r) => (
          <div key={m.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="mono text-[0.74rem]">{m.id}</span>
              <span className="mono text-[0.66rem]" style={{ color: 'var(--warn)' }}>
                {m.falls.join(' · ')}
              </span>
            </div>
            <div className="mt-1.5 grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${MTA_PROPERTIES.length}, minmax(0, 1fr))` }} aria-hidden="true">
              {MTA_PROPERTIES.map((p, c) => {
                const fell = m.falls.includes(p);
                return (
                  <i
                    key={p}
                    title={p}
                    className="block h-3"
                    style={{
                      background: fell ? 'var(--warn)' : 'var(--line)',
                      opacity: seen ? 1 : 0,
                      transition: `opacity .25s ease ${r * 90 + c * 12}ms`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[0.8rem] leading-relaxed fg-2">
        {t(s('The suite passes only if the original binaries pass and every mutant makes the suite fail.', 'La suite pasa solo si los binarios originales pasan y cada mutante hace fallar la suite.'))}
      </p>
      <Source>mta-proof · README.md · mutation_detection · out/runs/mutation/*/report.json</Source>
    </div>
  );
}

export function KillCampaign() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const { accepted, kills, killsPost250, lost, duplicates } = MTA_CAMPAIGN;
  return (
    <div ref={ref}>
      <div className="flex flex-wrap gap-[4px]" aria-hidden="true">
        {Array.from({ length: kills }, (_, i) => (
          <span
            key={i}
            className="mono flex h-7 w-7 items-center justify-center text-[0.55rem]"
            style={{
              background: i < killsPost250 ? 'var(--warn)' : 'var(--fg)',
              color: 'var(--bg)',
              opacity: seen ? 1 : 0.1,
              transition: `opacity .2s ease ${i * 30}ms`,
            }}
          >
            -9
          </span>
        ))}
      </div>
      <p className="mono mt-2 text-[0.64rem] fg-3">
        {t(s(`${kills} kill -9 of the engine; ${killsPost250} of them after the receiver’s 250 and before the engine recorded it (amber)`, `${kills} kill -9 del motor; ${killsPost250} de ellos después del 250 del receptor y antes de que el motor lo registrara (ámbar)`))}
      </p>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <p>
          <span className="num block text-[2.4rem]">{fmt(accepted, lang)}</span>
          <span className="text-[0.74rem] fg-3">{t(s('accepted', 'aceptados'))}</span>
        </p>
        <p>
          <span className="num block text-[2.4rem] accent">{lost}</span>
          <span className="text-[0.74rem] fg-3">{t(s('lost', 'perdidos'))}</span>
        </p>
        <p>
          <span className="num block text-[2.4rem]">{duplicates}</span>
          <span className="text-[0.74rem] fg-3">{t(s('duplicates, each with a kill in its window', 'duplicados, cada uno con una muerte en su ventana'))}</span>
        </p>
      </div>
      <Source>mta-proof · README.md · out/runs/lab-1/campaign/</Source>
    </div>
  );
}

/* ==================================================================== *
 * chispa
 * ==================================================================== */
export function ColdStart() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const rows = [
    { l: s('isolate, no pool, no snapshot', 'isolate, sin pool ni snapshot'), v: CHISPA_COLD.plain, c: 'var(--fg-3)' },
    { l: s('isolate, pool and snapshot', 'isolate, pool y snapshot'), v: CHISPA_COLD.warm, c: 'var(--accent)' },
    { l: s('microVM restored from snapshot', 'microVM restaurada desde snapshot'), v: CHISPA_COLD.restoreMs, c: 'var(--warn)' },
  ];
  const max = 26;
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('Cold start, ms · median of 20 (isolates) · one restore', 'Arranque en frío, ms · mediana de 20 (isolates) · un restore'))}</p>
      <div className="mt-5 grid gap-4">
        {rows.map((r, i) => (
          <div key={r.l.en}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[0.8rem] fg-2">{t(r.l)}</span>
              <span className="mono text-[0.84rem]">{fmt(r.v, lang, r.v === CHISPA_COLD.restoreMs ? 3 : 2)}</span>
            </div>
            <span className="mt-1.5 block h-3 bg-[var(--bg-2)]">
              <span className="block h-full" style={{ width: `${(r.v / max) * 100}%`, background: r.c, ...grow(seen, i * 160) }} />
            </span>
          </div>
        ))}
      </div>
      <Source>chispa · README.md · K1 (cold_start.py) · K3 (microvm_parity.py)</Source>
    </div>
  );
}

/* ==================================================================== *
 * sello
 * ==================================================================== */
export function ClauseFunnel() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const max = SELLO_NORMS[0]!.clauses;
  const steps = [
    { v: SELLO_TRACE.clauses, l: s('MUST / MUST NOT clauses extracted', 'cláusulas MUST / MUST NOT extraídas') },
    { v: SELLO_TRACE.applicable, l: s('applicable to an auth server like this one', 'aplicables a un servidor de auth como este') },
    { v: SELLO_TRACE.tests, l: s('tests citing them — none uncited, no clause untested', 'pruebas que las citan — ninguna sin cita, ninguna cláusula sin prueba') },
  ];
  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      <div>
        <p className="label fg-2">{t(s('bin/sello trace · 2026-12-03', 'bin/sello trace · 2026-12-03'))}</p>
        <div className="mt-5 grid gap-5">
          {steps.map((st, i) => (
            <div key={i}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="num text-[2.6rem]">{fmt(st.v, lang)}</span>
                <span className="text-right text-[0.78rem] leading-snug fg-2">{t(st.l)}</span>
              </div>
              <span className="mt-1.5 block h-2.5 bg-[var(--bg-2)]">
                <span className="block h-full" style={{ width: `${(st.v / SELLO_TRACE.clauses) * 100}%`, background: i === 0 ? 'var(--fg)' : 'var(--accent)', ...grow(seen, i * 200) }} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="label fg-2">{t(s('Clauses per normative text', 'Cláusulas por texto normativo'))}</p>
        <ul className="mt-5 grid gap-1.5">
          {SELLO_NORMS.map((n, i) => (
            <li key={n.id} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-3 text-[0.74rem]">
              <span className="mono fg-2">{n.id}</span>
              <span className="block h-2 bg-[var(--bg-2)]">
                <span className="block h-full bg-[var(--fg-2)]" style={{ width: `${(n.clauses / max) * 100}%`, ...grow(seen, 300 + i * 50) }} />
              </span>
              <span className="mono text-right fg-2">{n.clauses}</span>
            </li>
          ))}
        </ul>
        <Source>sello · norms/clauses.json · sha256-pinned texts</Source>
      </div>
    </div>
  );
}

export function AdvisoryPairs() {
  const { t } = useI18n();
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {SELLO_ADVISORIES.map((a) => (
        <li key={a.id} className="ticket">
          <p className="mono text-[0.68rem] fg-3">{a.id}</p>
          <p className="mt-3 text-[1.02rem] font-semibold leading-snug">{t(a.what)}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-center">
            <span className="mono border px-2 py-2 text-[0.72rem]" style={{ borderColor: 'var(--warn)', color: 'var(--warn)' }}>
              {a.vulnerable}
              <span className="block text-[0.6rem]">{t(s('observed', 'observado'))}</span>
            </span>
            <span className="mono border px-2 py-2 text-[0.72rem]" style={{ borderColor: 'var(--ok)', color: 'var(--ok)' }}>
              {a.fixed}
              <span className="block text-[0.6rem]">{t(s('absent', 'ausente'))}</span>
            </span>
          </div>
          <p className="body mt-4 text-[0.84rem]">{t(a.observed)}</p>
        </li>
      ))}
    </ol>
  );
}

/* ==================================================================== *
 * paridad
 * ==================================================================== */
export function SurfaceGrid() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const surfaces = ['TypeScript', 'Python', 'Go', 'CLI', 'MCP'];
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('144 operations × 5 surfaces · requests compared, 0 different', '144 operaciones × 5 superficies · peticiones comparadas, 0 distintas'))}</p>
      <div className="mt-4 grid gap-2">
        {surfaces.map((sf, r) => (
          <div key={sf} className="grid grid-cols-[5.6rem_1fr] items-center gap-3">
            <span className="mono text-[0.7rem] fg-2">{sf}</span>
            <span className="grid gap-[1px]" style={{ gridTemplateColumns: `repeat(${PARIDAD.operations}, minmax(0, 1fr))` }} aria-hidden="true">
              {Array.from({ length: PARIDAD.operations }, (_, i) => (
                <i key={i} className="block h-4" style={{ background: 'var(--accent)', opacity: seen ? 0.35 + ((i * 7) % 13) / 26 : 0, transition: `opacity .2s ease ${r * 120 + i * 3}ms` }} />
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { v: fmt(PARIDAD.keyLeaks, lang), l: s(`key leaks in ${fmt(PARIDAD.outputs, 'en')} outputs`, `fugas de la clave en ${fmt(PARIDAD.outputs, 'en')} salidas`) },
          { v: fmt(PARIDAD.prismRequests, lang), l: s('requests through prism, 0 violations', 'peticiones por prism, 0 violaciones') },
          { v: fmt(PARIDAD.docExamples, lang), l: s('doc examples producing their request', 'ejemplos de docs que producen su petición') },
          { v: `${PARIDAD.contractPairs}/${PARIDAD.contractPairs}`, l: s('pairs agreeing with oasdiff', 'pares que coinciden con oasdiff') },
        ].map((k) => (
          <p key={k.l.en}>
            <span className="num block text-[1.9rem]">{k.v}</span>
            <span className="text-[0.72rem] leading-snug fg-3">{t(k.l)}</span>
          </p>
        ))}
      </div>
      <Source>paridad · README.md · C5, C7, C8, C17, C25</Source>
    </div>
  );
}

/* ==================================================================== *
 * Andén
 * ==================================================================== */
export function WakeRoutes() {
  const { t } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const max = 125;
  const x = (v: number) => `${(v / max) * 100}%`;
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('Wake to first byte, ms · p50 ● p90 ▏ p99 ▏ max · n = 100 each', 'Despertar al primer byte, ms · p50 ● p90 ▏ p99 ▏ máx · n = 100 cada una'))}</p>
      <div className="mt-5 grid gap-4">
        {ANDEN_ROUTES.map((r, i) => (
          <div key={r.id} className="grid grid-cols-[7.5rem_1fr] items-center gap-3">
            <span className={`mono text-[0.72rem] ${r.own ? 'accent' : 'fg-2'}`}>{r.id}</span>
            <span className="relative block h-5" title={`p50 ${r.p50} · p90 ${r.p90} · p99 ${r.p99} · max ${r.max}`}>
              <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--line)]" />
              <span className="absolute top-1/2 h-[3px] -translate-y-1/2" style={{ left: x(r.p50), width: `${((r.max - r.p50) / max) * 100}%`, background: r.own ? 'var(--accent)' : 'var(--fg-3)', opacity: 0.5, ...grow(seen, i * 120) }} />
              {[r.p90, r.p99, r.max].map((v, k) => (
                <span key={k} className="absolute top-[3px] h-[14px] w-[2px]" style={{ left: x(v), background: r.own ? 'var(--accent)' : 'var(--fg-3)', opacity: seen ? 1 - k * 0.25 : 0, transition: `opacity .3s ease ${400 + i * 120}ms` }} />
              ))}
              <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: x(r.p50), background: r.own ? 'var(--accent)' : 'var(--fg)' }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-[7.5rem_1fr] gap-3" aria-hidden="true">
        <span />
        <span className="mono relative block h-4 text-[0.62rem] fg-3">
          {[0, 25, 50, 75, 100, 125].map((v) => (
            <span key={v} className="absolute -translate-x-1/2" style={{ left: x(v) }}>
              {v}
            </span>
          ))}
        </span>
      </div>
      <Source>anden · README.md · C13 · run of 2026-11-08 · runc 1.5.2, crun, criu</Source>
    </div>
  );
}

export function WakePhases() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const sum = ANDEN_PHASES.phases.reduce((a, p) => a + p.ms, 0);
  const colors = ['var(--fg-3)', 'var(--fg-2)', 'var(--fg-3)', 'var(--accent)', 'var(--warn)', 'color-mix(in srgb, var(--accent) 55%, var(--fg))', 'var(--fg)'];
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('One relaunch wake, split in seven phases · medians of 100', 'Un despertar por relanzamiento, en siete fases · medianas de 100'))}</p>
      <div className="mt-5 flex h-9 w-full overflow-hidden">
        {ANDEN_PHASES.phases.map((p, i) => (
          <span key={p.id} title={`${p.id} ${p.ms} ms`} className="block h-full border-r border-[var(--bg)]" style={{ width: `${(p.ms / sum) * 100}%`, minWidth: 3, background: colors[i], ...grow(seen, i * 90) }} />
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[0.74rem] sm:grid-cols-4">
        {ANDEN_PHASES.phases.map((p, i) => (
          <li key={p.id} className="flex items-center gap-2">
            <i className="block h-2.5 w-2.5 shrink-0" style={{ background: colors[i] }} />
            <span className="mono fg-2">{p.id}</span>
            <span className="mono ml-auto fg-3">{fmt(p.ms, lang, p.ms < 1 ? 3 : 2)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[0.8rem] leading-relaxed fg-2">
        {t(
          s(
            `Network and readiness are most of it. The client measured a median of ${ANDEN_PHASES.client} ms; in 200 of 200 wakes the phases added up to the client within tolerance.`,
            `Red y disponibilidad son casi todo. El cliente midió una mediana de ${ANDEN_PHASES.client} ms; en 200 de 200 despertares las fases sumaron lo del cliente dentro de la tolerancia.`,
          ),
        )}
      </p>
      <Source>anden · acceptance/c12_phases.py · run of 2026-12-03 on this machine · relaunch route</Source>
    </div>
  );
}

export function Density() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const W = 520;
  const H = 200;
  const m = { l: 44, r: 16, t: 14, b: 30 };
  const lx = (n: number) => m.l + ((Math.log10(n) - 1) / 2) * (W - m.l - m.r);
  const ly = (k: number) => m.t + (1 - Math.log10(k / 100) / Math.log10(50)) * (H - m.t - m.b);
  const d = ANDEN_DENSITY.map((p, i) => `${i ? 'L' : 'M'}${lx(p.asleep).toFixed(1)},${ly(p.kib).toFixed(1)}`).join(' ');
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('Memory per sleeping service, KiB · log scales', 'Memoria por servicio dormido, KiB · escalas log'))}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full" role="img" aria-label={ANDEN_DENSITY.map((p) => `${p.asleep}: ${p.kib} KiB`).join(', ')}>
        {[100, 1000, 5000].map((k) => (
          <g key={k}>
            <line x1={m.l} x2={W - m.r} y1={ly(k)} y2={ly(k)} stroke="var(--line)" />
            <text x={m.l - 6} y={ly(k) + 4} textAnchor="end" fontSize="10" fill="var(--fg-3)" fontFamily="var(--font-mono)">
              {fmt(k, lang)}
            </text>
          </g>
        ))}
        {ANDEN_DENSITY.map((p) => (
          <text key={p.asleep} x={lx(p.asleep)} y={H - 8} textAnchor="middle" fontSize="10" fill="var(--fg-3)" fontFamily="var(--font-mono)">
            {fmt(p.asleep, lang)}
          </text>
        ))}
        <path d={d} fill="none" stroke="var(--accent)" strokeWidth="2.4" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: seen ? 0 : 1, transition: 'stroke-dashoffset 1.4s cubic-bezier(.6,0,.2,1)' }} />
        {ANDEN_DENSITY.map((p) => (
          <circle key={p.asleep} cx={lx(p.asleep)} cy={ly(p.kib)} r={3.5} fill="var(--accent)" />
        ))}
      </svg>
      <p className="mono text-[0.66rem] fg-3">{t(s('services asleep →', 'servicios dormidos →'))}</p>
      <Source>anden · README.md · C26 · 0 errors, stopped at the last step</Source>
    </div>
  );
}

/* ==================================================================== *
 * calco
 * ==================================================================== */
export function CalcoBench() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('Time relative to native = 1 · median of 5 · one core', 'Tiempo relativo a nativo = 1 · mediana de 5 · un núcleo'))}</p>
      <div className="mt-5 grid gap-5">
        {CALCO_BENCH.map((b, i) => {
          const q = b.qemu / b.native;
          const c = b.calco / b.native;
          const max = 23;
          return (
            <div key={b.id}>
              <p className="mono flex justify-between text-[0.72rem]">
                <span>{b.id}</span>
                <span className="fg-3">
                  {t(s('native', 'nativo'))} {fmt(b.native, lang, 4)} s
                </span>
              </p>
              {[
                { who: 'qemu-x86_64', v: q, col: 'var(--fg-3)' },
                { who: 'calco', v: c, col: 'var(--accent)' },
              ].map((r, k) => (
                <div key={r.who} className="mt-1 grid grid-cols-[6.4rem_1fr_3.4rem] items-center gap-2 text-[0.7rem]">
                  <span className="mono fg-2">{r.who}</span>
                  <span className="block h-2.5 bg-[var(--bg-2)]">
                    <span className="block h-full" style={{ width: `${(r.v / max) * 100}%`, background: r.col, ...grow(seen, i * 120 + k * 60) }} />
                  </span>
                  <span className="mono text-right">{fmt(r.v, lang, 2)}×</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-[0.8rem] leading-relaxed fg-2">
        {t(
          s(
            `Geometric mean: calco takes ${CALCO_GEOMEAN.qemu} of qemu-x86_64’s time and ${CALCO_GEOMEAN.native} times native. sha512-sse and tcc are short, so start-up weighs in.`,
            `Media geométrica: calco tarda ${CALCO_GEOMEAN.qemu} del tiempo de qemu-x86_64 y ${CALCO_GEOMEAN.native} veces el nativo. sha512-sse y tcc son cortas, así que pesa el arranque.`,
          ),
        )}
      </p>
      <Source>calco · README.md · build/bench/results.json · qemu-x86_64 11.1.2</Source>
    </div>
  );
}

/* ==================================================================== *
 * veta
 * ==================================================================== */
export function PlanTree() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const lg = (v: number) => Math.log10(Math.max(1, v)) / 6;
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('EXPLAIN ANALYZE · estimated ▢ against actual ■ rows', 'EXPLAIN ANALYZE · filas estimadas ▢ contra reales ■'))}</p>
      <ol className="mt-5 grid gap-0">
        {VETA_PLAN.map((n, i) => (
          <li key={n.op} className="plan-node" style={{ marginLeft: `${i * 1.1}rem` }}>
            <p className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="mono text-[0.84rem] font-semibold">{n.op}</span>
              <span className="mono text-[0.68rem] fg-3">
                est {fmt(n.est, lang, n.est % 1 ? 1 : 0)} · <span className="accent">actual {fmt(n.actual, lang)}</span>
              </span>
            </p>
            {n.note && <p className="mono mt-0.5 text-[0.64rem] fg-3">{n.note}</p>}
            <span className="relative mt-2 block h-3">
              <span className="absolute inset-y-0 left-0 border border-[var(--line-2)]" style={{ width: `${lg(n.est) * 100}%` }} />
              <span className="absolute inset-y-[3px] left-0" style={{ width: `${lg(n.actual) * 100}%`, background: 'var(--accent)', ...grow(seen, 200 + i * 150) }} />
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[0.8rem] leading-relaxed fg-2">
        {t(
          s(
            'Read bottom-up. The scan expected the whole table and read 24,576 rows: the sparse index skipped the granules outside the key range. Bars are on a log scale.',
            'Se lee de abajo hacia arriba. El scan esperaba toda la tabla y leyó 24,576 filas: el índice disperso se saltó los gránulos fuera del rango de la clave. Barras en escala log.',
          ),
        )}
      </p>
      <Source>veta · `veta sql --explain-analyze` · demo of 2026-12-03, synthetic rows</Source>
    </div>
  );
}

export function VetaChecks() {
  const { t, lang } = useI18n();
  return (
    <div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {VETA_CHECKS.map((c) => (
          <li key={c.id + c.against} className="flex items-baseline justify-between gap-3 border-t border-[var(--line)] pt-2">
            <span className="text-[0.82rem]">
              {c.id} <span className="mono block text-[0.64rem] fg-3">{c.against}</span>
            </span>
            <span className="mono shrink-0 text-[0.8rem] accent">{c.result}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <p className="label fg-2">{t(s('Compression ratio over the hits columns', 'Razón de compresión sobre las columnas de hits'))}</p>
        {[
          { who: 'vlz (veta)', v: VETA_COMPRESSOR.vlz, col: 'var(--accent)' },
          { who: 'lz4 -b1', v: VETA_COMPRESSOR.lz4, col: 'var(--fg-3)' },
        ].map((r) => (
          <div key={r.who} className="mt-2 grid grid-cols-[6rem_1fr_3rem] items-center gap-3 text-[0.74rem]">
            <span className="mono fg-2">{r.who}</span>
            <span className="block h-3 bg-[var(--bg-2)]">
              <span className="block h-full" style={{ width: `${(r.v / 7) * 100}%`, background: r.col }} />
            </span>
            <span className="mono text-right">{fmt(r.v, lang, 3)}</span>
          </div>
        ))}
        <p className="mt-2 text-[0.76rem] fg-3">
          {t(
            s(
              `Decompression: ${fmt(VETA_COMPRESSOR.vlzMBs, 'en', 0)} MB/s against ${fmt(VETA_COMPRESSOR.lz4MBs, 'en', 0)} — 0.74× of lz4.`,
              `Descompresión: ${fmt(VETA_COMPRESSOR.vlzMBs, 'en', 0)} MB/s contra ${fmt(VETA_COMPRESSOR.lz4MBs, 'en', 0)} — 0.74× de lz4.`,
            ),
          )}
        </p>
      </div>
      <Source>veta · README.md · K1–K3 closures</Source>
    </div>
  );
}

/* ==================================================================== *
 * oteadero
 * ==================================================================== */
export function OracleBoard() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const pos = (OTEADERO.maxRelError / OTEADERO.bound) * 100;
  return (
    <div ref={ref}>
      <div className="grid grid-cols-2 gap-6">
        <p>
          <span className="num block text-[2.6rem]">{fmt(OTEADERO.windows, lang)}</span>
          <span className="text-[0.74rem] fg-3">{t(s('windows recomputed by the oracle · 0 differences', 'ventanas recalculadas por el oráculo · 0 diferencias'))}</span>
        </p>
        <p>
          <span className="num block text-[2.6rem]">{fmt(OTEADERO.recoveryWindows, lang)}</span>
          <span className="text-[0.74rem] fg-3">
            {t(s(`after kill -9 and ${fmt(OTEADERO.truncated, 'en')} bytes truncated · 0 differences`, `tras kill -9 y ${fmt(OTEADERO.truncated, 'en')} bytes truncados · 0 diferencias`))}
          </span>
        </p>
      </div>
      <p className="label mt-8 fg-2">{t(s('Worst relative quantile error of 25,704, against the bound', 'Peor error relativo de cuantil de 25,704, contra la cota'))}</p>
      <div className="relative mt-4 h-8">
        <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-[var(--bg-2)]" />
        <span className="absolute left-0 top-1/2 h-3 -translate-y-1/2" style={{ width: `${pos}%`, background: 'var(--accent)', ...grow(seen, 100) }} />
        <span className="absolute right-0 top-0 h-full w-[2px]" style={{ background: 'var(--warn)' }} />
      </div>
      <p className="mono flex justify-between text-[0.68rem] fg-3">
        <span>0</span>
        <span className="accent">{OTEADERO.maxRelError}</span>
        <span style={{ color: 'var(--warn)' }}>α = {OTEADERO.bound}</span>
      </p>
      <p className="label mt-8 fg-2">{t(s('200 seeded simulations with faults', '200 simulaciones sembradas con fallas'))}</p>
      <div className="mt-3 grid gap-[2px]" style={{ gridTemplateColumns: 'repeat(40, minmax(0, 1fr))' }} aria-label={t(s('200 seeds, 0 failed', '200 semillas, 0 fallidas'))}>
        {Array.from({ length: OTEADERO.seeds }, (_, i) => (
          <i key={i} className="block aspect-square" style={{ background: seen ? 'var(--ok)' : 'var(--off)', transition: `background-color .2s ease ${i * 5}ms` }} />
        ))}
      </div>
      <Source>oteadero · scripts/crit_windows.py · crit_recovery.py · crit_quantiles.py (2026-12-03) · crit_sim_sweep.py (K3)</Source>
    </div>
  );
}

/* ==================================================================== *
 * malla-wg
 * ==================================================================== */
export function NatTriangle() {
  const { t } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const types = MALLA_NAT_TYPES;
  const finding = (a: string, b: string) => MALLA_FINDINGS.find((f) => (f.a === a && f.b === b) || (f.a === b && f.b === a));
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('Two peers behind NATs · RFC 4787 theory, group “pair”', 'Dos pares detrás de NATs · teoría de RFC 4787, grupo «pair»'))}</p>
      <div className="scroll-x mt-4">
        <table className="nat" aria-label={t(s('Direct or relay for each pair of NAT types', 'Directo o relay para cada par de tipos de NAT'))}>
          <tbody>
            {types.map((a, i) => (
              <tr key={a}>
                <th scope="row" className="mono">
                  {a}
                </th>
                {types.slice(0, i + 1).map((b, j) => {
                  const v = MALLA_PAIR[i]![j];
                  const f = finding(a, b);
                  return (
                    <td key={b} title={`${a} | ${b}: ${v === 'D' ? 'direct' : 'relay'}${f ? ` · ${f.oracle}: ${f.observed}` : ''}`}>
                      <span
                        className={`nat-cell ${v === 'D' ? 'nat-d' : 'nat-r'} ${f ? (f.oracle === 'sim' ? 'nat-fs' : 'nat-fl') : ''}`}
                        style={{ opacity: seen ? 1 : 0, transition: `opacity .3s ease ${(i + j) * 40}ms` }}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <th />
              {types.map((b) => (
                <th key={b} scope="col" className="nat-col mono">
                  <span>{b}</span>
                </th>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <Legend
        items={[
          { swatch: { background: 'var(--accent)' }, label: t(s('direct', 'directo')) },
          { swatch: { boxShadow: 'inset 0 0 0 1px var(--line-2)' }, label: t(s('relay', 'relay')) },
          { swatch: { boxShadow: 'inset 0 0 0 2px var(--warn)' }, label: t(s('simulator disagreed', 'el simulador no coincidió')) },
          { swatch: { boxShadow: 'inset 0 0 0 2px var(--fg)', borderRadius: 9 }, label: t(s('real Linux NAT disagreed', 'el NAT real de Linux no coincidió')) },
        ]}
      />
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {MALLA_GROUPS.map((g) => (
          <div key={g.id}>
            <p className="mono text-[0.7rem] fg-2">{g.id}</p>
            <span className="mt-1 flex h-2.5 bg-[var(--bg-2)]">
              <span className="block h-full" style={{ width: `${(g.direct / g.cells) * 100}%`, background: 'var(--accent)' }} />
            </span>
            <p className="mono mt-1 text-[0.64rem] fg-3">
              {g.direct}/{g.cells} {t(s('direct', 'directo'))}
            </p>
          </div>
        ))}
      </div>
      <Source>malla-wg · matrix/theory.json · matrix/findings.json (main)</Source>
    </div>
  );
}

/* ==================================================================== *
 * Thalyx-Kernel — K7, branch k7
 * ==================================================================== */
export function K7Ratios() {
  const { t, lang } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const lo = 0.1;
  const hi = 3.5;
  const x = (v: number) => `${((Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo))) * 100}%`;
  return (
    <div ref={ref}>
      <p className="label fg-2">{t(s('K7 · native ÷ Linux without mitigations · baseline ○ → K7 ● · log scale', 'K7 · nativo ÷ Linux sin mitigaciones · línea base ○ → K7 ● · escala log'))}</p>
      <div className="mt-5 grid gap-3">
        {KERNEL_K7.map((r, i) => (
          <div key={r.id.en} className="grid grid-cols-[minmax(0,10rem)_1fr] items-center gap-3">
            <span className="text-[0.74rem] leading-tight fg-2">{t(r.id)}</span>
            <span className="relative block h-4">
              <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--line)]" />
              <span className="absolute top-0 h-full w-px bg-[var(--fg)]" style={{ left: x(1) }} />
              <span className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--fg-3)]" style={{ left: x(r.before) }} />
              <span
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ left: seen ? x(r.after) : x(r.before), background: 'var(--accent)', transition: `left .9s cubic-bezier(.22,1,.36,1) ${i * 80}ms` }}
                title={`${fmt(r.before, lang, 3)} → ${fmt(r.after, lang, 3)}`}
              />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-[minmax(0,10rem)_1fr] gap-3" aria-hidden="true">
        <span />
        <span className="mono relative block h-4 text-[0.62rem] fg-3">
          {[0.1, 0.3, 1, 3].map((v) => (
            <span key={v} className="absolute -translate-x-1/2" style={{ left: x(v) }}>
              {v === 1 ? '1 = Linux' : v}
            </span>
          ))}
        </span>
      </div>
      <Source>thalyx-kernel · branch k7 · README.md “K7 results” · kernel 2eca0c8 · not merged to main</Source>
    </div>
  );
}

/* ==================================================================== *
 * A labelled panel for a chart, used by the rooms.
 * ==================================================================== */
export function ChartPanel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`border border-[var(--line)] bg-[var(--panel)] p-4 sm:p-7 ${className}`}>{children}</div>;
}
