/* ==================================================================== *
 * Doors — the opening of the root page: the five selected projects,
 * side by side, each in its own palette and with its own real output.
 *
 * On a wide screen they sit as five tall panels; the one under the
 * pointer (or keyboard focus) widens and shows more of its capture and
 * the evidence behind it. On a phone they stack as five bands. Each
 * door opens its chapter further down the same page.
 * ==================================================================== */
import { BITACORA_IOPS, MTA_BACKOFF } from '../data/evidence';
import { MEDIA } from '../data/media';
import { SELECTION, getProject, type MediaKey, type SelectedSlug } from '../data/projects';
import { useI18n } from '../i18n/context';
import { useInView } from './primitives';
import { tone } from './Rooms';

/* Which part of each capture a narrow door frames. A door without a
   capture draws its project’s own output instead. */
const ART: Record<SelectedSlug, { media?: MediaKey; pos?: string; draw?: 'iops' | 'backoff' }> = {
  vidrio: { media: 'vidrio-python', pos: '12% 45%' },
  commitproof: { media: 'commitproof-timeline', pos: '42% 30%' },
  bitacora: { draw: 'iops' },
  'mta-proof': { draw: 'backoff' },
  ferrol: { media: 'ferrol-category', pos: '6% 10%' },
};

/* Three IOPS bars from results/c21.json, and the 3,000 reference line. */
function IopsArt({ seen }: { seen: boolean }) {
  const max = 30000;
  return (
    <div className="absolute inset-3 flex items-end gap-2.5" aria-hidden="true">
      <span className="absolute inset-x-0 z-10 h-[2px] bg-[var(--fg)]" style={{ bottom: `${(BITACORA_IOPS.reference / max) * 100}%` }} />
      {BITACORA_IOPS.phases.map((p, i) => (
        <span
          key={p.id}
          className="block flex-1"
          style={{
            height: `${(p.iops / max) * 100}%`,
            background: i === 0 ? 'var(--accent)' : `color-mix(in srgb, var(--accent) ${70 - i * 22}%, var(--fg-3))`,
            transform: seen ? 'scaleY(1)' : 'scaleY(0)',
            transformOrigin: 'bottom',
            transition: `transform 1s cubic-bezier(.22,1,.36,1) ${300 + i * 140}ms`,
          }}
        />
      ))}
    </div>
  );
}

/* The 42 attempts of one deferred message over five days, top to bottom. */
function BackoffArt({ seen }: { seen: boolean }) {
  const end = 432000;
  return (
    <div className="absolute inset-3" aria-hidden="true">
      <span className="absolute inset-y-0 left-1/2 w-px bg-[var(--line-2)]" />
      {MTA_BACKOFF.map((sec, i) => (
        <span
          key={i}
          className="absolute left-[18%] right-[18%] h-[2px]"
          style={{
            top: `${(sec / end) * 100}%`,
            background: i === MTA_BACKOFF.length - 1 ? 'var(--warn)' : 'var(--accent)',
            opacity: seen ? 1 : 0,
            transition: `opacity .25s ease ${300 + i * 28}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function Doors() {
  const { c, t } = useI18n();
  const [ref, seen] = useInView<HTMLOListElement>('0px');

  return (
    <ol ref={ref} className="doors" aria-label={c.home.doors}>
      {SELECTION.map((sel, i) => {
        const p = getProject(sel.slug)!;
        const art = ART[sel.slug];
        const dark = tone(p.slug) === 'dark';
        return (
          <li
            key={p.slug}
            className="door-slot"
            style={{
              opacity: seen ? 1 : 0,
              transform: seen ? 'none' : 'translateY(22px)',
              transition: `opacity .7s ease ${80 + i * 90}ms, transform 1s cubic-bezier(.22,1,.36,1) ${80 + i * 90}ms`,
            }}
          >
            <a href={`#${p.slug}`} data-tone={tone(p.slug)} className={`door surface room-${p.slug} ${dark ? 'tone-dark' : ''}`}>
              <span className="door-top">
                <span className="num text-[1.5rem] accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="label fg-2">{t(sel.short)}</span>
              </span>

              <span className="door-art">
                {art.media ? (
                  <img src={MEDIA[art.media]} alt="" style={{ objectPosition: art.pos }} loading="eager" decoding="async" />
                ) : art.draw === 'iops' ? (
                  <IopsArt seen={seen} />
                ) : (
                  <BackoffArt seen={seen} />
                )}
              </span>

              <span className="door-foot">
                <span className="door-name name">
                  {p.name.split(' ').map((w, k) => (
                    <span key={w}>
                      {w}
                      {k < p.name.split(' ').length - 1 && <span className="sr-only"> </span>}
                    </span>
                  ))}
                </span>
                <span className="door-against">
                  <span>{c.room.against}</span>
                  <span className="door-against-value accent">{t(sel.against)}</span>
                </span>
                <span className="door-verdict">
                  <span>
                    {t(sel.verdict)}{' '}
                    <span className="door-go accent" aria-hidden="true">
                      ↓
                    </span>
                  </span>
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
