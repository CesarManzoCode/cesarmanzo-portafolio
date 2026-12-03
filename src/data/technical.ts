/* ==================================================================== *
 * Technical — the engineering layer.
 *
 * Not “projects with longer descriptions”: each entry is organised by
 * the questions a technical reader asks — how it is built, what must
 * always hold, where trust ends, what was measured, what failed, and
 * what is not proven. A section only exists when the project has
 * evidence for it.
 *
 * Numbers are copied from the project’s repository or documentation.
 * Commands are the repository’s own; nothing here is invented output.
 * ==================================================================== */

import type { Depth, MediaKey, T } from './projects';

export type SectionKind =
  | 'architecture'
  | 'invariants'
  | 'trust'
  | 'evidence'
  | 'measurements'
  | 'experiments'
  | 'failures'
  | 'limitations'
  | 'notProven'
  | 'nonClaims'
  | 'reproduce';

export type Block =
  | { p: T }
  | { list: T[] }
  /** Title + body rows: for findings, failures, invariants. */
  | { items: { title: T; body: T }[] }
  | { table: { head: T[]; rows: (T | string)[][] } }
  /** Literal commands or a pipeline — never fabricated output. */
  | { code: string; caption?: T }
  | { figure: MediaKey; caption: T; alt: T; zoom?: 'md' | 'lg'; dark?: boolean };

export type TechSection = { kind: SectionKind; title?: T; blocks: Block[] };

export type TechDoc = {
  slug: string;
  depth: Depth;
  /** One precise sentence, allowed to be technical. */
  abstract: T;
  /** The strongest measured / verified numbers. */
  headline: { value: string | T; label: T }[];
  /** The single most important limitation — shown in the index too. */
  caveat: T;
  sections: TechSection[];
  sources: { label: T; href: string }[];
};

const GH = 'https://github.com/CesarManzoCode';
const s = (en: string, es: string): T => ({ en, es });

export const TECH: TechDoc[] = [
  /* ================================================================ *
   * Thalyx — full deep dive
   * ================================================================ */
  {
    slug: 'thalyx',
    depth: 'deep',
    abstract: s(
      'An experimental OS over a managed Linux kernel: one trusted core, a complete human route, and an agent route that can only propose. Grants are enforced in-kernel through BPF LSM; modules run isolated with namespaces, cgroups and seccomp.',
      'Un SO experimental sobre un kernel de Linux administrado: un único núcleo confiable, una vía humana completa y una vía del agente que solo puede proponer. Los permisos se hacen cumplir en el kernel con BPF LSM; los módulos corren aislados con namespaces, cgroups y seccomp.',
    ),
    headline: [
      { value: '156', label: s('proven — verify.sh on real hardware, 2026-08-25', 'probados — verify.sh en hardware real, 2026-08-25') },
      { value: '2', label: s('not proven, named in the run’s own summary', 'no probados, nombrados en el propio resumen de la corrida') },
      { value: '0', label: s('failed', 'fallidos') },
      { value: '1,600+', label: s('tests in the workspace', 'pruebas en el workspace') },
    ],
    caveat: s(
      'No tier of the local model abstained even once on ambiguous input — the design calls abstention its most important measurement.',
      'Ningún nivel del modelo local se abstuvo ni una vez ante entradas ambiguas — el diseño considera la abstención su medición más importante.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            p: s(
              'The machine image is the Linux kernel and one program. That program is the core — the only trusted component — and it drives the module sandbox, a Btrfs store written directly (no mkfs.btrfs) and an append-only journal. Linux is treated as an engine Thalyx manages, not a host it rests on.',
              'La imagen de la máquina es el kernel de Linux y un solo programa. Ese programa es el núcleo — el único componente confiable — y maneja el sandbox de módulos, un almacén Btrfs escrito directamente (sin mkfs.btrfs) y un journal de solo anexado. Linux se trata como un motor que Thalyx administra, no como un anfitrión sobre el que se apoya.',
            ),
          },
          {
            figure: 'thalyx-architecture',
            dark: true,
            zoom: 'lg',
            alt: s(
              'Diagram: the human reaches the Thalyx core by a complete route and the agent by a proposal-only route; the core drives the module sandbox, the Btrfs store and the journal; the BPF LSM in the kernel turns grants into policy.',
              'Diagrama: la persona llega al núcleo de Thalyx por una vía completa y el agente por una vía de solo propuestas; el núcleo maneja el sandbox, el almacén Btrfs y el journal; el BPF LSM del kernel convierte los permisos en política.',
            ),
            caption: s(
              'Two routes reach the core; only the human one is complete, and only the core is trusted.',
              'Dos vías llegan al núcleo; solo la humana es completa, y solo el núcleo es confiable.',
            ),
          },
          {
            items: [
              {
                title: s('Modules', 'Módulos'),
                body: s(
                  'Signed .thmod bundles (ed25519). Each runs with its own uid, a pivoted root, a seccomp filter and a cgroup, and has no terminal — everything it says reaches the user through Thalyx, labelled.',
                  'Paquetes .thmod firmados (ed25519). Cada uno corre con su propio uid, una raíz pivotada, un filtro seccomp y un cgroup, y no tiene terminal — todo lo que dice le llega al usuario a través de Thalyx, etiquetado.',
                ),
              },
              {
                title: s('Kernel policy', 'Política del kernel'),
                body: s(
                  'A grant becomes a bit in a BPF map, loaded by Thalyx’s own BPF loader (no libbpf, no bpftool). What was not granted is denied by the BPF LSM inside the kernel.',
                  'Un permiso se vuelve un bit en un mapa BPF, cargado por el propio loader BPF de Thalyx (sin libbpf, sin bpftool). Lo que no se concedió lo niega el BPF LSM dentro del kernel.',
                ),
              },
              {
                title: s('Semantic tooling', 'Herramientas semánticas'),
                body: s(
                  'A structured programmatic surface for agents: `contexto` answers what a name is (kind, crate, signature, uses) in a few hundred bytes, backed by rust-analyzer; `hacer` runs a short JavaScript program in an embedded QuickJS inside a reversible boundary — commit or roll the tree back — with eight separate ceilings so `while (true) {}` terminates.',
                  'Una superficie programática estructurada para agentes: `contexto` responde qué es un nombre (tipo, crate, firma, usos) en unos cientos de bytes, apoyado en rust-analyzer; `hacer` corre un programa corto de JavaScript en un QuickJS embebido dentro de una frontera reversible — confirmar o regresar el árbol — con ocho topes separados para que `while (true) {}` termine.',
                ),
              },
              {
                title: s('Local model', 'Modelo local'),
                body: s(
                  'llama.cpp packed as a signed module, run by the same launcher as every other module, loading weights once and answering over a pipe — no daemon, no TCP, no network grant.',
                  'llama.cpp empaquetado como módulo firmado, corrido por el mismo lanzador que cualquier otro módulo, cargando los pesos una vez y respondiendo por un pipe — sin daemon, sin TCP, sin permiso de red.',
                ),
              },
            ],
          },
        ],
      },
      {
        kind: 'trust',
        blocks: [
          {
            list: [
              s(
                'The agent is outside the trusted computing base. It cannot execute directly, cannot compose the prompt the human authorises against, and cannot let untrusted text it has read decide what happens.',
                'El agente está fuera de la base de cómputo confiable. No puede ejecutar directamente, no puede redactar el aviso contra el que la persona autoriza y no puede dejar que texto no confiable que leyó decida qué ocurre.',
              ),
              s(
                'The authorisation frame is drawn by the core from the signed manifest; the core recomputes the artifact digest rather than believing the manifest.',
                'El aviso de autorización lo dibuja el núcleo a partir del manifiesto firmado; el núcleo recalcula el digest del artefacto en lugar de creerle al manifiesto.',
              ),
              s(
                'An external agent (via a host-side MCP adapter that holds no state) gets one workspace; every path is resolved twice — as the verb resolves it and as the kernel does — and both must land inside. Destructive verbs are unreachable, and what it changes is journalled as untrusted_content.',
                'Un agente externo (a través de un adaptador MCP del lado del host que no guarda estado) recibe un workspace; cada ruta se resuelve dos veces — como la resuelve el verbo y como la resuelve el kernel — y ambas tienen que caer dentro. Los verbos destructivos son inalcanzables, y lo que cambia queda en el journal como untrusted_content.',
              ),
              s(
                'An unsigned foreign binary is confined like a module, with no channel to Thalyx’s API and no unconfined mode.',
                'Un binario ajeno sin firmar se confina como un módulo, sin canal a la API de Thalyx y sin modo sin confinar.',
              ),
            ],
          },
          {
            figure: 'thalyx-authorisation',
            dark: true,
            zoom: 'md',
            alt: s(
              'A real Thalyx run: the core prints an authorisation frame listing the permission requested by a signed module.',
              'Una ejecución real de Thalyx: el núcleo imprime un aviso de autorización con el permiso que pide un módulo firmado.',
            ),
            caption: s('Real capture. The frame is composed by the core, never by the requester.', 'Captura real. El aviso lo compone el núcleo, nunca quien lo pide.'),
          },
        ],
      },
      {
        kind: 'invariants',
        blocks: [
          {
            list: [
              s('Everything the agent can do, a human can do directly, without losing capability.', 'Todo lo que el agente puede hacer, una persona puede hacerlo directamente, sin perder capacidad.'),
              s('A check that could not run is reported NOT PROVEN with its reason — never counted as a pass.', 'Una comprobación que no pudo correr se reporta NOT PROVEN con su motivo — nunca se cuenta como aprobada.'),
              s('An install commits atomically or not at all.', 'Una instalación se confirma de forma atómica o no ocurre.'),
              s('`make -C image count` prints 1: the image is the kernel and one program.', '`make -C image count` imprime 1: la imagen es el kernel y un programa.'),
              s('No destructive operation assumes Thalyx has complete knowledge of its own filesystem, because the human may change it behind its back.', 'Ninguna operación destructiva supone que Thalyx conoce por completo su propio sistema de archivos, porque la persona puede cambiarlo a sus espaldas.'),
            ],
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            table: {
              head: [s('When', 'Cuándo'), s('What was shown', 'Qué se demostró')],
              rows: [
                [
                  '2026-08-07',
                  s(
                    'A PC booted Thalyx from USB through its own firmware, used HDMI and a real xHCI keyboard, installed itself onto a second disk and booted again without the medium. Phase 1 closed.',
                    'Una PC arrancó Thalyx desde USB con su propio firmware, usó HDMI y un teclado xHCI real, se instaló en un segundo disco y volvió a arrancar sin el medio. Fase 1 cerrada.',
                  ),
                ],
                [
                  '2026-08-25',
                  s(
                    '`sudo ./dev/verify.sh` on that machine: 156 proven, 2 not proven, 0 failed.',
                    '`sudo ./dev/verify.sh` en esa máquina: 156 probados, 2 no probados, 0 fallidos.',
                  ),
                ],
                [
                  s('Kernel side', 'Lado del kernel'),
                  s(
                    'The LSM denied a real network connection to the process lacking the permission, and only to it; Thalyx attached its own LSM with no bpftool; the kernel mounted a Btrfs filesystem Thalyx wrote byte by byte; the mutation ring buffer was mapped and drained from a real kernel pin.',
                    'El LSM negó una conexión de red real al proceso sin el permiso, y solo a ese; Thalyx adjuntó su propio LSM sin bpftool; el kernel montó un sistema Btrfs que Thalyx escribió byte por byte; el ring buffer de mutaciones se mapeó y vació desde un pin real del kernel.',
                  ),
                ],
              ],
            },
          },
          {
            figure: 'thalyx-atomic',
            dark: true,
            zoom: 'md',
            alt: s(
              'A real capture: the module install is killed with SIGABRT between the directory rename and the symlink swap; nothing is half-installed and the retry succeeds.',
              'Una captura real: la instalación se mata con SIGABRT entre el rename del directorio y el cambio del symlink; nada queda a medias y el reintento funciona.',
            ),
            caption: s(
              'Fault injection (`THALYX_FAULT_POINT=mid-commit`): killed at the most dangerous instant, the store reports one unresolved intent and one inert orphan, and the retry succeeds.',
              'Inyección de fallos (`THALYX_FAULT_POINT=mid-commit`): matada en el instante más peligroso, el almacén reporta una intención sin resolver y un huérfano inerte, y el reintento funciona.',
            ),
          },
        ],
      },
      {
        kind: 'experiments',
        blocks: [
          {
            items: [
              {
                title: s('External agent vs. POSIX tools', 'Agente externo contra herramientas POSIX'),
                body: s(
                  'Asked where a symbol is defined and what depends on it, the agent answered in four calls through Thalyx’s index without opening a file; the same model with Read and grep took eight turns and twice the wall time. That is one run of one task — an anecdote, not a result. The harness (dev/bench-external-agent.sh) now measures both arms in the same units.',
                  'Al preguntarle dónde se define un símbolo y qué depende de él, el agente respondió en cuatro llamadas a través del índice de Thalyx sin abrir un archivo; el mismo modelo con Read y grep tardó ocho turnos y el doble de tiempo. Es una corrida de una tarea — una anécdota, no un resultado. El harness (dev/bench-external-agent.sh) ahora mide los dos brazos en las mismas unidades.',
                ),
              },
              {
                title: s('The dependency index', 'El índice de dependencias'),
                body: s(
                  'That same run found a dependent the index missed (reached through a field, never named by import). The edge definition was widened, and a corpus of twelve small trees with written answers now runs 44 exact checks.',
                  'Esa misma corrida encontró un dependiente que el índice no veía (alcanzado por un campo, nunca nombrado en un import). Se amplió la definición de arista, y un corpus de doce árboles pequeños con sus respuestas escritas corre ahora 44 comprobaciones exactas.',
                ),
              },
              {
                title: s('A platform boundary (EXP-13, unmerged branch)', 'Una frontera de plataforma (EXP-13, rama sin fusionar)'),
                body: s(
                  'On the branch feat/exp13-k1-final, everything a Thalyx transaction asks of the machine goes through seven properties (versioned state, program launch, object authority, work control, transport, clock, evidence), implemented on two Linux backends and then on Thalyx-Kernel without touching the semantics of `hacer` — one dispatch line. Its timings are the ones Thalyx-Kernel’s K7 measures.',
                  'En la rama feat/exp13-k1-final, todo lo que una transacción de Thalyx le pide a la máquina pasa por siete propiedades (estado versionado, lanzamiento de programas, autoridad sobre objetos, control de trabajo, transporte, reloj, evidencia), implementadas en dos backends de Linux y luego en Thalyx-Kernel sin tocar la semántica de `hacer` — una línea de despacho. Sus tiempos son los que mide la K7 de Thalyx-Kernel.',
                ),
              },
            ],
          },
        ],
      },
      {
        kind: 'failures',
        blocks: [
          {
            items: [
              {
                title: s('The remedy that disabled enforcement', 'El remedio que desactivaba la aplicación'),
                body: s(
                  'The first foreign-binary run on hardware correctly refused because the policy map was not loaded — but the remedy it suggested loaded the LSM in observe mode, where denials are logged and not applied. Nothing had ever read the map that says whether a denial is real. Now a guest is refused there too, and `thalyx enforce status` names the mode.',
                  'La primera corrida de un binario ajeno en hardware se negó correctamente porque el mapa de política no estaba cargado — pero el remedio que sugería cargaba el LSM en modo observación, donde las negaciones se registran y no se aplican. Nadie había leído nunca el mapa que dice si una negación es real. Ahora un invitado también se rechaza ahí, y `thalyx enforce status` dice en qué modo está.',
                ),
              },
              {
                title: s('A count that moved', 'Una cuenta que se movió'),
                body: s(
                  'A previous run reported 134 on a machine with no kernel built, where thirteen QEMU checks collapsed into a single NOT PROVEN line. Since then a marker and the lines under it are treated as one result.',
                  'Una corrida anterior reportó 134 en una máquina sin kernel compilado, donde trece comprobaciones de QEMU se colapsaron en una sola línea NOT PROVEN. Desde entonces un marcador y las líneas debajo se tratan como un solo resultado.',
                ),
              },
              {
                title: s('The largest model tier', 'El nivel de modelo más grande'),
                body: s(
                  'Killed for running out of memory before its first inference finished. Recorded as no measurement, not as a score of zero.',
                  'Lo mató la falta de memoria antes de terminar su primera inferencia. Se registró como sin medición, no como una puntuación de cero.',
                ),
              },
            ],
          },
        ],
      },
      {
        kind: 'notProven',
        blocks: [
          {
            list: [
              s('Model abstention: across the three measured tiers, every ambiguous utterance produced a module id instead of a clarification request. The grammar constrains the shape of an answer, never its truth.', 'Abstención del modelo: en los tres niveles medidos, cada enunciado ambiguo produjo un id de módulo en lugar de una petición de aclaración. La gramática restringe la forma de una respuesta, nunca su verdad.'),
              s('Whether the agent-facing surface makes a frontier agent do more correct work with less effort: not measured.', 'Si la superficie para agentes hace que un agente de frontera haga más trabajo correcto con menos esfuerzo: no medido.'),
              s('thalyx_watch (the filesystem watcher) has never been loaded by Thalyx’s own loader; bpftool still loads it.', 'thalyx_watch (el vigilante del sistema de archivos) nunca ha sido cargado por el loader propio de Thalyx; lo sigue cargando bpftool.'),
              s('No internal disk and no NVMe device has received an installation.', 'Ningún disco interno ni dispositivo NVMe ha recibido una instalación.'),
              s('The framebuffer screen has not been shown by any hardware yet; virtio-serial has not carried a byte (everything above it ran over a UNIX socket).', 'Ninguna máquina ha mostrado todavía la pantalla en framebuffer; virtio-serial no ha llevado un solo byte (todo lo de encima corrió sobre un socket UNIX).'),
              s('What a confined foreign binary can see needs a machine with the LSM attached, and is NOT PROVEN until the next run there.', 'Lo que un binario ajeno confinado puede ver necesita una máquina con el LSM adjunto, y está NOT PROVEN hasta la siguiente corrida ahí.'),
            ],
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            p: s(
              'A published contradiction: the founding decree says modules speak to Thalyx only through its API, but today a module is a dynamically linked Linux binary — the sandbox mounts /usr, /lib, /bin and /etc read-only and the seccomp filter permits around 120 syscalls. What holds is narrower: the Thalyx API is the only mediated surface, not the only reachable one.',
              'Una contradicción publicada: el decreto fundacional dice que los módulos solo le hablan a Thalyx por su API, pero hoy un módulo es un binario Linux enlazado dinámicamente — el sandbox monta /usr, /lib, /bin y /etc en solo lectura y el filtro seccomp permite alrededor de 120 syscalls. Lo que se sostiene es más estrecho: la API de Thalyx es la única superficie mediada, no la única alcanzable.',
            ),
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [
          {
            code: 'make -C image doctor\nmake -C image\nmake -C image store-stage\nsudo make -C image store\nmake -C image run        # boots inside QEMU\n\ncargo test --workspace\nsudo ./dev/verify.sh     # PROVEN / NOT PROVEN / FAILED, on real hardware',
          },
        ],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/thalyx` },
      { label: s('docs/STATUS.md', 'docs/STATUS.md'), href: `${GH}/thalyx/blob/main/docs/STATUS.md` },
      { label: s('docs/BOOT.md', 'docs/BOOT.md'), href: `${GH}/thalyx/blob/main/docs/BOOT.md` },
    ],
  },

  /* ================================================================ *
   * Thalyx-Kernel — full deep dive
   * ================================================================ */
  {
    slug: 'thalyx-kernel',
    depth: 'deep',
    abstract: s(
      'A from-scratch x86_64 capability microkernel for bounded, attributable delegated work: generational revocable capabilities, work-scopes, attributable IPC, ring-3 domains, SMP and a versioned durable-state service — gated phase by phase by independent checkers and compared against Linux.',
      'Un microkernel de capacidades x86_64 escrito desde cero para trabajo delegado acotado y atribuible: capacidades generacionales revocables, work-scopes, IPC atribuible, dominios en ring 3, SMP y un servicio de estado durable versionado — validado fase por fase por verificadores independientes y comparado contra Linux.',
    ),
    headline: [
      { value: 'K0–K6', label: s('complete in their stated scope', 'completas en su alcance declarado') },
      { value: '47/47', label: s('K5 gate · self-test 88/88', 'gate K5 · autoprueba 88/88') },
      { value: '17', label: s('paired native/Linux benchmarks', 'benchmarks pareados nativo/Linux') },
      { value: '8', label: s('bottlenecks found and fixed by measuring', 'cuellos de botella encontrados y corregidos midiendo') },
    ],
    caveat: s(
      'IPC scaling is still open: after the machine-wide lock was split, four pairs reach 8,518 round trips per 10 ms against 11,914 on Linux (71%) — the remaining cost is per-scope accounting along the ancestor chain.',
      'La escalabilidad de la IPC sigue abierta: tras partir el lock global, cuatro pares llegan a 8,518 idas y vueltas por 10 ms contra 11,914 en Linux (71 %) — el costo que queda es la contabilidad por scope a lo largo de la cadena de ancestros.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            items: [
              {
                title: s('Capabilities, not ambient authority', 'Capacidades, no autoridad ambiental'),
                body: s('Every object — memory, IPC endpoint, device, log — is reached through a generational, revocable handle with its own rights mask. No global namespace.', 'Cada objeto — memoria, endpoint de IPC, dispositivo, log — se alcanza con un handle generacional y revocable con su propia máscara de derechos. Sin espacio de nombres global.'),
              },
              {
                title: s('Work-scopes', 'Work-scopes'),
                body: s('A scope bounds an operation’s authority, aggregate CPU budget and lifetime. Delegated authority dies when the scope is fenced and drained; work is cancelled by closing the scope, not by hunting a process tree.', 'Un scope acota la autoridad de una operación, su presupuesto agregado de CPU y su vida. La autoridad delegada muere cuando el scope se cierra y se drena; el trabajo se cancela cerrando el scope, no persiguiendo un árbol de procesos.'),
              },
              {
                title: s('Attributable IPC', 'IPC atribuible'),
                body: s('Every call carries its origin, causal parent and charge, and writes a control-log receipt, so work crossing client → server → engine keeps who pays and who is accountable.', 'Cada llamada lleva su origen, su padre causal y su cargo, y escribe un recibo en el log de control, así que el trabajo que cruza cliente → servidor → motor conserva quién paga y quién responde.'),
              },
              {
                title: s('Domains and hardware', 'Dominios y hardware'),
                body: s('Ring-3 domains in separate address spaces with timer preemption; SMP on 4 processors with cross-CPU TLB shootdown; a user-space virtio-blk driver; a UEFI loader; one ABI schema generating Rust bindings, a C header and byte-exact fixtures; a from-scratch libc.', 'Dominios en ring 3 con espacios de direcciones separados y preempción por timer; SMP en 4 procesadores con TLB shootdown entre CPUs; un driver virtio-blk en espacio de usuario; un loader UEFI; un solo esquema de ABI que genera bindings de Rust, un header de C y fixtures exactos al byte; una libc escrita desde cero.'),
              },
              {
                title: s('Versioned durable state', 'Estado durable versionado'),
                body: s('A user-space state service publishes immutable, versioned objects with compare-and-swap on a generation. Recovery is driven by what a crash left on the medium, never by a flag the writer set.', 'Un servicio de estado en espacio de usuario publica objetos inmutables y versionados con compare-and-swap sobre una generación. La recuperación se guía por lo que un crash dejó en el medio, nunca por una bandera que puso el escritor.'),
              },
              {
                title: s('Later phases', 'Fases posteriores'),
                body: s('K5 runs Thalyx’s real semantics on this kernel with real components: QuickJS, a native validation tool, and llama.cpp as a resident engine, under rivals, cancellation and crashes.', 'K5 corre la semántica real de Thalyx sobre este kernel con componentes reales: QuickJS, una herramienta nativa de validación y llama.cpp como motor residente, bajo rivales, cancelación y crashes.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'invariants',
        blocks: [
          {
            list: [
              s('Authority is only ever reached through a capability.', 'La autoridad solo se alcanza a través de una capacidad.'),
              s('Publication is conditional on a generation; recovery reads the medium, not the writer’s intent.', 'La publicación es condicional a una generación; la recuperación lee el medio, no la intención del escritor.'),
              s('Each gate re-runs every prior gate’s criteria against the same kernel binary; K1–K6 are one binary with a different user-space package.', 'Cada gate vuelve a correr los criterios de todos los anteriores contra el mismo binario del kernel; K1–K6 son un solo binario con distinto paquete de espacio de usuario.'),
              s('A gate is a separate script reading kernel logs and decoded medium bytes — not the program’s opinion of itself.', 'Un gate es un script aparte que lee los logs del kernel y los bytes decodificados del medio — no la opinión del programa sobre sí mismo.'),
            ],
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            table: {
              head: [s('Phase', 'Fase'), s('Demonstrated', 'Demostrado'), s('Gate', 'Gate')],
              rows: [
                ['K1', s('Protected boot: ring-3 domains, timer preemption, illegal accesses contained', 'Arranque protegido: dominios ring 3, preempción por timer, accesos ilegales contenidos'), '13/13'],
                ['K2', s('Capability system: 51/51 interface operations, delegation and revocation, attributable work', 'Sistema de capacidades: 51/51 operaciones de interfaz, delegación y revocación, trabajo atribuible'), '21/21 · 28/28'],
                ['K3', s('SMP (4 CPUs), TLB shootdown, user-space virtio-blk', 'SMP (4 CPUs), TLB shootdown, virtio-blk en espacio de usuario'), '28/28 · 57/57'],
                ['K4', s('Durable versioned state surviving a crash at every write point in the matrix', 'Estado durable versionado que sobrevive a un crash en cada punto de escritura de la matriz'), '31/31 · 48/48'],
                ['K5', s('Thalyx port: QuickJS, native validation tool, resident llama.cpp', 'Port de Thalyx: QuickJS, herramienta nativa de validación, llama.cpp residente'), '47/47 · 88/88'],
                ['K6', s('17 paired benchmarks vs. Linux, 8 bottlenecks fixed, KVM campaign', '17 benchmarks pareados contra Linux, 8 cuellos corregidos, campaña en KVM'), '19/19 + 5 · 27/27'],
              ],
            },
          },
        ],
      },
      {
        kind: 'measurements',
        title: s('Measurements — native vs. Linux, same KVM machine (medians)', 'Mediciones — nativo contra Linux, misma máquina KVM (medianas)'),
        blocks: [
          {
            p: s(
              'Every benchmark declares before measuring what it may conclude: equivalent (a real speed difference), comparable (same question, different guarantees — a cost, never a “faster”), or distinct (no speed conclusion).',
              'Cada benchmark declara antes de medir qué puede concluir: equivalente (una diferencia real de velocidad), comparable (misma pregunta, garantías distintas — un costo, nunca un «más rápido») o distinto (sin conclusión de velocidad).',
            ),
          },
          {
            table: {
              head: [s('Benchmark', 'Benchmark'), s('Native', 'Nativo'), s('Linux', 'Linux'), s('Reading', 'Lectura')],
              rows: [
                [s('IPC round trip', 'Ida y vuelta de IPC'), '2.7 µs', '6.5 µs', s('Comparable, not equivalent: native also stamps origin/scope/causal parent and writes a receipt', 'Comparable, no equivalente: el nativo además sella origen/scope/padre causal y escribe un recibo')],
                [s('Map / seal / derive', 'Mapear / sellar / derivar'), '0.46×–4.7×', '1×', s('Each difference attributed to a stated guarantee difference', 'Cada diferencia atribuida a una diferencia de garantías declarada')],
                [s('Compute scaling, 4 CPUs', 'Escalado de cómputo, 4 CPUs'), '3.95×', '4.0×', s('Same shape', 'Misma forma')],
                [s('IPC scaling, 4 pairs — reference campaign', 'Escalado de IPC, 4 pares — campaña de referencia'), '1,806', '11,912', s('Round trips / 10 ms. One machine-wide lock: IPC did not scale', 'Idas y vueltas / 10 ms. Un solo lock global: la IPC no escalaba')],
                [s('IPC scaling, 4 pairs — after the lock split', 'Escalado de IPC, 4 pares — tras partir el lock'), '8,518', '11,914', s('3 rounds, not the 43 the estimator asks for; 71% of Linux', '3 rondas, no las 43 que pide el estimador; 71 % de Linux')],
                [s('Engine inference', 'Inferencia del motor'), '1.8 ms', '1.63 ms', s('~10% slower; byte-identical output in every repetition', '~10 % más lento; salida idéntica byte a byte en cada repetición')],
              ],
            },
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            items: [
              {
                title: s('IPC scalability', 'Escalabilidad de IPC'),
                body: s('The reference campaign found a single machine-wide lock serializing object-touching entries. It was then split into a per-CPU reader lock plus per-record locks; the first attempt measured worse (6,411 vs. 7,344 round trips with four pairs) until the atomic operations per round trip came down. Lock waiting is now 4% of machine time; the limit is scope accounting along the ancestor chain, and even with it neutralised in discarded probes four pairs reach 11,070 — still under Linux. Tracked as OQ-04.', 'La campaña de referencia encontró un único lock global serializando las entradas que tocan objetos. Después se partió en un lock de lectores por CPU más locks por registro; el primer intento midió peor (6,411 contra 7,344 idas y vueltas con cuatro pares) hasta que bajaron las operaciones atómicas por ida y vuelta. La espera por locks es hoy el 4 % del tiempo de máquina; el límite es la contabilidad por scope a lo largo de la cadena de ancestros, y aun neutralizándola en sondas desechadas cuatro pares llegan a 11,070 — todavía bajo Linux. Registrado como OQ-04.'),
              },
              {
                title: s('Physical hardware', 'Hardware físico'),
                body: s('Every result is QEMU (TCG for the canonical gates, KVM for K6). The kernel has never booted on physical hardware outside a VM.', 'Todo resultado es QEMU (TCG para los gates canónicos, KVM para K6). El kernel nunca ha arrancado en hardware físico fuera de una VM.'),
              },
              {
                title: s('DMA isolation', 'Aislamiento de DMA'),
                body: s('No IOMMU is programmed. The only DMA profile is declared WEAK_TRUSTED_DRIVER; the strong profile is refused outright. An untrusted DMA-capable driver is not contained.', 'No se programa ningún IOMMU. El único perfil de DMA se declara WEAK_TRUSTED_DRIVER; el perfil fuerte se rechaza directamente. Un driver no confiable con DMA no está contenido.'),
              },
              {
                title: s('Power loss', 'Pérdida de energía'),
                body: s('K4 proves the store survives the writer disappearing at any point QEMU can stop it. Real controller write caches and mains power loss are not measured and not claimed.', 'K4 prueba que el almacén sobrevive a que el escritor desaparezca en cualquier punto donde QEMU puede detenerlo. Las cachés de escritura de un controlador real y la pérdida de corriente no se midieron y no se afirman.'),
              },
              {
                title: s('Thalyx entire', 'Thalyx entero'),
                body: s('K5 runs Thalyx’s semantics with real components, not the Thalyx binary itself; no Rust compiler runs inside a domain.', 'K5 corre la semántica de Thalyx con componentes reales, no el binario de Thalyx; ningún compilador de Rust corre dentro de un dominio.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'measurements',
        title: s('K7 — measured optimisation (branch k7, not merged)', 'K7 — optimización medida (rama k7, sin fusionar)'),
        blocks: [
          {
            p: s(
              'K7 changed the kernel, the K5 link, the image and the build only where a before/after measurement could judge it, against two replicas of the same tree; a criterion passes only if its 95% interval clears the baseline’s. Final measurement of kernel 2eca0c8 on the same KVM machine.',
              'K7 cambió el kernel, el enlace de K5, la imagen y el build solo donde una medición de antes y después podía juzgarlo, contra dos réplicas del mismo árbol; un criterio pasa solo si su intervalo al 95 % supera el de la línea base. Medición final del kernel 2eca0c8 en la misma máquina KVM.',
            ),
          },
          {
            table: {
              head: [s('Measure', 'Medida'), s('Baseline (A / B)', 'Línea base (A / B)'), s('K7', 'K7')],
              rows: [
                [s('Thalyx transaction, K1 − L1 end to end (EXP-13)', 'Transacción de Thalyx, K1 − L1 de punta a punta (EXP-13)'), '26.2 / 27.2 ms', '4.447 ms [4.322, 4.932]'],
                [s('K4 calls per round of the 16 cases', 'Llamadas a K4 por ronda de los 16 casos'), '992', '739'],
                [s('Boot to LINK_READY (guest clock)', 'Arranque hasta LINK_READY (reloj del invitado)'), '579.5 / 573.7 ms', '478.2 ms'],
                [s('Boot package', 'Paquete de arranque'), '5.95 MB', '364,544 bytes'],
                [s('Clean release build', 'Build de release limpio'), '13.74 / 13.49 s', '11.93 s'],
                [s('K1–K5 TCG gates', 'Gates K1–K5 en TCG'), '281.1 / 295.5 s', '224.8 s'],
              ],
            },
          },
          {
            p: s(
              'A transaction is still 4.4 ms slower on this kernel than on Linux. Twelve of K7’s fifty original criteria were not met and were dropped from its closure; K8, open on its own branch, aims at K1 − L1 below 0 ms.',
              'Una transacción sigue siendo 4.4 ms más lenta en este kernel que en Linux. Doce de los cincuenta criterios originales de K7 no se cumplieron y se retiraron de su cierre; K8, abierta en su propia rama, apunta a K1 − L1 por debajo de 0 ms.',
            ),
          },
        ],
      },
      {
        kind: 'nonClaims',
        blocks: [
          {
            p: s(
              'It does not outperform Linux in general. Where the native number is lower, the benchmark states whether it is a like-for-like comparison or a different set of guarantees.',
              'No supera a Linux en general. Donde el número nativo es menor, el benchmark declara si es una comparación equivalente o un conjunto distinto de garantías.',
            ),
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [
          {
            code: 'python3 tools/build_image.py --phase k1            # k1 .. k6\npython3 tools/run_gates.py --platform tcg          # K1 → K5, one platform\nTHALYX_ACCEL=kvm python3 tools/run_k6.py --label baseline --rounds 6 --arms native linux linux-nomitig\npython3 tools/check_k6.py                          # re-derives the verdicts, does not trust the campaign',
          },
        ],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/thalyx-kernel` },
      { label: s('K6 evidence', 'Evidencia K6'), href: `${GH}/thalyx-kernel/blob/main/vault/evidence/k6-comparison-hardening.md` },
      { label: s('Open questions', 'Preguntas abiertas'), href: `${GH}/thalyx-kernel/blob/main/vault/roadmap/open-questions.md` },
    ],
  },

  /* ================================================================ *
   * SupaKernel — full deep dive
   * ================================================================ */
  {
    slug: 'supakernel',
    depth: 'deep',
    abstract: s(
      'A TypeScript backend runtime offering an explicit subset of Supabase Data/Auth/Storage/Realtime/Management over PostgreSQL, SQLite and PGlite through one runtime-independent semantic core — where every supported claim is a traceable chain from capability to hashed artifact.',
      'Un runtime de backend en TypeScript que ofrece un subconjunto explícito de Data/Auth/Storage/Realtime/Management de Supabase sobre PostgreSQL, SQLite y PGlite con un solo núcleo semántico independiente del runtime — donde cada afirmación soportada es una cadena trazable de la capacidad al artefacto con hash.',
    ),
    headline: [
      { value: '22', label: s('release gates', 'gates de release') },
      { value: '20', label: s('pass', 'pasan') },
      { value: '2', label: s('artifact-only', 'solo con artefacto') },
      { value: '0', label: s('failed · 0 blocked · releasable: true', 'fallidos · 0 bloqueados · releasable: true') },
    ],
    caveat: s(
      'No blanket Supabase parity, no “faster than BKND”, and no agent-DX result: each is explicitly withheld where the evidence is inconclusive or could not be produced.',
      'Nada de paridad total con Supabase, nada de «más rápido que BKND» y ningún resultado de DX con agentes: cada uno se retiene explícitamente donde la evidencia es inconclusa o no se pudo producir.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            items: [
              {
                title: s('Portable semantic core', 'Núcleo semántico portable'),
                body: s('Canonical contracts and ports (DB, blob, runtime, crypto, clock, random, fault, mail, changefeed) are dependency-free; adapters plug in real PostgreSQL, SQLite and PGlite. Package boundaries are checked, not assumed.', 'Contratos canónicos y puertos (DB, blob, runtime, crypto, reloj, aleatorio, fallos, correo, changefeed) sin dependencias; los adaptadores conectan PostgreSQL, SQLite y PGlite reales. Las fronteras entre paquetes se comprueban, no se suponen.'),
              },
              {
                title: s('Surfaces', 'Superficies'),
                body: s('Data (PostgREST-compatible), Auth (GoTrue-compatible), Storage (FS/S3/R2/OPFS), Realtime changes, and Management over MCP.', 'Data (compatible con PostgREST), Auth (compatible con GoTrue), Storage (FS/S3/R2/OPFS), cambios en Realtime y Management por MCP.'),
              },
              {
                title: s('Authorization', 'Autorización'),
                body: s('RLS enforced PG-direct on PostgreSQL, and by query rewrite on SQLite, tested against an attack corpus.', 'RLS aplicada directamente en PostgreSQL, y por reescritura de consultas en SQLite, probada contra un corpus de ataques.'),
              },
              {
                title: s('Schema', 'Esquema'),
                body: s('SchemaIR from PG AST: normalize, diff, plan, apply, journal — migrations across every adapter, and an upgrade path from SupaKernel to Supabase local.', 'SchemaIR desde el AST de PG: normalizar, comparar, planear, aplicar, registrar — migraciones en todos los adaptadores y una ruta de actualización de SupaKernel a Supabase local.'),
              },
              {
                title: s('Runtime portability', 'Portabilidad de runtime'),
                body: s('Six real runtime profiles with receipts: Node 24 baseline, Bun, Deno, workerd (D1), and Chromium (WASM SQLite, OPFS).', 'Seis perfiles de runtime reales con recibo: Node 24 como base, Bun, Deno, workerd (D1) y Chromium (SQLite en WASM, OPFS).'),
              },
            ],
          },
        ],
      },
      {
        kind: 'invariants',
        title: s('The evidence model', 'El modelo de evidencia'),
        blocks: [
          {
            code: 'claim → capability → contract § → real targets → command → artifact → hash → result → limitation',
            caption: s('A claim not listed with this full tuple is experimental / unsupported.', 'Una afirmación que no aparece con esta tupla completa es experimental / no soportada.'),
          },
        ],
      },
      {
        kind: 'evidence',
        title: s('Evidence — selected gates', 'Evidencia — gates seleccionados'),
        blocks: [
          {
            table: {
              head: [s('Gate', 'Gate'), s('Real targets', 'Targets reales'), s('Command', 'Comando')],
              rows: [
                [s('PostgreSQL support', 'Soporte PostgreSQL'), 'PostgreSQL 18.6', 'pnpm test:db:postgres'],
                [s('SQLite support', 'Soporte SQLite'), 'node:sqlite · bun:sqlite · D1 workerd · WASM Chromium', 'pnpm test:db:sqlite-matrix'],
                [s('Realtime compatibility', 'Compatibilidad Realtime'), s('client 2.115 + 4 listener runtimes + Supabase local', 'cliente 2.115 + 4 runtimes de escucha + Supabase local'), 'pnpm conformance --capability realtime'],
                [s('Authorization', 'Autorización'), s('PG-direct RLS + SQLite rewrite', 'RLS directa en PG + reescritura en SQLite'), 'pnpm test:security:attacks'],
                [s('Properties', 'Propiedades'), s('6 models, PG/SQLite', '6 modelos, PG/SQLite'), 'pnpm property:pr'],
                [s('Semantic + generated mutation', 'Mutación semántica + generada'), s('critical mutants and changed packages', 'mutantes críticos y paquetes cambiados'), 'pnpm mutation:semantic · mutation:critical'],
                [s('Fault / recovery', 'Fallos / recuperación'), s('every named fault, hard restart', 'cada fallo nombrado, reinicio duro'), 'pnpm fault:all'],
                [s('Threat / redaction', 'Amenazas / redacción'), s('canary secrets + attack corpus', 'secretos canario + corpus de ataques'), 'pnpm security:audit'],
                [s('Observability / replay', 'Observabilidad / replay'), s('failure artifacts', 'artefactos de fallo'), 'pnpm artifacts:audit'],
                [s('Reference traces', 'Trazas de referencia'), s('four upstream gate chains', 'cuatro cadenas de gates upstream'), 'pnpm trace:audit'],
                [s('Upgrade', 'Actualización'), s('SupaKernel → Supabase local', 'SupaKernel → Supabase local'), 'pnpm test:upgrade:local'],
              ],
            },
          },
        ],
      },
      {
        kind: 'failures',
        title: s('Divergences found upstream', 'Divergencias encontradas upstream'),
        blocks: [
          {
            p: s(
              'A real, three-times-replayed divergence: supabase/storage returns HTTP 400 instead of 404 for a GET of a missing object. An evidence bundle is produced; submission and upstream acceptance require human review and are not claimed.',
              'Una divergencia real, repetida tres veces: supabase/storage devuelve HTTP 400 en lugar de 404 al hacer GET de un objeto inexistente. Se produce un paquete de evidencia; el envío y la aceptación upstream requieren revisión humana y no se afirman.',
            ),
          },
        ],
      },
      {
        kind: 'nonClaims',
        blocks: [
          {
            items: [
              {
                title: s('No blanket Supabase parity', 'Nada de paridad total con Supabase'),
                body: s('Only the listed subset is supported; everything else is experimental.', 'Solo el subconjunto listado está soportado; lo demás es experimental.'),
              },
              {
                title: s('No “faster than BKND”', 'Nada de «más rápido que BKND»'),
                body: s('The benchmark validator passes, but on a shared runner the verdict is inconclusive. A competitive claim needs a dedicated runner.', 'El validador del benchmark pasa, pero en un runner compartido el veredicto es inconcluso. Una afirmación competitiva necesita un runner dedicado.'),
              },
              {
                title: s('No agent-DX result', 'Ningún resultado de DX con agentes'),
                body: s('A fixed-model A/B comparison needs a provider credential the owner supplies. The harness is validated with a deterministic scripted agent; no DX claim is made.', 'Una comparación A/B con modelo fijo necesita una credencial de proveedor que aporta el dueño. El harness se validó con un agente guionado determinista; no se hace ninguna afirmación de DX.'),
              },
              {
                title: s('No fabricated upstream acceptance', 'Ninguna aceptación upstream inventada'),
                body: s('Evidence bundles exist; acceptance does not, and is not reported as if it did. Packages stay private pending a naming review.', 'Los paquetes de evidencia existen; la aceptación no, y no se reporta como si existiera. Los paquetes siguen privados en espera de una revisión de nombre.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [
          {
            code: 'corepack pnpm install --frozen-lockfile\npnpm verify:provenance\npnpm check:boundaries\npnpm typecheck && pnpm lint && pnpm test\npnpm release:audit          # regenerates release/manifest.json and acceptance.json',
          },
        ],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/supakernel` },
      { label: s('release/claims.md', 'release/claims.md'), href: `${GH}/supakernel/blob/main/release/claims.md` },
      { label: s('release/acceptance.json', 'release/acceptance.json'), href: `${GH}/supakernel/blob/main/release/acceptance.json` },
    ],
  },

  /* ================================================================ *
   * SupaDiff — full deep dive
   * ================================================================ */
  {
    slug: 'supadiff',
    depth: 'deep',
    abstract: s(
      'Compatibility is observable behavior. A deterministic, capability-aware runner that executes one scenario against Supalite and real Supabase targets, redacts and projects the observations, and classifies every difference into a closed taxonomy.',
      'La compatibilidad es comportamiento observable. Un runner determinista y consciente de capacidades que ejecuta un escenario contra Supalite y targets reales de Supabase, oculta y proyecta las observaciones y clasifica cada diferencia en una taxonomía cerrada.',
    ),
    headline: [
      { value: '2', label: s('real, reproducible cross-target bugs registered', 'bugs reales y reproducibles entre targets, registrados') },
      { value: 'L0–L14', label: s('architecture layers implemented', 'capas de la arquitectura implementadas') },
      { value: '4', label: s('target families: fake, Supalite, supabase-local, supabase-hosted', 'familias de targets: falso, Supalite, supabase-local, supabase-hosted') },
    ],
    caveat: s(
      'Realtime, Edge Functions and hosted `lite upgrade` transitions are outside what has been exercised; hosted ephemeral projects have no CI gate.',
      'Realtime, Edge Functions y las transiciones `lite upgrade` a hosted están fuera de lo ejercitado; los proyectos hosted efímeros no tienen gate de CI.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'ScenarioSpec → validation → canonical ExecutionPlan\n  → deterministic execution  (fake · Supalite · supabase-local · supabase-hosted)\n  → raw observations → redaction → semantic observations\n  → semantic comparison → divergence classification\n  → deterministic artifact\n  → offline compare / inspect / replay / reduce / verify-upgrade',
          },
          {
            items: [
              {
                title: s('Real targets', 'Targets reales'),
                body: s('Exact-pinned @supabase/lite 0.9.0 across four backends; a full Supabase stack (Postgres, GoTrue, PostgREST, Storage, Kong) brought up by the pinned supabase CLI 2.116.0 over Docker; and an opt-in real hosted project via the Management API.', '@supabase/lite 0.9.0 fijado exacto en cuatro backends; un stack completo de Supabase (Postgres, GoTrue, PostgREST, Storage, Kong) levantado por el supabase CLI 2.116.0 fijado sobre Docker; y un proyecto hosted real, opcional, vía la Management API.'),
              },
              {
                title: s('Beyond comparison', 'Más allá de comparar'),
                body: s('A dogfood fault lab with replay; a state-aware reducer that shrinks a failing scenario; seeded scenario generation; and upgrade verification for the Supalite → Supabase-local transition.', 'Un laboratorio de fallos propio con replay; un reductor consciente del estado que encoge un escenario que falla; generación de escenarios con semilla; y verificación de la transición Supalite → Supabase-local.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'invariants',
        blocks: [
          {
            list: [
              s('Outcomes are a closed set: match-exact, match-semantic, accepted-approximation, unsupported, known-divergence, new-divergence, inconclusive. There is no “expected difference” bucket.', 'Los resultados son un conjunto cerrado: match-exact, match-semantic, accepted-approximation, unsupported, known-divergence, new-divergence, inconclusive. No hay un cajón de «diferencia esperada».'),
              s('A registry entry only excuses a failure when its predicate evaluates true against the observed facts — never on error text alone.', 'Una entrada del registro solo excusa un fallo cuando su predicado da verdadero contra los hechos observados — nunca solo por el texto del error.'),
              s('More than one matching entry is inconclusive, never picked arbitrarily; an expired entry yields new-divergence plus a diagnostic.', 'Más de una entrada coincidente es inconcluso, nunca se elige al azar; una entrada vencida produce new-divergence más un diagnóstico.'),
              s('Wildcard version ranges and wildcard observable selectors are rejected.', 'Se rechazan rangos de versión comodín y selectores de observables comodín.'),
              s('Upgrade verification is dry-run by default; nothing is provisioned or mutated without --execute.', 'La verificación de actualización es simulada por defecto; nada se provisiona ni se muta sin --execute.'),
            ],
          },
        ],
      },
      {
        kind: 'evidence',
        title: s('Findings', 'Hallazgos'),
        blocks: [
          {
            items: [
              {
                title: s('signedUrl vs. signedURL', 'signedUrl contra signedURL'),
                body: s(
                  'Supalite’s storage sign endpoint returns the key signedUrl; Supabase Storage returns signedURL, which is what the official client reads. Through Supalite the client builds an undefined URL and the redeem returns HTTP 200 with Supalite’s admin HTML — a successful-looking response carrying the wrong bytes. Registered as two known-divergences on /bytesDigest and /contentLength.',
                  'El endpoint de firma de Supalite devuelve la llave signedUrl; Supabase Storage devuelve signedURL, que es la que lee el cliente oficial. A través de Supalite el cliente construye una URL indefinida y el canje devuelve HTTP 200 con el HTML de administración de Supalite — una respuesta que parece exitosa con los bytes equivocados. Registrado como dos known-divergences en /bytesDigest y /contentLength.',
                ),
              },
              {
                title: s('lite upgrade loses the serial sequence', 'lite upgrade pierde la secuencia serial'),
                body: s(
                  'Migrating a file-backed Supalite project to Supabase-local moves the rows correctly but leaves the destination’s serial sequence at its start value, so the first unqualified insert after upgrade collides on a duplicate key. Reported upstream as dswbx/lite-projects#69.',
                  'Migrar un proyecto de Supalite respaldado en archivo a Supabase-local mueve bien las filas pero deja la secuencia serial del destino en su valor inicial, así que el primer insert sin id después de actualizar choca con una llave duplicada. Reportado upstream como dswbx/lite-projects#69.',
                ),
              },
            ],
          },
          {
            p: s(
              'Upgrade verification also checks, on the real transition: source untouched, baseline retained, row IDs and Auth subject preserved, deliberate corruption detected, sessions not preserved (the actor re-authenticates as the same subject), and RLS behavior in lockstep before and after.',
              'La verificación de actualización también comprueba, sobre la transición real: origen intacto, línea base conservada, ids de filas y sujeto de Auth preservados, corrupción deliberada detectada, sesiones no preservadas (el actor se vuelve a autenticar como el mismo sujeto) y comportamiento de RLS idéntico antes y después.',
            ),
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('Storage preservation across upgrade is unsupported, and rejected before any mutation when required.', 'La preservación de Storage en la actualización no está soportada, y se rechaza antes de mutar nada cuando se exige.'),
              s('Hosted sign-up uses the GoTrue admin API plus password grant, not the public mailer flow (ADR 0003).', 'El registro en hosted usa la API de administración de GoTrue más password grant, no el flujo público por correo (ADR 0003).'),
              s('The hosted cleanup gate proves the owned-resource census returns to empty, not that the project is byte-for-byte identical to its initial image.', 'El gate de limpieza en hosted prueba que el censo de recursos propios vuelve a vacío, no que el proyecto sea idéntico byte a byte a su imagen inicial.'),
              s('Realtime, Edge Functions, a UI, generic fuzzing and a generic database reducer were never in scope.', 'Realtime, Edge Functions, una interfaz, fuzzing genérico y un reductor genérico de bases de datos nunca estuvieron en el alcance.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [
          {
            code: 'supadiff verify-upgrade                                   # dry-run, mutates nothing\nsupadiff verify-upgrade --supalite-version 0.10.0 --execute --output json\n\npnpm test:integration:supalite            # L6, no Docker\npnpm test:integration:peer-storage        # L11, needs Docker\npnpm release:evidence                     # L14',
          },
        ],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/supadiff` },
      { label: s('docs/DIVERGENCES.md', 'docs/DIVERGENCES.md'), href: `${GH}/supadiff/blob/main/docs/DIVERGENCES.md` },
      { label: s('docs/LIMITATIONS.md', 'docs/LIMITATIONS.md'), href: `${GH}/supadiff/blob/main/docs/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * Ferrol — full deep dive
   * ================================================================ */
  {
    slug: 'ferrol',
    depth: 'deep',
    abstract: s(
      'A modular monolith (Next.js, PostgreSQL, Drizzle) with a pure domain for pricing, catalogue and fiscal rules. Its engineering story is what happened when it met real supplier files, a real 12,000-product catalogue and Mexican tax law: assumptions that passed synthetic tests failed, and each failure became a rule and a regression test.',
      'Un monolito modular (Next.js, PostgreSQL, Drizzle) con un dominio puro para precios, catálogo y reglas fiscales. Su historia técnica es lo que pasó cuando se encontró con archivos reales de proveedores, un catálogo real de 12,000 productos y la ley fiscal mexicana: suposiciones que pasaban pruebas sintéticas fallaron, y cada fallo se volvió una regla y una prueba de regresión.',
    ),
    headline: [
      { value: '12,027', label: s('products in the first grouping run against the production database', 'productos en la primera corrida del agrupador contra la base de producción') },
      { value: '1,642', label: s('visual families', 'familias visuales') },
      { value: '1,800', label: s('image searches needed', 'búsquedas de imagen necesarias') },
      { value: '85%', label: s('searches saved', 'búsquedas ahorradas') },
    ],
    caveat: s(
      'Fiscal conformity against the official artifacts is not demonstrated: the machinery exists, but acquiring the official files was blocked by the environment’s network, and no PAC sandbox credentials exist.',
      'La conformidad fiscal contra los artefactos oficiales no está demostrada: la maquinaria existe, pero la obtención de los archivos oficiales quedó bloqueada por la red del entorno, y no hay credenciales de sandbox de ningún PAC.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            p: s(
              'One deployable application serving the public catalogue, an authenticated admin panel and internal routes. Layers are interface → application → domain, with infrastructure implementing ports. The domain imports nothing from infrastructure or interface, enforced by an import-boundary lint rule. A port exists only when there are two real implementations (e.g. PostgreSQL full-text + trigram search and a deterministic in-memory search for tests).',
              'Una sola aplicación desplegable que sirve el catálogo público, un panel de administración autenticado y rutas internas. Las capas son interfaz → aplicación → dominio, con infraestructura implementando puertos. El dominio no importa nada de infraestructura ni de interfaz, y lo hace cumplir una regla de lint de límites de importación. Un puerto solo existe cuando hay dos implementaciones reales (p. ej. búsqueda de texto completo + trigramas en PostgreSQL y una búsqueda determinista en memoria para pruebas).',
            ),
          },
          {
            items: [
              {
                title: s('Money and prices', 'Dinero y precios'),
                body: s('Money is exact by contract. Prices derive from cost through per-list rules; trade accounts see their own lists, and private prices are isolated from the public cache.', 'El dinero es exacto por contrato. Los precios se derivan del costo con reglas por lista; las cuentas comerciales ven sus propias listas, y los precios privados están aislados de la caché pública.'),
              },
              {
                title: s('Requests before links', 'La solicitud antes que el enlace'),
                body: s('A customer request is written, with its folio, before the WhatsApp link exists; only the confirmation page composes the link.', 'La solicitud del cliente queda escrita, con su folio, antes de que exista el enlace de WhatsApp; solo la página de confirmación compone el enlace.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'failures',
        title: s('What real data broke', 'Lo que rompieron los datos reales'),
        blocks: [
          {
            items: [
              {
                title: s('Valid OOXML rejected', 'OOXML válido rechazado'),
                body: s('A new supplier workbook used the x: namespace prefix (<x:sheet>, <x:row>, <x:c>). The reader only accepted unprefixed tags. It now accepts both.', 'Un libro nuevo de un proveedor usaba el prefijo de espacio de nombres x: (<x:sheet>, <x:row>, <x:c>). El lector solo aceptaba etiquetas sin prefijo. Ahora acepta ambas.'),
              },
              {
                title: s('A price read a thousand times too large', 'Un precio leído mil veces más grande'),
                body: s('A numeric cell like 99.735 has a text form indistinguishable from a typed “1,234”, so it could be read as 99735. The cell-to-text step now appends a trailing zero that keeps the value and removes the ambiguity; the thousands convention for typed text is unchanged.', 'Una celda numérica como 99.735 tiene una forma en texto indistinguible de un «1,234» tecleado, así que podía leerse como 99735. El paso de celda a texto ahora agrega un cero final que conserva el valor y quita la ambigüedad; la convención de millares para texto tecleado no cambió.'),
              },
              {
                title: s('A screw with a browser’s picture', 'Un tornillo con la foto de un navegador'),
                body: s('“TOR SOCKET C/CILINDRO NGO NC - 1/4-20 x 4” got a screenshot of “Download Tor Browser”: the supplier abbreviates TORNILLO as TOR, and the pipeline trusted the search engine’s first usable result. The ranking was correct; the question was ambiguous.', '«TOR SOCKET C/CILINDRO NGO NC - 1/4-20 x 4» recibió una captura de «Download Tor Browser»: el proveedor abrevia TORNILLO como TOR, y el pipeline confiaba en el primer resultado utilizable del buscador. El orden era correcto; la pregunta era ambigua.'),
              },
              {
                title: s('False context in queries', 'Contexto falso en las consultas'),
                body: s('Queries appended “ferreteria” when name and category were uninformative. The catalogue also carries automotive parts, so an oxygen sensor was being searched as hardware. Against real data the word did not narrow the universe — it changed it. It was removed; a query without an anchor now says so.', 'Las consultas agregaban «ferreteria» cuando el nombre y la categoría no decían nada. El catálogo también trae refacciones automotrices, así que un sensor de oxígeno se buscaba como ferretería. Con datos reales la palabra no acotaba el universo — lo cambiaba. Se quitó; una consulta sin ancla ahora lo dice.'),
              },
              {
                title: s('Qualifiers normalized away', 'Calificativos borrados al normalizar'),
                body: s('C/ expands to “con”, a stopword, so C/C vanished and two supplier articles — two keys, two prices — shared one photo inside a 367-product family. S/ (“sin”, a negation) was erased the same way. Unknown qualifiers are now kept and split the family.', 'C/ se expande a «con», palabra vacía, así que C/C desaparecía y dos artículos del proveedor — dos claves, dos precios — compartían una foto dentro de una familia de 367 productos. S/ («sin», una negación) se borraba igual. Los calificativos desconocidos ahora se conservan y separan la familia.'),
              },
              {
                title: s('The invoice XML never reached the customer', 'El XML de la factura nunca le llegaba al cliente'),
                body: s('The WhatsApp Cloud adapter uploaded the first attachment and silently dropped the rest. The end-to-end test checked that PDF and XML carried the same fiscal folio, not that both were sent. Now the PDF is attached and the XML goes through a signed, expiring HTTPS link; the adapter fails loudly with two attachments.', 'El adaptador de WhatsApp Cloud subía el primer adjunto y descartaba el resto en silencio. La prueba de punta a punta comprobaba que PDF y XML llevaran el mismo folio fiscal, no que los dos salieran. Ahora el PDF va adjunto y el XML por un enlace HTTPS firmado y con caducidad; el adaptador falla ruidosamente con dos adjuntos.'),
              },
              {
                title: s('A payment complement missing from the signed string', 'Un complemento de pago fuera de la cadena firmada'),
                body: s('Of nine fiscal defects found in one correctness pass, the worst: the payment complement was written into the XML but did not contribute to the cadena original, so every payment receipt was sealed over text that mentioned neither the payment nor the invoices it settled. The function existed, was tested in isolation, and nothing called it.', 'De nueve defectos fiscales encontrados en una pasada de corrección, el peor: el complemento de pagos se escribía en el XML pero no aportaba a la cadena original, así que todo comprobante de pago se sellaba sobre un texto que no mencionaba ni el pago ni las facturas que saldaba. La función existía, estaba probada en aislamiento, y nadie la llamaba.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'architecture',
        title: s('Image pipeline, rebuilt from evidence', 'Pipeline de imágenes, rehecho a partir de la evidencia'),
        blocks: [
          {
            items: [
              {
                title: s('Vocabulary layer', 'Capa de vocabulario'),
                body: s('Expands supplier abbreviations, recognises measures (1/4-20, 5/16-18, M8 x 40) and guarantees the query names the part.', 'Expande las abreviaturas del proveedor, reconoce medidas (1/4-20, 5/16-18, M8 x 40) y garantiza que la consulta nombre la pieza.'),
              },
              {
                title: s('Evidence scoring', 'Puntuación por evidencia'),
                body: s('A result is kept by accumulated evidence, not rank: part name 3, attribute 1, measure 1, brand 2, key 4, an other-world word −4; threshold 3. “Download Tor Browser” scores −12. Below threshold, the product stays without a photo and the reason is recorded. No extra requests: only title, page URL and file name are read.', 'Un resultado se conserva por evidencia acumulada, no por posición: nombre de la pieza 3, atributo 1, medida 1, marca 2, clave 4, palabra de otro mundo −4; umbral 3. «Download Tor Browser» suma −12. Bajo el umbral, el producto se queda sin foto y se registra el motivo. Sin peticiones extra: solo se lee título, dirección de la página y nombre del archivo.'),
              },
              {
                title: s('Visual family as a unit of work', 'La familia visual como unidad de trabajo'),
                body: s('Coordinated in the database with two columns on the task table (family_key, available_at), no new table: if another worker holds the family the task is deferred; if the family has a photo the task arrives with it; if it was searched and had none, it closes without another search.', 'Se coordina en la base con dos columnas en la tabla de tareas (family_key, available_at), sin tabla nueva: si otro obrero tiene la familia la tarea se aplaza; si la familia ya tiene foto la tarea llega con ella; si ya se buscó y no había, se cierra sin otra búsqueda.'),
              },
              {
                title: s('Adaptive backoff; blocks are not “no image”', 'Backoff adaptativo; un bloqueo no es «sin imagen»'),
                body: s('One search engine with a shared adaptive clock: shared spacing, a penalty that doubles, relaxing after a streak, giving up after six blocks. A blocked request returns the task to the queue unspent — a 403 never becomes “this product has no photo”.', 'Un solo buscador con un reloj adaptativo compartido: espaciado común, castigo que se duplica, aflojar tras una racha, rendirse a los seis bloqueos. Una petición bloqueada devuelve la tarea a la cola sin gastarse — un 403 nunca se vuelve «este producto no tiene foto».'),
              },
              {
                title: s('One policy, two runtimes', 'Una política, dos runtimes'),
                body: s('The phone-side script receives query, family and rubric from the domain and only sums; a shared case file is tested on both sides to prove they reach the same verdict.', 'El script del teléfono recibe consulta, familia y rúbrica del dominio y solo suma; un archivo de casos compartido se prueba en los dos lados para demostrar que llegan al mismo veredicto.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'architecture',
        title: s('The commercial engine (since 2026-09-25)', 'El motor comercial (desde 2026-09-25)'),
        blocks: [
          {
            code: 'WhatsApp Cloud API → contact (by normalised phone) → opportunity (owns stage and outcome)\n  → request → quote (frozen price from the engine) → won / lost\nAI agent: reads keys, lists and photos into the real catalogue → draft quote → a person confirms\ncoexistence: a reply from the WhatsApp Business app (echo) silences the agent on that chat',
          },
          {
            p: s(
              'One representation of the sale for every channel: company, contact, opportunity, request, quote. Acquisition captures where a visit came from so a won quote can be reported back to Google and Meta; B2B prospecting keeps facts with a source apart from what the model infers. The panel was redesigned with colour used only for meaning: amber waits for someone, red failed, green done, a dotted slate frame marks what an AI inferred or proposes.',
              'Una sola representación de la venta para todos los canales: empresa, contacto, oportunidad, solicitud, cotización. La adquisición registra de dónde vino una visita para devolverle a Google y Meta una cotización ganada; la prospección B2B separa los hechos con fuente de lo que infiere el modelo. El panel se rediseñó con color solo para significar: ámbar espera a alguien, rojo falló, verde hecho, un marco pizarra punteado marca lo que una IA infirió o propone.',
            ),
          },
        ],
      },
      {
        kind: 'measurements',
        blocks: [
          {
            table: {
              head: [s('Measurement', 'Medición'), s('Result', 'Resultado')],
              rows: [
                [s('First grouping run against the production database (no network)', 'Primera corrida del agrupador contra la base de producción (sin red)'), s('12,027 products → 1,642 families → 1,800 searches; 85% saved', '12,027 productos → 1,642 familias → 1,800 búsquedas; 85 % ahorrado')],
                [s('Effect of keeping C/C, on a sample built to exaggerate it (625 rows)', 'Efecto de conservar C/C, sobre una muestra construida para exagerarlo (625 renglones)'), s('21 → 24 families: +1 per variant, not per product', '21 → 24 familias: +1 por variante, no por producto')],
              ],
            },
          },
        ],
      },
      {
        kind: 'evidence',
        title: s('Fiscal correctness', 'Corrección fiscal'),
        blocks: [
          {
            list: [
              s('XSD validation with a real validator (xmllint, libxml2), deliberately kept off the emission path so a missing package cannot stop invoicing.', 'Validación XSD con un validador real (xmllint, libxml2), deliberadamente fuera del camino de emisión para que un paquete faltante no detenga la facturación.'),
              s('The cadena original is computed with the tax authority’s official XSLT, not a hand reimplementation. Without that artifact, Ferrol does not emit.', 'La cadena original se calcula con la XSLT oficial de la autoridad, no con una reimplementación a mano. Sin ese artefacto, Ferrol no emite.'),
              s('Official artifacts are installed with declared provenance, and their SHA-256 is checked on every use; the conformance run prints the hash of each artifact it used.', 'Los artefactos oficiales se instalan con procedencia declarada, y su SHA-256 se comprueba en cada uso; la corrida de conformidad imprime el hash de cada artefacto que usó.'),
              s('The seal is verified against the certificate embedded in the XML itself.', 'El sello se verifica contra el certificado que el propio XML lleva dentro.'),
              s('Metamorphic test: changing a payment’s amount, its date or the invoice total must change the cadena and the seal. With a stylesheet that ignores the complement installed on purpose, it does not — reproducing the old defect to prove the test would catch it.', 'Prueba metamórfica: cambiar el monto de un pago, su fecha o el total del comprobante tiene que cambiar la cadena y el sello. Con una hoja que ignora el complemento instalada a propósito, no cambia — reproduce el defecto anterior para demostrar que la prueba lo vería.'),
              s('DIOT (a positional file) is re-read field by field before delivery: in positional formats the real error is a shift, not a bad value.', 'La DIOT (un archivo posicional) se relee campo por campo antes de entregarse: en formatos posicionales el error real es un corrimiento, no un dato malo.'),
            ],
          },
        ],
      },
      {
        kind: 'notProven',
        blocks: [
          {
            list: [
              s('Conformance of XML and cadena against the official artifacts: the machinery is in place, the conformance is not demonstrated — the official files could not be downloaded in the development environment.', 'Conformidad del XML y la cadena contra los artefactos oficiales: la maquinaria está, la conformidad no está demostrada — los archivos oficiales no se pudieron descargar en el entorno de desarrollo.'),
              s('No PAC (certified provider) sandbox has been used, and no SOAP adapter was written against a contract nobody could read.', 'No se ha usado el sandbox de ningún PAC, y no se escribió ningún adaptador SOAP contra un contrato que nadie pudo leer.'),
              s('The rebuilt image search had not yet run its sample against the real catalogue when it was documented; the grouping numbers above measure the grouper, not photo quality.', 'La búsqueda de imágenes rehecha todavía no había corrido su muestra contra el catálogo real cuando se documentó; los números del agrupador miden el agrupador, no la calidad de las fotos.'),
              s('The last acceptance criterion of the production stage — domain and VPS — depends on external infrastructure.', 'El último criterio de aceptación de la etapa de producción — dominio y VPS — depende de infraestructura externa.'),
            ],
          },
        ],
      },
    ],
    sources: [],
  },

  /* ================================================================ *
   * Orux — technical breakdown
   * ================================================================ */
  {
    slug: 'orux',
    depth: 'breakdown',
    abstract: s(
      'A realtime coordination layer over real Git repositories: ownership reinterprets edits as proposals, and saving triggers a semantic impact analysis that degrades explicitly across LSP, AST, tree-sitter and regex tiers.',
      'Una capa de coordinación en tiempo real sobre repositorios Git reales: el ownership reinterpreta las ediciones como propuestas, y al guardar se dispara un análisis de impacto semántico que se degrada explícitamente entre niveles LSP, AST, tree-sitter y regex.',
    ),
    headline: [
      { value: '500+', label: s('automated tests', 'pruebas automatizadas') },
      { value: '4', label: s('analysis tiers, deepest available per file', 'niveles de análisis, el más profundo disponible por archivo') },
    ],
    caveat: s(
      'The hosted product was shut down; the repository is an engineering record that runs locally, not a live service.',
      'El producto hospedado se apagó; el repositorio es un registro de ingeniería que corre en local, no un servicio en vivo.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            figure: 'orux-flow',
            zoom: 'lg',
            alt: s(
              'Diagram: an edit to an owned file applies live, otherwise it stays local as a tentative change; Ctrl+S runs the impact analysis; the owner gets a diff to approve, and affected owners get an impact notice.',
              'Diagrama: una edición a un archivo propio se aplica en vivo; si no, se queda local como cambio tentativo; Ctrl+S corre el análisis de impacto; el dueño recibe un diff para aprobar y los dueños afectados un aviso de impacto.',
            ),
            caption: s('How a change moves: ownership decides what an edit means; Ctrl+S is the checkpoint.', 'Cómo se mueve un cambio: el ownership decide qué significa una edición; Ctrl+S es el punto de control.'),
          },
          {
            table: {
              head: [s('Tier', 'Nivel'), s('Engine', 'Motor'), s('Job', 'Trabajo')],
              rows: [
                ['0', 'LSP — pyright, typescript-language-server, gopls, rust-analyzer', s('Fan-out: who really references the symbol', 'Fan-out: quién referencia realmente el símbolo')],
                ['1', s('Python’s own ast', 'El ast propio de Python'), s('Detection: isolate signature and public surface', 'Detección: aislar firma y superficie pública')],
                ['2', 'tree-sitter (JS/TS, Go, Rust)', s('Detection without a stdlib parser', 'Detección sin parser en la stdlib')],
                ['3', 'regex', s('The floor: no file goes unanalysed', 'El piso: ningún archivo queda sin analizar')],
              ],
            },
          },
          {
            p: s(
              'Multi-team runtime: a TeamRuntime owns everything alive for one team — workspace, presence, ownership, proposals, LSP sessions, locks — and nothing crosses teams. The backend is strictly hexagonal (domain, application, ports, inbound/outbound adapters) with one composition root. Underneath, each workspace is a real Git repo; credentials are ephemeral.',
              'Runtime multiequipo: un TeamRuntime es dueño de todo lo vivo de un equipo — workspace, presencia, ownership, propuestas, sesiones LSP, locks — y nada cruza entre equipos. El backend es hexagonal estricto (dominio, aplicación, puertos, adaptadores de entrada/salida) con una sola raíz de composición. Debajo, cada workspace es un repo Git real; las credenciales son efímeras.',
            ),
          },
        ],
      },
      {
        kind: 'failures',
        title: s('Learned the hard way', 'Aprendido a golpes'),
        blocks: [
          {
            p: s(
              'pyright’s documentSymbol does not fill in a signature, so an LSP can say who is affected but not what changed. Detection and fan-out were split into different tiers, and the client is told which tier answered — a component that degrades silently is invisible in production.',
              'El documentSymbol de pyright no llena la firma, así que un LSP puede decir a quién afecta pero no qué cambió. Detección y fan-out se separaron en niveles distintos, y al cliente se le dice qué nivel respondió — un componente que se degrada en silencio es invisible en producción.',
            ),
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('No conflict resolution by design: the thesis is preventing the collision; CRDTs were considered and rejected.', 'Sin resolución de conflictos por diseño: la tesis es evitar la colisión; los CRDT se consideraron y descartaron.'),
              s('No offline mode: shared live state is the foundation.', 'Sin modo offline: el estado compartido en vivo es el cimiento.'),
              s('A few tests assert degraded behaviour in a sandbox without tree-sitter grammars or language servers, so they fail where the full toolchain is installed.', 'Algunas pruebas afirman el comportamiento degradado en un sandbox sin gramáticas de tree-sitter ni servidores de lenguaje, así que fallan donde está instalada la cadena completa.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'cd backend && pip install -e ".[dev]" && python -m orux.server   # ws://localhost:8765\ncd frontend/ide && npm install && npm run dev                    # http://localhost:5173/app/\ncd backend && pytest' }],
      },
    ],
    sources: [{ label: s('Repository', 'Repositorio'), href: `${GH}/orux` }],
  },

  /* ================================================================ *
   * Índice Cero — technical breakdown
   * ================================================================ */
  {
    slug: 'indice-cero',
    depth: 'breakdown',
    abstract: s(
      'A multi-language learn-to-code platform where the course is the source of truth for language, compiler, editor, diagnostics and metrics; student code is executed remotely through a swappable executor and graded against visible and hidden test cases.',
      'Una plataforma multilenguaje para aprender a programar donde el curso es la fuente de verdad del lenguaje, el compilador, el editor, los diagnósticos y las métricas; el código del estudiante se ejecuta de forma remota con un executor intercambiable y se califica contra casos de prueba visibles y ocultos.',
    ),
    headline: [
      { value: '4', label: s('courses', 'cursos') },
      { value: '276', label: s('lessons in 56 units', 'lecciones en 56 unidades') },
      { value: '1,187', label: s('lesson steps', 'pasos de lección') },
      { value: '227', label: s('practice exercises', 'prácticas') },
    ],
    caveat: s(
      'Execution depends on an external executor service (public Wandbox by default); grading is only as available as that provider.',
      'La ejecución depende de un servicio executor externo (Wandbox público por defecto); la calificación solo está tan disponible como ese proveedor.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            table: {
              head: [s('Course', 'Curso'), s('Language / executor', 'Lenguaje / executor'), s('Content', 'Contenido')],
              rows: [
                [s('C++ from zero', 'C++ desde cero'), 'C++ · cpp17-wandbox', s('10 units · 67 lessons · 80 practices', '10 unidades · 67 lecciones · 80 prácticas')],
                [s('Object-oriented programming', 'Programación orientada a objetos'), 'C# · csharp-mono-6.12', s('16 units (14 published) · 73 lessons · 64 practices', '16 unidades (14 publicadas) · 73 lecciones · 64 prácticas')],
                [s('Software development models and methods', 'Modelos y métodos de desarrollo de software'), 'C# · csharp-mono-6.12', s('10 units · 44 lessons · 32 practices', '10 unidades · 44 lecciones · 32 prácticas')],
                [s('Databases', 'Bases de datos'), 'SQL · sql-sqlite3-wandbox', s('20 units · 92 lessons · 51 practices', '20 unidades · 92 lecciones · 51 prácticas')],
              ],
            },
          },
          {
            items: [
              {
                title: s('The course is the source of truth', 'El curso es la fuente de verdad'),
                body: s('Editor mode, highlighting, diagnostics, the compiler used for grading and metric grouping all come from the course definition — never from what the client sends.', 'El modo del editor, el resaltado, los diagnósticos, el compilador con el que se califica y el agrupamiento de métricas salen de la definición del curso — nunca de lo que mande el cliente.'),
              },
              {
                title: s('Executor abstraction', 'Abstracción del executor'),
                body: s('getCodeExecutor() selects Wandbox (default), Piston or Judge0, public or self-hosted, from configuration. Changing provider is an environment variable, not a refactor.', 'getCodeExecutor() elige Wandbox (por defecto), Piston o Judge0, públicos o propios, desde la configuración. Cambiar de proveedor es una variable de entorno, no un refactor.'),
              },
              {
                title: s('Typed content', 'Contenido tipado'),
                body: s('Lessons live in typed TypeScript, not a CMS: errors surface at compile time. The seed upserts, so reloading a course never erases anyone’s progress.', 'Las lecciones viven en TypeScript tipado, no en un CMS: los errores salen en compilación. El seed hace upsert, así que recargar un curso nunca borra el progreso de nadie.'),
              },
              {
                title: s('One path for progress', 'Una sola vía para el progreso'),
                body: s('completeStep and submitExercise are Server Actions and the only places XP, streaks and lesson completion change.', 'completeStep y submitExercise son Server Actions y los únicos lugares donde cambian el XP, la racha y la lección completada.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            figure: 'indice-lesson',
            zoom: 'lg',
            alt: s(
              'A lesson step from Unit 3: the explanation of int, double and char, an editor with the example, and the console showing the program’s real output.',
              'Un paso de la Unidad 3: la explicación de int, double y char, un editor con el ejemplo y la consola con la salida real del programa.',
            ),
            caption: s('The console is the program’s actual output after compiling and running, not a transcript.', 'La consola es la salida real del programa tras compilarlo y ejecutarlo, no una transcripción.'),
          },
          {
            p: s(
              'A challenge is not self-graded: it is compiled and run against input/output cases, including hidden ones, and the result decides whether the lesson is completed. Feedback aligns expected against actual output and reports the first diverging line and column.',
              'Un reto no se autoevalúa: se compila y se ejecuta contra casos de entrada/salida, incluidos ocultos, y el resultado decide si la lección se completa. La retroalimentación alinea la salida esperada con la obtenida y reporta la primera línea y columna donde divergen.',
            ),
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'npm install\nnpm run db:push && npm run db:seed    # 4 courses, 56 units\nnpm run lint && npm run typecheck && npm test' }],
      },
    ],
    sources: [{ label: s('Repository', 'Repositorio'), href: `${GH}/cpp-ceti` }],
  },

  /* ================================================================ *
   * Studymation — technical breakdown
   * ================================================================ */
  {
    slug: 'studymation',
    depth: 'breakdown',
    abstract: s(
      'A document-generation pipeline where the assignment and rubric become an executable contract: steps are selected by a generation profile, citations are discovered, ranked and revalidated or explicitly marked missing, and the finished .docx is audited against the contract and a quality gate.',
      'Un pipeline de generación de documentos donde la consigna y la rúbrica se vuelven un contrato ejecutable: los pasos se eligen con un perfil de generación, las citas se descubren, se ordenan y se revalidan o se marcan explícitamente como faltantes, y el .docx terminado se audita contra el contrato y un quality gate.',
    ),
    headline: [
      { value: '3', label: s('citation sources: Semantic Scholar, Crossref, Brave', 'fuentes de citas: Semantic Scholar, Crossref, Brave') },
      { value: 'found=false', label: s('recorded, with reasons, when no source survives', 'registrado, con motivos, cuando no sobrevive ninguna fuente') },
    ],
    caveat: s(
      'The published document capture uses fixture prose: the environment that produced it had no model keys.',
      'La captura publicada del documento usa prosa de fixture: el entorno que la produjo no tenía llaves de modelo.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'structure → content → contract validation → citations → assembly → quality gate',
          },
          {
            items: [
              {
                title: s('Dynamic pipeline', 'Pipeline dinámico'),
                body: s('A GenerationProfile derived from the document type decides whether a thesis plan, introduction, conclusion, overlap check or citations run at all. Content is planned globally, sections are written in parallel, then introduction and conclusion are written from what the sections actually say; a Jaccard overlap check rewrites duplicated sections.', 'Un GenerationProfile derivado del tipo de documento decide si corren siquiera el plan de tesis, la introducción, la conclusión, la revisión de traslape o las citas. El contenido se planea de forma global, las secciones se escriben en paralelo y luego la introducción y la conclusión se escriben a partir de lo que de verdad dicen las secciones; una revisión de traslape Jaccard reescribe secciones duplicadas.'),
              },
              {
                title: s('Citations', 'Citas'),
                body: s('Candidates are deduplicated, scored against the section they would support, and revalidated even from cache. A resolving DOI is one signal; relevance decides. The audit is stored per document and exposed through the API.', 'Los candidatos se deduplican, se puntúan contra la sección que apoyarían y se revalidan incluso desde caché. Un DOI que resuelve es una señal; decide la relevancia. La auditoría se guarda por documento y se expone por la API.'),
              },
              {
                title: s('Contract and quality gate', 'Contrato y quality gate'),
                body: s('ContractValidationStep re-reads the content against the rubric’s deliverables and logs auditable warnings. The terminal gate scans the rendered .docx for raw Mermaid, unresolved placeholders, stray markdown or charts without provenance; it reports and never blocks delivery.', 'ContractValidationStep vuelve a leer el contenido contra los entregables de la rúbrica y registra advertencias auditables. El gate final revisa el .docx renderizado buscando Mermaid crudo, marcadores sin resolver, markdown suelto o gráficas sin procedencia; reporta y nunca bloquea la entrega.'),
              },
              {
                title: s('SaaS infrastructure', 'Infraestructura SaaS'),
                body: s('FastAPI + PostgreSQL (SQLAlchemy 2, Alembic), Redis rate limiting, JWT in HttpOnly cookies, plans with per-plan models, credits on an immutable ledger with SELECT FOR UPDATE and idempotent references, Stripe with signed webhooks, S3-compatible storage with expiry. The LLM layer is provider-agnostic, resolved per plan and per task.', 'FastAPI + PostgreSQL (SQLAlchemy 2, Alembic), rate limiting con Redis, JWT en cookies HttpOnly, planes con modelos por plan, créditos en un libro inmutable con SELECT FOR UPDATE y referencias idempotentes, Stripe con webhooks firmados, almacenamiento compatible con S3 con caducidad. La capa de LLM es agnóstica al proveedor, resuelta por plan y por tarea.'),
              },
            ],
          },
          {
            figure: 'studymation-run',
            zoom: 'md',
            alt: s('The generation screen showing the backend’s real step: analysis and structure done, content in progress.', 'La pantalla de generación mostrando el paso real del backend: análisis y estructura hechos, contenido en curso.'),
            caption: s('Progress polls the document’s real current_step — not an animation.', 'El progreso consulta el current_step real del documento — no es una animación.'),
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make up-detached && make migrate\nmake test     # pytest, excluding tests that call external APIs\nmake check    # ruff + mypy' }],
      },
    ],
    sources: [{ label: s('Repository', 'Repositorio'), href: `${GH}/Studymation` }],
  },

  /* ================================================================ *
   * Ennard — technical breakdown
   * ================================================================ */
  {
    slug: 'ennard',
    depth: 'breakdown',
    abstract: s(
      'A server-plus-clients assistant: the agent lives in a persistent systemd service, the terminal is one client with the same protocol and token type a phone would use, and a per-tool, per-device policy separates automatic reads from approved mutations.',
      'Un asistente de servidor más clientes: el agente vive en un servicio persistente de systemd, la terminal es un cliente con el mismo protocolo y tipo de token que usaría un teléfono, y una política por herramienta y por dispositivo separa las lecturas automáticas de las mutaciones aprobadas.',
    ),
    headline: [
      { value: '22', label: s('tools: 15 automatic, 7 require approval', 'herramientas: 15 automáticas, 7 requieren aprobación') },
      { value: '181', label: s('tests, plus real execution on Linux', 'pruebas, más ejecución real en Linux') },
      { value: '1 / 10 min', label: s('paid-model call budget for proactive notices', 'presupuesto de llamadas al modelo de pago para avisos proactivos') },
    ],
    caveat: s(
      'It is reactive except for one narrow behaviour — failed-command notices — and the first real run showed the local 3B model letting typos through; that was then corrected.',
      'Es reactivo salvo por un comportamiento acotado — avisos de comandos fallidos — y la primera corrida real mostró al modelo local de 3B dejando pasar typos; eso se corrigió después.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            items: [
              {
                title: s('Server and clients', 'Servidor y clientes'),
                body: s('The server and a local llama-server model run as persistent user systemd services; conversations survive closing the terminal and rebooting. A shell hook records each command and its exit code, and the output of the last failure, so “why did that fail?” needs no pasting.', 'El servidor y un modelo local con llama-server corren como servicios persistentes de systemd de usuario; las conversaciones sobreviven a cerrar la terminal y reiniciar. Un gancho de la shell registra cada comando con su código de salida, y la salida del último fallo, así que «¿por qué falló eso?» no necesita pegar nada.'),
              },
              {
                title: s('Typed long-term memory', 'Memoria a largo plazo tipada'),
                body: s('Entries are typed as fact, preference, inference, retrieved or open question, so an inference that might be wrong is never presented as something the user said.', 'Las entradas se tipan como hecho, preferencia, inferencia, recuperado o pregunta abierta, así que una inferencia que puede estar mal nunca se presenta como algo que dijo el usuario.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'trust',
        blocks: [
          {
            list: [
              s('Read tools (files, search, git status/log/diff, processes, system status) run without approval.', 'Las herramientas de lectura (archivos, búsqueda, git status/log/diff, procesos, estado del sistema) corren sin aprobación.'),
              s('write_file, edit_file, move_path, delete_path, http_fetch, forget and run_shell always ask, showing the exact action.', 'write_file, edit_file, move_path, delete_path, http_fetch, forget y run_shell siempre preguntan, mostrando la acción exacta.'),
              s('Without an interactive terminal, approval is denied automatically — nothing runs behind anyone’s back.', 'Sin terminal interactiva, la aprobación se niega sola — nada se ejecuta a espaldas de nadie.'),
              s('Per-device policy: a device can be registered read-only (all mutating tools forbidden) or shell-less.', 'Política por dispositivo: un dispositivo puede registrarse de solo lectura (todas las herramientas que mutan prohibidas) o sin shell.'),
              s('edit_file refuses an ambiguous substitution and leaves the file untouched; delete_path protects root and HOME.', 'edit_file se niega a una sustitución ambigua y deja el archivo intacto; delete_path protege la raíz y el HOME.'),
            ],
          },
        ],
      },
      {
        kind: 'architecture',
        title: s('The failure listener', 'El oyente de fallos'),
        blocks: [
          {
            code: 'failed command → drop the obvious (Ctrl-C, typed command-not-found) → local model filter (strict yes/no)\n  → writer: paid model if >10 min since last call, else local model, else a plain template\n  → desktop notification',
          },
          {
            list: [
              s('Only the last failure of a burst is reported; nothing older than 3 minutes.', 'De una tanda de fallos solo se reporta el último; nada de más de 3 minutos de antigüedad.'),
              s('Without the local model the listener stays silent rather than escalating every typo to a paid API.', 'Sin modelo local el oyente se calla en lugar de escalar cada typo a una API de pago.'),
            ],
          },
        ],
      },
      {
        kind: 'failures',
        blocks: [
          {
            items: [
              {
                title: s('Three typos, three notifications', 'Tres typos, tres notificaciones'),
                body: s('The first run on the real desktop notified on three mistyped commands, two with the model echoing the prompt labels instead of writing. Fixes: typed command-not-found is dropped before the filter; the verdict is read as a strict first-word yes; echoed labels are discarded and a plain template is used instead.', 'La primera corrida en el escritorio real avisó de tres comandos mal escritos, dos con el modelo repitiendo las etiquetas del prompt en lugar de escribir. Correcciones: el command-not-found tecleado se descarta antes del filtro; el veredicto se lee como un sí estricto en la primera palabra; las etiquetas repetidas se tiran y se usa una plantilla simple.'),
              },
              {
                title: s('Unexpanded escape sequences', 'Secuencias de escape sin expandir'),
                body: s('The command-start marker relied on bash translating escapes in PS0; on the target machine it did not, printing junk and silently breaking failure-output capture. The hook now embeds the control bytes, and a test checks the bytes independent of the bash version.', 'El marcador de inicio de comando dependía de que bash tradujera escapes en PS0; en la máquina destino no lo hacía, imprimía basura y rompía en silencio la captura de la salida del fallo. El gancho ahora lleva los bytes de control ya puestos, y una prueba revisa los bytes sin depender de la versión de bash.'),
              },
            ],
          },
        ],
      },
    ],
    sources: [],
  },

  /* ================================================================ *
   * ONE — technical research note
   * ================================================================ */
  {
    slug: 'one',
    depth: 'research',
    abstract: s(
      'A research program testing whether computation from different origins can keep its specific semantics while it matters and then converge onto shared infrastructure — a semantic join after which analysis, optimisation and backends are single and origin-blind.',
      'Un programa de investigación que pone a prueba si el cómputo de orígenes distintos puede conservar su semántica específica mientras importa y luego converger sobre infraestructura compartida — un join semántico tras el cual el análisis, la optimización y los backends son únicos y ciegos al origen.',
    ),
    headline: [
      { value: '0', label: s('implemented components', 'componentes implementados') },
      { value: s('untested', 'sin probar'), label: s('status of every claim in the registry', 'estado de cada claim del registro') },
      { value: '8', label: s('accepted architecture decisions', 'decisiones de arquitectura aceptadas') },
    ],
    caveat: s(
      'There is no implementation and no observed evidence. Nothing here is a result.',
      'No hay implementación ni evidencia observada. Nada de esto es un resultado.',
    ),
    sections: [
      {
        kind: 'architecture',
        title: s('The first experiment: O1', 'El primer experimento: O1'),
        blocks: [
          {
            p: s(
              'O1 tries to break the join on the closest possible pair of origins: a named C subset (ONE-C-O1) and RISC-V RV64IM functions (RV64IM-O1), lowered into Core-O1 and compiled by a single x86-64 backend. Implementation foundation decided but not built: C++17, Core-O1 as an MLIR dialect pinned to llvmorg-23.1.1. Oracles fixed: Sail RISC-V, Spike, Clang, GCC.',
              'O1 intenta romper el join en el par de orígenes más cercano posible: un subconjunto nombrado de C (ONE-C-O1) y funciones RISC-V RV64IM (RV64IM-O1), bajados a Core-O1 y compilados por un único backend x86-64. Fundamento de implementación decidido pero no construido: C++17, Core-O1 como dialecto MLIR fijado a llvmorg-23.1.1. Oráculos fijados: Sail RISC-V, Spike, Clang, GCC.',
            ),
          },
        ],
      },
      {
        kind: 'invariants',
        title: s('Method', 'Método'),
        blocks: [
          {
            items: [
              {
                title: s('Claims registry', 'Registro de claims'),
                body: s('Each claim has an operational statement and a falsifier. States are untested, supported (survived its falsifier — never “proven”), refuted, inconclusive or withdrawn, and every change cites the evidence ledger.', 'Cada claim tiene un enunciado operacional y un falsador. Los estados son untested, supported (sobrevivió a su falsador — nunca «probado»), refuted, inconclusive o withdrawn, y cada cambio cita el ledger de evidencia.'),
              },
              {
                title: s('Origin erasure', 'Borrado de origen'),
                body: s('Post-join output must be identical after erasing provenance; any origin-keyed branch in post-join code refutes the join claim.', 'La salida después del join tiene que ser idéntica tras borrar la procedencia; cualquier rama que dependa del origen en código posterior al join refuta el claim del join.'),
              },
              {
                title: s('Preregistered gates', 'Gates preregistrados'),
                body: s('Thresholds, corpus partitions (held-out sealed before shared passes), positive and negative controls, and a preregistration commit come before the campaign runs.', 'Umbrales, particiones del corpus (held-out sellado antes de los pases compartidos), controles positivos y negativos, y un commit de preregistro van antes de correr la campaña.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'nonClaims',
        blocks: [
          {
            list: [
              s('The global thesis is not proven, and O1 cannot prove it: C and RV64 are the closest, imperative, scalar pair.', 'La tesis global no está probada, y O1 no puede probarla: C y RV64 son el par más cercano, imperativo y escalar.'),
              s('No novelty is claimed for shared IRs, SSA, multi-level IR, lifting or translation validation.', 'No se afirma novedad de IRs compartidos, SSA, IR multinivel, lifting ni translation validation.'),
              s('The claim of a new architectural advantage (H6) has no concrete candidate registered — the registry calls it the weakest claim.', 'El claim de una ventaja arquitectónica nueva (H6) no tiene candidato concreto registrado — el propio registro lo llama el claim más débil.'),
              s('Differential testing and fuzzing are not formal verification; no performance superiority over Clang, GCC, QEMU or LLVM is claimed.', 'Las pruebas diferenciales y el fuzzing no son verificación formal; no se afirma superioridad de rendimiento sobre Clang, GCC, QEMU ni LLVM.'),
            ],
          },
        ],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/one` },
      { label: s('Claims registry', 'Registro de claims'), href: `${GH}/one/blob/main/vault/claims.md` },
      { label: s('Current state', 'Estado actual'), href: `${GH}/one/blob/main/vault/roadmap/current-state.md` },
    ],
  },

  /* ================================================================ *
   * ACREDITA-BACH — short technical note
   * ================================================================ */
  {
    slug: 'acredita-bach',
    depth: 'note',
    abstract: s(
      'A browser-only study engine (SM-2 spaced repetition adapted to three buttons, interleaved new topics, per-area weighting) whose central invariant — nothing is asked before it is taught — is enforced by automated checks.',
      'Un motor de estudio solo en el navegador (repetición espaciada SM-2 adaptada a tres botones, temas nuevos entrelazados, ponderación por área) cuya invariante central — nada se pregunta antes de enseñarse — la hacen cumplir comprobaciones automáticas.',
    ),
    headline: [
      { value: '177', label: s('topics across 7 areas', 'temas en 7 áreas') },
      { value: '1,032', label: s('cards', 'tarjetas') },
      { value: '1,708', label: s('written questions', 'reactivos escritos') },
      { value: '45', label: s('topics with generated problem sets', 'temas con problemas generados') },
    ],
    caveat: s(
      'Independent tool: it makes no claim of exam results and has no affiliation with Ceneval.',
      'Herramienta independiente: no afirma resultados en el examen y no tiene afiliación con el Ceneval.',
    ),
    sections: [
      {
        kind: 'invariants',
        blocks: [
          {
            list: [
              s('npm run test:motor fails if a closed block releases a question, if a card appears before its block’s lesson, or if learning and review mix.', 'npm run test:motor falla si un bloque cerrado suelta una pregunta, si una tarjeta aparece antes que la lección de su bloque o si aprender y repasar se mezclan.'),
              s('npm run validate fails if a card defines a concept that neither the topic note nor its lesson explains, naming the concept.', 'npm run validate falla si una tarjeta define un concepto que ni la nota del tema ni su lección explican, nombrando el concepto.'),
              s('Questions have exactly three options, as the official guide specifies; the validator enforces it.', 'Los reactivos tienen exactamente tres opciones, como indica la guía oficial; el validador lo exige.'),
            ],
          },
          {
            p: s(
              'Simulations use the exam’s physical count (106 + 99 questions, 4 h 30 min and 4 h) and discount the unscored pilot block when grading. Progress is local-first; an optional account merges rather than overwrites.',
              'Los simulacros usan la cuenta física del examen (106 + 99 reactivos, 4 h 30 min y 4 h) y descuentan el bloque piloto al calificar. El avance es local primero; una cuenta opcional mezcla en lugar de sobrescribir.',
            ),
          },
        ],
      },
      { kind: 'reproduce', blocks: [{ code: 'npm install\nnpm run check    # validate + generators + engine + build' }] },
    ],
    sources: [{ label: s('Repository', 'Repositorio'), href: `${GH}/study-acreditabach` }],
  },

  /* ================================================================ *
   * cesarmanzocode-rice — short technical note
   * ================================================================ */
  {
    slug: 'cesarmanzocode-rice',
    depth: 'note',
    abstract: s(
      'A modular Hyprland environment with a deterministic Bash installer, separating shared behaviour (config/), theme (themes/<name>/) and personal preferences kept outside the repository.',
      'Un entorno Hyprland modular con un instalador determinista en Bash, que separa el comportamiento compartido (config/), el tema (themes/<nombre>/) y las preferencias personales, guardadas fuera del repositorio.',
    ),
    headline: [],
    caveat: s('Arch Linux only for automatic package installation.', 'Solo Arch Linux para la instalación automática de paquetes.'),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            list: [
              s('Switching themes never changes apps or keybinds; pulling new commits never overwrites preferences.', 'Cambiar de tema nunca cambia apps ni atajos; bajar commits nuevos nunca sobrescribe preferencias.'),
              s('--dry-run prints what would happen and changes nothing; existing configs are backed up first.', '--dry-run imprime lo que pasaría y no cambia nada; las configuraciones existentes se respaldan primero.'),
              s('Components are independent: declining one leaves it untouched. Autostart goes through systemd user units where a component ships one.', 'Los componentes son independientes: rechazar uno lo deja intacto. El autoarranque va por unidades de usuario de systemd cuando el componente trae una.'),
              s('No Python, Node, Ansible, Nix or Stow at runtime — Bash, and Hyprland’s own embedded Lua.', 'Sin Python, Node, Ansible, Nix ni Stow en tiempo de ejecución — Bash y el Lua embebido del propio Hyprland.'),
              s('Four more themes (ember-forge, arctic-glass, ivory-paper, violet-night) and a theme-authoring contract live on an unmerged branch.', 'Cuatro temas más (ember-forge, arctic-glass, ivory-paper, violet-night) y un contrato para escribir temas viven en una rama sin fusionar.'),
            ],
          },
        ],
      },
      { kind: 'reproduce', blocks: [{ code: './install.sh --dry-run\n./install.sh --defaults\ntests/run_tests.sh' }] },
    ],
    sources: [{ label: s('Repository', 'Repositorio'), href: `${GH}/cesarmanzocode-rice` }],
  },
  /* ================================================================ *
   * vidrio — full deep dive
   * ================================================================ */
  {
    slug: 'vidrio',
    depth: 'deep',
    abstract: s(
      'A browser engine in Rust with no external engine underneath — own HTML parser, DOM, CSS cascade, block/inline/flex/grid/table layout, text shaping, rasteriser, HTTP/1.1 and TLS 1.3, and the `vjs` JavaScript engine with its event loop — measured only by web-platform-tests through the official harness and by test262, against Firefox, Chromium, Servo and Boa on the same PC.',
      'Un motor de navegador en Rust sin otro motor debajo — parser HTML, DOM, cascada CSS, layout de bloque/inline/flex/grid/tablas, shaping de texto, rasterizador, HTTP/1.1 y TLS 1.3 propios, y el motor de JavaScript `vjs` con su bucle de eventos — medido solo con web-platform-tests por el arnés oficial y con test262, contra Firefox, Chromium, Servo y Boa en la misma PC.',
    ),
    headline: [
      { value: '0.9883', label: s('R(total) against Firefox (0.9798 against Chromium)', 'R(total) contra Firefox (0.9798 contra Chromium)') },
      { value: '0.9869', label: s('R_servo(total): the floor, cleared by 1,794 units in one run', 'R_servo(total): el piso, superado por 1,794 unidades en una corrida') },
      { value: '0.9997', label: s('P of vjs on test262 · Boa 0.9846', 'P de vjs en test262 · Boa 0.9846') },
      { value: '0.6778', label: s('lowest R(D): css/cssom-view', 'R(D) más bajo: css/cssom-view') },
    ],
    caveat: s(
      'The lead over Servo is 1,794 PASS units — 0.13% of vidrio’s — from a single run of each product; a small variation between runs could invert it, and vidrio is still below Servo in 13 of 26 directories.',
      'La ventaja sobre Servo es de 1,794 unidades PASS — el 0.13 % de las de vidrio — de una sola corrida de cada producto; una variación pequeña entre corridas podría invertirla, y vidrio sigue por debajo de Servo en 13 de 26 directorios.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            p: s(
              'Four crates. `vnet` (network, TLS, X.509, decompression) has no dependencies; `vgfx` (raster, fonts, image codecs) uses `vnet`; `vjs` is the JavaScript engine, standalone; `vidrio` is the engine and browser, and uses all three. The binaries link only the kernel, glibc, libxcb and MIT-SHM.',
              'Cuatro crates. `vnet` (red, TLS, X.509, descompresión) no tiene dependencias; `vgfx` (rasterizado, fuentes, códecs de imagen) usa `vnet`; `vjs` es el motor de JavaScript, independiente; `vidrio` es el motor y el navegador, y usa los tres. Los binarios solo enlazan el kernel, glibc, libxcb y MIT-SHM.',
            ),
          },
          {
            items: [
              {
                title: s('Document', 'Documento'),
                body: s('WHATWG Encoding, URL with IDNA, the standard HTML tree builder, fragment serialisation, and the HTML event loop with classic scripts and modules, timers, microtasks, postMessage, history, iframes and dedicated and shared workers.', 'WHATWG Encoding, URL con IDNA, el constructor de árbol HTML del estándar, serialización de fragmentos y el bucle de eventos de HTML con scripts clásicos y módulos, temporizadores, microtareas, postMessage, historial, iframes y workers dedicados y compartidos.'),
              },
              {
                title: s('Style and layout', 'Estilo y layout'),
                body: s('Selectors, cascade with layers and scopes, custom properties, CSSOM and CSSOM View, web fonts (TrueType, CFF, WOFF, WOFF2); block and inline with floats, positioning, flex, grid with subgrid, tables; shaping, kerning, line breaking and bidi.', 'Selectores, cascada con capas y ámbitos, propiedades personalizadas, CSSOM y CSSOM View, fuentes web (TrueType, CFF, WOFF, WOFF2); bloque e inline con flotantes, posicionado, flex, grid con subgrid, tablas; shaping, kerning, cortes de línea y bidi.'),
              },
              {
                title: s('vjs', 'vjs'),
                body: s('Parser with early errors, bytecode compiler and interpreter, a mark-sweep collector shared with the DOM, modules, tail calls in strict functions, its own RegExp and the ECMAScript built-ins including Temporal.', 'Parser con errores tempranos, compilador a bytecode e intérprete, un recolector mark-sweep compartido con el DOM, módulos, llamadas de cola en funciones estrictas, RegExp propio y los built-ins de ECMAScript incluido Temporal.'),
              },
              {
                title: s('Harness interface', 'Interfaz con el arnés'),
                body: s('`vidrio --webdriver=PORT` exposes the WebDriver server that the official `./wpt run` drives; the captures on this page were taken through it.', '`vidrio --webdriver=PUERTO` expone el servidor WebDriver que maneja el `./wpt run` oficial; las capturas de esta página se tomaron a través de él.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'measurements',
        title: s('Measurements — the floors, at the K5 close (2026-12-02)', 'Mediciones — los pisos, en el cierre de K5 (2026-12-02)'),
        blocks: [
          {
            table: {
              head: [s('Floor', 'Piso'), s('Value', 'Valor'), s('Reference', 'Referencia'), s('Met', 'Se cumple')],
              rows: [
                ['R(total) ≥ R_servo(total)', '0.9883', '0.9869', s('Yes — by 1,794 units, one run', 'Sí — por 1,794 unidades, una corrida')],
                ['P ≥ P_boa', '0.9997', '0.9846', s('Yes', 'Sí')],
                [s('No R(D) = 0', 'Ningún R(D) = 0'), '0.6778', '—', s('Yes', 'Sí')],
              ],
            },
          },
          {
            p: s(
              'R(total) is a ratio of sums, and `encoding` carries 87.1% of vidrio’s units, so the 25 other directories are read through their own R(D). Pinned: web-platform-tests 77787fe5fe23, test262 9ae074624e2d, Firefox 159.0.1, Chromium 156.0.8078.79, Servo 0.8.0, Boa 0.22.0. Memory peak per directory run: 9,503,895,552 bytes, under the 10 GiB limit.',
              'R(total) es un cociente de sumas, y `encoding` carga el 87.1 % de las unidades de vidrio, así que los otros 25 directorios se leen por su propio R(D). Fijados: web-platform-tests 77787fe5fe23, test262 9ae074624e2d, Firefox 159.0.1, Chromium 156.0.8078.79, Servo 0.8.0, Boa 0.22.0. Pico de memoria por corrida de directorio: 9,503,895,552 bytes, bajo el límite de 10 GiB.',
            ),
          },
        ],
      },
      {
        kind: 'evidence',
        title: s('From the K4 measurement, not repeated in K5', 'De la medición de K4, que K5 no repitió'),
        blocks: [
          {
            list: [
              s('Of 14,147 CSS reftests, 9,305 PASS.', 'De 14,147 reftests de CSS, 9,305 dan PASS.'),
              s('Under Xvfb, the first frame of tests/first-frame/page.html in vidrio’s X11 window matches the expected PNG pixel for pixel.', 'Bajo Xvfb, el primer cuadro de tests/first-frame/page.html en la ventana X11 de vidrio coincide al píxel con el PNG esperado.'),
              s('HTTPS tests load over its own TLS 1.3; in the document directories 13 of 25 end OK or PASS.', 'Las pruebas HTTPS cargan por su TLS 1.3 propio; en los directorios de documento 13 de 25 terminan en OK o PASS.'),
              s('Crashtests: 60 of 67 PASS in the document directories, 323 of 332 in CSS.', 'Crashtests: 60 de 67 dan PASS en los directorios de documento, 323 de 332 en CSS.'),
            ],
          },
        ],
      },
      {
        kind: 'failures',
        blocks: [
          {
            p: s(
              'The floor was not met on the first K5 verification (2026-11-30): R(total) was 0.9642 against Firefox, below Servo. It was met two days later, on the closing binary of 2026-12-02 — a small and recent lead.',
              'El piso no se cumplió en la primera verificación de K5 (2026-11-30): R(total) fue 0.9642 contra Firefox, por debajo de Servo. Se cumplió dos días después, con el binario de cierre del 2026-12-02 — una ventaja pequeña y reciente.',
            ),
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('Only the engine core is measured: 26 web-platform-tests directories and three test262 areas. Media, WebRTC, WebGL, WebGPU, Web Audio, WebAssembly, service workers, storage, transforms and writing modes are outside the figure.', 'Solo se mide el núcleo del motor: 26 directorios de web-platform-tests y tres áreas de test262. Medios, WebRTC, WebGL, WebGPU, Web Audio, WebAssembly, service workers, almacenamiento, transformaciones y modos de escritura quedan fuera de la cifra.'),
              s('The reference figures for Firefox, Chromium, Servo and Boa come from one run per directory; their variation was not measured.', 'Las cifras de referencia de Firefox, Chromium, Servo y Boa salen de una corrida por directorio; su variación no se midió.'),
              s('Comparisons are of conformance on one PC; they say nothing of speed, memory use or security.', 'Las comparaciones son de conformidad en una PC; no dicen nada de velocidad, consumo ni seguridad.'),
              s('No process isolation or sandbox, no JIT; TLS is not claimed constant-time or side-channel resistant.', 'Sin aislamiento por procesos ni sandbox, sin JIT; el TLS no se afirma de tiempo constante ni resistente a canales laterales.'),
              s('Arch Linux x86-64 with X11 only.', 'Solo Arch Linux x86-64 con X11.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [
          {
            code: 'make check\npython3 bench/fetch.py          # WPT, test262, Servo, Boa, pinned\npython3 bench/pins_check.py\npython3 bench/wptrun.py --product vidrio --all\npython3 bench/test262.py --engine vjs\npython3 bench/ratio.py          # R, R_servo, P, P_boa → bench/results/ratio.json',
          },
        ],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/vidrio` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/vidrio/blob/main/LIMITATIONS.md` },
      { label: s('vault/CONTRACT.md', 'vault/CONTRACT.md'), href: `${GH}/vidrio/blob/main/vault/CONTRACT.md` },
    ],
  },

  /* ================================================================ *
   * CommitProof — full deep dive
   * ================================================================ */
  {
    slug: 'commitproof',
    depth: 'deep',
    abstract: s(
      'An independent, Jepsen-style verifier in Go for Multigres’ public durability and consistency guarantees: a reproducible multi-container cluster at one pinned commit, seeded fault schedules whose faults count only once a predicate confirms them, history checkers validated on synthetic histories and against elle-cli, and statistics reported as bounds with their exposure.',
      'Un verificador independiente al estilo Jepsen, en Go, de las garantías públicas de durabilidad y consistencia de Multigres: un clúster reproducible de varios contenedores en un commit fijado, calendarios de fallas sembrados cuyas fallas solo cuentan cuando un predicado las confirma, comprobadores de historiales validados con historiales sintéticos y contra elle-cli, y estadísticas reportadas como cotas con su exposición.',
    ),
    headline: [
      { value: '130', label: s('valid K7 runs on Multigres e3cbdbb', 'corridas válidas de K7 sobre Multigres e3cbdbb') },
      { value: '19', label: s('failing runs · 111 PASS', 'corridas con falla · 111 PASS') },
      { value: '0', label: s('acknowledged writes lost (C1 valid in all 130)', 'escrituras reconocidas perdidas (C1 válido en las 130)') },
      { value: '14', label: s('finding packages, upstream format, unpublished', 'paquetes de hallazgos, formato upstream, sin publicar') },
    ],
    caveat: s(
      'Results apply to one pinned commit of an alpha system, run as Docker containers on one host — not the production topology, with no power-loss, clock-skew or disk-full faults. A clean cell is a bound, not a proof.',
      'Los resultados valen para un commit fijado de un sistema alfa, corrido como contenedores Docker en un solo host — no la topología de producción, sin fallas de energía, de desfase de reloj ni de disco lleno. Una celda limpia es una cota, no una prueba.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'commitproof run   → sealed run directory (hash-chained history, Merkle seal)\n  cluster: Multigres e3cbdbb built from source · etcd · 3 poolers · gateways\n  nemesis: F1 partitions · F2 kills · F3 pauses · F4a slow disk · F5 add/remove node · F6 switchover · F7 delay\n           every fault confirmed by a predicate, or the run is INVALID\ncpcheck check    → checks.json   (C1 lost writes … C9, P)\ncpreport render  → incident report, from the sealed run only\ncpgate K7        → sprint gate, re-derived from evidence/',
          },
          {
            items: [
              {
                title: s('Checkers validated first', 'Comprobadores validados primero'),
                body: s('Each checker runs on synthetic corpora with planted anomalies and clean histories, with sabotage controls, and C3 is compared with elle-cli. Only then does it judge a live history.', 'Cada comprobador corre sobre corpus sintéticos con anomalías sembradas e historiales limpios, con controles de sabotaje, y C3 se compara con elle-cli. Solo después juzga un historial vivo.'),
              },
              {
                title: s('Statistics with exposure', 'Estadística con exposición'),
                body: s('Wilson 95% intervals for failing cells and a one-sided bound 1 − 0.05^(1/N) for clean ones, each next to the ok writes and confirmed faults it was exposed to.', 'Intervalos de Wilson al 95 % para las celdas con falla y una cota unilateral 1 − 0.05^(1/N) para las limpias, cada una junto a las escrituras ok y fallas confirmadas a las que estuvo expuesta.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'evidence',
        title: s('Mutants and the real build', 'Mutantes y el build real'),
        blocks: [
          {
            table: {
              head: [s('Mutant', 'Mutante'), s('Directed cell', 'Celda dirigida'), s('Mutant build', 'Build mutante'), s('Real build', 'Build real')],
              rows: [
                ['M1 sync-standby-cleared', 'D1', '5/5 FAIL', s('3/5 FAIL — three of the G2b findings, not a mutant effect', '3/5 FAIL — tres de los hallazgos G2b, no efecto del mutante')],
                ['M2 cohort-add-local-view', 'D2′', '4/5 FAIL', '0/5'],
                ['M3 gateway-retry-any', 'D3′', '4/5 FAIL', '0/5'],
                ['M4 guard-removed', 'P1', '5/5 FAIL', '0/5'],
                ['M5 standby-slots-cleared', 'D5', '5/5 FAIL', '0/5'],
              ],
            },
          },
          {
            p: s(
              'Historical control: issue #778’s commit 4bca1d5, on its own single-cell demo topology — NOT_DETECTED, 0 of 5 valid runs lost an acknowledged write. Re-run on 2026-12-03: `make ci-report` rendered the K6 reference run byte-identical to the committed report, and `cpgate K7` passed its seven criteria.',
              'Control histórico: el commit 4bca1d5 del issue #778, en su propia topología demo de una celda — NOT_DETECTED, 0 de 5 corridas válidas perdieron una escritura reconocida. Re-corrido el 2026-12-03: `make ci-report` renderizó la corrida de referencia de K6 idéntica byte a byte al reporte versionado, y `cpgate K7` pasó sus siete criterios.',
            ),
          },
        ],
      },
      {
        kind: 'failures',
        title: s('What it found', 'Lo que encontró'),
        blocks: [
          {
            items: [
              {
                title: s('G2b — reads of a write that later vanishes (high, 4 packages)', 'G2b — lecturas de una escritura que luego desaparece (alta, 4 paquetes)'),
                body: s('A write never acknowledged to its client is read, then removed by the next failover. Origin: PostgreSQL — a cancelled synchronous-replication wait commits locally — exposed by Multigres’ cancel-on-timeout path. No acknowledged write was lost and no failed write became visible.', 'Una escritura que nunca se le confirmó a su cliente se lee y luego la elimina el siguiente failover. Origen: PostgreSQL — una espera de replicación síncrona cancelada confirma en local — expuesto por la ruta de cancelación por tiempo de Multigres. Ninguna escritura reconocida se perdió y ninguna fallida se volvió visible.'),
              },
              {
                title: s('G6 — the same on registers (high, 2 packages)', 'G6 — lo mismo en registros (alta, 2 paquetes)'),
                body: s('An ok read returns a value the next failover removes, also under a one-way leader → follower drop.', 'Una lectura ok devuelve un valor que el siguiente failover elimina, también con una caída en un solo sentido líder → seguidor.'),
              },
              {
                title: s('G8 and G12 — protocol deviations (medium, 4 packages)', 'G8 y G12 — desviaciones de protocolo (media, 4 paquetes)'),
                body: s('A transaction started during a buffered planned switchover receives 57P03 instead of 40001; refusals during an injected failover counted by G12’s literal rule.', 'Una transacción iniciada durante un cambio planeado con buffer recibe 57P03 en lugar de 40001; rechazos durante un failover inyectado contados por la regla literal de G12.'),
              },
              {
                title: s('G10 — LISTEN after failover (medium, 3 packages, known)', 'G10 — LISTEN tras un failover (media, 3 paquetes, conocido)'),
                body: s('Notifications are not delivered after a failover until the client’s next LISTEN: an independent reproduction supporting upstream PR #1550, not a new issue.', 'Las notificaciones no se entregan tras un failover hasta el siguiente LISTEN del cliente: una reproducción independiente que respalda el PR upstream #1550, no un issue nuevo.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('One pinned commit (e3cbdbb) of an alpha; the hosted alpha may run different code and configuration.', 'Un commit fijado (e3cbdbb) de un sistema alfa; el alfa hospedado puede correr otro código y otra configuración.'),
              s('Docker on one bridge network, flags derived from upstream’s Kubernetes demo — not the operator, not real availability zones.', 'Docker en una red bridge, con banderas derivadas del demo de Kubernetes de upstream — no el operador, no zonas de disponibilidad reales.'),
              s('Shared kernel: no power-loss or page-cache-loss faults; no clock skew; slow disk is a FUSE emulation.', 'Kernel compartido: sin fallas de energía ni de pérdida de caché de páginas; sin desfase de reloj; el disco lento es una emulación con FUSE.'),
              s('Narrow workloads; replica-port reads are not tested; one durability policy (AT_LEAST_2).', 'Cargas estrechas; las lecturas por el puerto de réplicas no se prueban; una sola política de durabilidad (AT_LEAST_2).'),
              s('Remote CI ran only `make ci-report`; the campaigns are local, several hours long.', 'La CI remota solo corrió `make ci-report`; las campañas son locales y tardan varias horas.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [
          {
            code: 'make prereq-check\nmake build\nbin/commitproof images build        # Multigres e3cbdbb from source\nmake ci-checkers ci-cluster-smoke ci-mutant-smoke\nmake ci-report                       # re-render K6, compare bytes\nmake campaign-k7 DRY_RUN=1\nbin/cpgate K7 --evidence evidence/K7',
          },
        ],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/commitproof` },
      { label: s('docs/LIMITATIONS.md', 'docs/LIMITATIONS.md'), href: `${GH}/commitproof/blob/main/docs/LIMITATIONS.md` },
      { label: s('findings/', 'findings/'), href: `${GH}/commitproof/tree/main/findings` },
    ],
  },

  /* ================================================================ *
   * bitacora — full deep dive
   * ================================================================ */
  {
    slug: 'bitacora',
    depth: 'deep',
    abstract: s(
      'A log-structured block engine in Rust: 4 KiB blocks appended to segments of an ordinary file, an in-memory index rebuilt from the log, checksums on every block, a measured garbage collector, copy-on-write snapshots, incremental online backups, live migration, and three-replica replication with epochs and fencing — exposed over a Unix socket, or as a real block device through ublk where the system allows.',
      'Un motor de bloques log-structured en Rust: bloques de 4 KiB anexados a segmentos de un archivo ordinario, un índice en memoria reconstruido desde el log, checksums en cada bloque, un recolector de basura medido, snapshots copy-on-write, backups incrementales en línea, migración en vivo y replicación de tres réplicas con épocas y fencing — expuesto por un socket Unix, o como dispositivo de bloque real vía ublk donde el sistema lo permite.',
    ),
    headline: [
      { value: '28,500', label: s('read IOPS (results/c21.json)', 'IOPS de lectura (results/c21.json)') },
      { value: '11,348', label: s('write IOPS, flush every 32 per thread', 'IOPS de escritura, flush cada 32 por hilo') },
      { value: '2.4526', label: s('GC write amplification · threshold 2.5', 'amplificación de escritura del GC · umbral 2.5') },
      { value: '77', label: s('exit of the two ublk criteria without root — skipped, not passed', 'salida de los dos criterios ublk sin root — omitidos, no aprobados') },
    ],
    caveat: s(
      'The ublk frontend has only been compiled: no real ublk device has been created, formatted with ext4 or recovered, because that needs root. Everything runs on one machine; a power cut is approximated by a simulated disk and SIGKILL.',
      'El frontend ublk solo se ha compilado: ningún dispositivo ublk real se ha creado, formateado con ext4 ni recuperado, porque eso requiere root. Todo corre en una sola máquina; un corte de energía se aproxima con un disco simulado y SIGKILL.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'client (socket / ublk) → volume\n  write  → append to the open segment (block + data_crc) → index lba → location\n  FLUSH  → fsync; FUA → durable on return\n  GC     → pick segments by live ratio → relocate live blocks → free segment\n  snapshot → pin a version of the index (COW pages) → export / backup\nreplica → primary appends to followers with its epoch → majority → ack\n          stale epoch → FENCED',
          },
          {
            items: [
              {
                title: s('Recovery from the medium', 'Recuperación desde el medio'),
                body: s('Opening a volume walks the log and rebuilds the index; a block of the last unsealed batch that fails its checksum is treated as never written. There are no index checkpoints, so opening time grows with the volume’s physical size.', 'Abrir un volumen recorre el log y reconstruye el índice; un bloque del último lote sin cerrar que no pasa su checksum se trata como no escrito. No hay checkpoints del índice, así que el tiempo de apertura crece con el tamaño físico del volumen.'),
              },
              {
                title: s('A GC trigger moved by measurement', 'Un disparo del GC movido por medición'),
                body: s('With the original trigger, C6 failed: write amplification 3.9964 (hot/cold) and 4.8663 (uniform). ADR 0001 runs the GC only with 2 free segments or fewer; the same measurement then gave 2.4526 and 2.9135.', 'Con el disparo original, C6 fallaba: amplificación de escritura 3.9964 (caliente/fría) y 4.8663 (uniforme). El ADR 0001 corre el GC solo con 2 segmentos libres o menos; la misma medición dio entonces 2.4526 y 2.9135.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'measurements',
        blocks: [
          {
            table: {
              head: [s('Phase (30 s, 8 threads, 4 GiB, O_DIRECT)', 'Fase (30 s, 8 hilos, 4 GiB, O_DIRECT)'), s('IOPS', 'IOPS'), s('p99 (ms)', 'p99 (ms)'), s('p999 (ms)', 'p999 (ms)')],
              rows: [
                [s('Random 4 KiB reads', 'Lecturas aleatorias de 4 KiB'), '28,500.68', '0.5274', '0.9128'],
                [s('Random 4 KiB writes', 'Escrituras aleatorias de 4 KiB'), '11,348.16', '9.2735', '44.4682'],
                [s('Overwrites with the GC running', 'Sobrescrituras con el GC corriendo'), '7,425.46', '22.0662', '63.6702'],
              ],
            },
          },
          {
            p: s(
              'AMD Ryzen 5 5600G, kernel 7.2.11, commit 187d5ba, 2026-10-25. Two runs of C21 are recorded (the other gave 28,816.99 and 11,723.73), so variation between runs is not measured. The 3,000 IOPS reference is Railway’s public figure: not the same contract, not the same machine.',
              'AMD Ryzen 5 5600G, kernel 7.2.11, commit 187d5ba, 2026-10-25. Hay dos corridas de C21 registradas (la otra dio 28,816.99 y 11,723.73), así que la variación entre corridas no está medida. La referencia de 3,000 IOPS es la cifra pública de Railway: no es el mismo contrato ni la misma máquina.',
            ),
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            list: [
              s('C9: seeds 1 to 1000 on a simulated disk that drops unsynced writes, 20,000 operations each with a cut at a seeded point — the model and the volume agree after recovery.', 'C9: semillas 1 a 1000 sobre un disco simulado que descarta escrituras no sincronizadas, 20,000 operaciones cada una con un corte en un punto sembrado — el modelo y el volumen coinciden tras la recuperación.'),
              s('C7 and C8: 1,000 flipped bytes inside live data blocks and 1,000 truncations of the last segment, each detected.', 'C7 y C8: 1,000 bytes volteados dentro de bloques de datos vivos y 1,000 truncados del último segmento, cada uno detectado.'),
              s('C17 and C18: seeds 1 to 200 killing or stopping the primary; elections; the old primary is fenced by its epoch.', 'C17 y C18: semillas 1 a 200 matando o deteniendo al principal; elecciones; el principal viejo queda fuera por su época.'),
              s('Re-run on 2026-12-03: C16 (three replicas converge to the model’s SHA-256 after a follower is killed) and C25 (the failure detected in 501 ms against a 1,500 ms threshold).', 'Re-corrido el 2026-12-03: C16 (tres réplicas convergen al SHA-256 del modelo tras matar a un seguidor) y C25 (la caída detectada en 501 ms contra un umbral de 1,500 ms).'),
            ],
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('Atomicity per 4 KiB block, not per multi-block request; no TRIM, DISCARD or WRITE_ZEROES.', 'Atomicidad por bloque de 4 KiB, no por petición de varios bloques; sin TRIM, DISCARD ni WRITE_ZEROES.'),
              s('Index and record table live entirely in memory; by the code, unmeasured, a full 400 GiB volume would need about 3.9 GiB at rest.', 'El índice y la tabla de registros viven enteros en memoria; según el código, sin medir, un volumen de 400 GiB lleno pediría unos 3.9 GiB en régimen.'),
              s('Replication is between processes on one host: a crash is SIGKILL, a partition is SIGSTOP. Three fixed replicas, no membership change, election only when someone runs `bitacora elect`.', 'La replicación es entre procesos de un host: una caída es SIGKILL, una partición es SIGSTOP. Tres réplicas fijas, sin cambio de membresía, elección solo cuando alguien corre `bitacora elect`.'),
              s('No comparison with dm-thin, ZFS or another system: they need root on this machine.', 'Sin comparación contra dm-thin, ZFS u otro sistema: requieren root en esta máquina.'),
              s('The volume file sat on btrfs during measurement; its own copy-on-write amplification is not subtracted.', 'El archivo del volumen estaba sobre btrfs al medir; su propia amplificación copy-on-write no se descuenta.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make check\nmake criteria          # c01–c26 → target/criteria/report.txt (C19, C20: 77 without root)\nmake ublk && sudo modprobe ublk_drv\nsudo bash scripts/c19-ublk.sh' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/bitacora` },
      { label: s('results/c21.json', 'results/c21.json'), href: `${GH}/bitacora/blob/main/results/c21.json` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/bitacora/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * mta-proof — full deep dive
   * ================================================================ */
  {
    slug: 'mta-proof',
    depth: 'deep',
    abstract: s(
      'A single-machine, Jepsen-style bench for the outbound side of a transactional MTA: a declarative SMTP simulator of mailbox providers whose every rule cites a source, a reference delivery engine (durable per-destination queues, backoff and expiry, per-domain/provider/tenant/IP limits, warmed IP pools, bounce classification, suppression, idempotency), and a Python verifier that injects faults and decides 22 properties from raw traces.',
      'Un banco al estilo Jepsen, en una sola máquina, para el lado saliente de un MTA transaccional: un simulador SMTP declarativo de proveedores de buzones cuya cada regla cita una fuente, un motor de entrega de referencia (colas durables por destino, backoff y expiración, límites por dominio/proveedor/tenant/IP, pools de IP con calentamiento, clasificación de rebotes, supresión, idempotencia) y un verificador en Python que inyecta fallas y decide 22 propiedades sobre las trazas crudas.',
    ),
    headline: [
      { value: '10,000', label: s('messages in the real campaign', 'mensajes en la campaña real') },
      { value: '30', label: s('kill -9 of the engine · 5 after the receiver’s 250', 'kill -9 del motor · 5 después del 250 del receptor') },
      { value: '0', label: s('lost · 19 duplicates, each with a kill in its window', 'perdidos · 19 duplicados, cada uno con una muerte en su ventana') },
      { value: '22/22', label: s('properties pass · 6/6 mutants caught', 'propiedades pasan · 6/6 mutantes detectados') },
    ],
    caveat: s(
      'It does not demonstrate real deliverability: reputation, inbox placement, real provider limits and real IP warmup depend on real receivers. Each property is decided on one seed per scenario.',
      'No demuestra entregabilidad real: la reputación, la colocación en bandeja, los límites reales de los proveedores y el calentamiento real de IPs dependen de receptores reales. Cada propiedad se decide sobre una semilla por escenario.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'HTTP ingest (idempotency key) → engine.db (durable queue per destination)\n  → route: MX lookup in the lab DNS · pool & IP · tenant/provider/domain limits\n  → SMTP to the simulator (profiles: gmail-model, yahoo-model, outlook-model, …)\n  → response → classify (RFC 3463 + table) → deliver | defer (backoff) | bounce | suppress\nverifier: kill -9 · cut connections · hot profile change → receiver.jsonl + events → verdicts',
          },
          {
            items: [
              {
                title: s('Two modes', 'Dos modos'),
                body: s('Simulated, with a virtual clock and bit-for-bit deterministic traces; and real, inside a user, network and mount namespace where `lo` is the only interface, with real processes and real kills.', 'Simulado, con reloj virtual y trazas deterministas bit a bit; y real, dentro de un espacio de nombres de usuario, red y montaje donde `lo` es la única interfaz, con procesos reales y muertes reales.'),
              },
              {
                title: s('External validation', 'Validación externa'),
                body: s('Haraka 3.3.5 is driven by the same receiver and judged on the properties that can be observed from outside: 10,015 messages, 0 violations, 15 properties marked not_evaluated with their reason.', 'Haraka 3.3.5 se maneja con el mismo receptor y se juzga en las propiedades observables desde fuera: 10,015 mensajes, 0 violaciones, 15 propiedades marcadas not_evaluated con su motivo.'),
              },
            ],
          },
        ],
      },
      {
        kind: 'measurements',
        title: s('Final verification (v1.0.0)', 'Verificación final (v1.0.0)'),
        blocks: [
          {
            table: {
              head: [s('Property', 'Propiedad'), s('Result', 'Resultado')],
              rows: [
                ['backoff_expiry', s('3 messages, 126 attempts, intervals 1,800 to 10,800 s, 3 expired with a null-sender DSN', '3 mensajes, 126 intentos, intervalos de 1,800 a 10,800 s, 3 expirados con DSN de remitente nulo')],
                ['ip_warmup', s('0 deliveries over the daily or hourly cap; split within 0.00099 of the plan', '0 entregas sobre el tope diario u horario; reparto a 0.00099 del plan')],
                ['destination_isolation', s('p50 and p99 of other destinations unchanged while one is throttled', 'p50 y p99 de los otros destinos sin cambio mientras uno está estrangulado')],
                ['outbound_auth', s('10 of 10 with SPF, DKIM and DMARC pass; broken auth: one attempt and 550 5.7.515', '10 de 10 con SPF, DKIM y DMARC pass; autenticación rota: un intento y 550 5.7.515')],
                ['rfc5322_format', s('84,336 captured .eml, 0 with defects', '84,336 .eml capturados, 0 con defectos')],
                ['debug_timeline', s('10,000 of 10,000 timelines match the receiver', '10,000 de 10,000 líneas de tiempo coinciden con el receptor')],
                ['resources', s('5,809,086,464 bytes peak of 8,589,934,592 allowed', '5,809,086,464 bytes de pico de 8,589,934,592 permitidos')],
              ],
            },
          },
        ],
      },
      {
        kind: 'evidence',
        title: s('Mutation: every mutant fails its property', 'Mutación: cada mutante hace fallar su propiedad'),
        blocks: [
          {
            p: s(
              'The suite runs once with the original binaries and once per mutant; it passes only if the original passes and every mutant fails. Re-run on 2026-12-03 in simulated mode, determinism gave trace hashes 845f1455… twice and 42282bf8… for seed 2 — the values recorded in the README.',
              'La suite corre una vez con los binarios originales y una vez por mutante; pasa solo si el original pasa y cada mutante falla. Re-corrido el 2026-12-03 en modo simulado, determinism dio los hashes de traza 845f1455… dos veces y 42282bf8… para la semilla 2 — los valores registrados en el README.',
            ),
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('Real provider limits are not published; every limit figure in a profile is an assumption marked as such.', 'Los límites reales de los proveedores no se publican; cada cifra de límite en un perfil es un supuesto marcado como tal.'),
              s('Any 5xx outside the known table stays undetermined and is retried until expiry: not lost, but slow to finish.', 'Cualquier 5xx fuera de la tabla conocida queda indeterminado y se reintenta hasta expirar: no se pierde, pero tarda en terminar.'),
              s('Kills are of the process (kill -9); no power cuts or disk faults. Only the engine dies; the simulator and DNS do not fail.', 'Las muertes son del proceso (kill -9); sin cortes de energía ni fallas de disco. Solo muere el motor; el simulador y el DNS no fallan.'),
              s('Determinism is shown with one binary on one machine, not across Go versions or architectures.', 'El determinismo se muestra con un binario en una máquina, no entre versiones de Go ni arquitecturas.'),
              s('CI runs only `make check`; `make verify` has run only on the development machine.', 'La CI solo corre `make check`; `make verify` solo ha corrido en la máquina de desarrollo.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make deps      # once, with network\nmake verify    # all 22 properties, offline, in its own namespaces\npython3 -m verifier verify --out out --only determinism,classification\nbin/mtaq timeline --db out/runs/lab-1/campaign/engine.db --msg m00001230' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/mta-proof` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/mta-proof/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * chispa — full deep dive
   * ================================================================ */
  {
    slug: 'chispa',
    depth: 'deep',
    abstract: s(
      'A multi-tenant edge functions runtime written from scratch on deno_core: HTTP routing to the deployed version, per-invocation heap, CPU and wall-clock limits, a warm pool and a startup snapshot, hot deploys, streaming, WebSockets, background tasks, scheduled functions, ephemeral storage, custom routes, per-project secrets and one OpenTelemetry span and metric per invocation — plus a Firecracker tier that runs the same function in a microVM restored from a snapshot.',
      'Un runtime multi-tenant de edge functions escrito desde cero sobre deno_core: enrutamiento HTTP a la versión desplegada, límites de heap, CPU y reloj de pared por invocación, pool tibio y snapshot de arranque, despliegue en caliente, streaming, WebSockets, tareas en segundo plano, funciones programadas, almacenamiento efímero, rutas propias, secretos por proyecto y un span y una métrica de OpenTelemetry por invocación — más un nivel Firecracker que corre la misma función en una microVM restaurada desde un snapshot.',
    ),
    headline: [
      { value: '4.96×', label: s('faster cold start with pool and snapshot (18.00 → 3.63 ms)', 'arranque en frío más rápido con pool y snapshot (18.00 → 3.63 ms)') },
      { value: '24.887 ms', label: s('microVM restore from snapshot', 'restore de microVM desde snapshot') },
      { value: '616', label: s('requests during 5 hot deploys, 0 failed', 'peticiones durante 5 despliegues en caliente, 0 fallidas') },
      { value: '28', label: s('acceptance scripts, all passing inside an isolated network', 'scripts de aceptación, todos pasan dentro de una red aislada') },
    ],
    caveat: s(
      'All isolates share one process: the isolate is a logical boundary that a V8 bug could cross. The strong boundary is the microVM, which runs without a jailer and without networking.',
      'Todos los isolates comparten un proceso: el isolate es una frontera lógica que un bug de V8 podría cruzar. La frontera fuerte es la microVM, que corre sin jailer y sin red.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'public :9700  /<project>/<function>  → router → worker → isolate (V8 via deno_core)\n                                        limits: heap · CPU · wall clock → 546 / 504\n                                        warm pool + startup snapshot\n                                        tier "microvm" → Firecracker, restored from snapshot, vsock only\nadmin  :9701  deploy · secrets          → versions, hot swap\nper invocation: invocations.jsonl line · OTLP span "invoke" · metric chispa.invocation → alerts.jsonl',
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            table: {
              head: [s('Check', 'Prueba'), s('Measured', 'Medido')],
              rows: [
                [s('CPU limit (cpu_ms: 200)', 'Límite de CPU (cpu_ms: 200)'), s('546 cpu_time_exceeded at 0.206 s; the healthy function answered 424 requests during the cut, same PID', '546 cpu_time_exceeded a los 0.206 s; la función sana respondió 424 peticiones durante el corte, mismo PID')],
                [s('Heap limit (memory_mb: 64)', 'Límite de heap (memory_mb: 64)'), s('546 memory_limit_exceeded; the next request answers 200, same PID', '546 memory_limit_exceeded; la petición siguiente responde 200, mismo PID')],
                [s('Wall clock (wall_ms: 1500)', 'Reloj de pared (wall_ms: 1500)'), s('a 0.611 s I/O wait answers 200; the overrun gets 504 at 1.503 s', 'una espera de E/S de 0.611 s responde 200; la que se pasa recibe 504 a los 1.503 s')],
                [s('Streaming', 'Streaming'), s('first chunk at 200.62 ms of 1,206.21 ms, exact body', 'primer trozo a los 200.62 ms de 1,206.21 ms, cuerpo exacto')],
                [s('Isolation and secrets', 'Aislamiento y secretos'), s('no attempt leaks another project’s data; no canary value in artifacts, collector output or the snapshot', 'ningún intento filtra datos de otro proyecto; ningún valor canario en artefactos, salida del colector ni el snapshot')],
                [s('microVM memory', 'Memoria en microVM'), s('the VM that overruns gets 546; the other VM answers 200, no PID changes', 'la VM que se excede recibe 546; la otra responde 200, sin cambios de PID')],
              ],
            },
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('One local machine: no global distribution, nearest-region routing or real scale; x86-64 only.', 'Una máquina local: sin distribución global, enrutamiento a la región más cercana ni escala real; solo x86-64.'),
              s('Not compared against Supabase or any other runtime; the criteria check chispa’s own behaviour.', 'No se compara contra Supabase ni contra otro runtime; los criterios comprueban el comportamiento de chispa.'),
              s('Secret redaction only finds literal occurrences; a transformed secret is not detected.', 'La redacción de secretos solo encuentra apariciones literales; un secreto transformado no se detecta.'),
              s('fetch, Request, Response and Headers are its own subset of the standard; no Deno.connect, Web Workers or node: modules.', 'fetch, Request, Response y Headers son un subconjunto propio del estándar; sin Deno.connect, Web Workers ni módulos node:.'),
              s('No upstream issue or PR to Deno or Firecracker was opened during the project.', 'No se abrió ningún issue ni PR upstream a Deno ni a Firecracker durante el proyecto.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'cargo build --release --locked --bin chispa\ntarget/release/chispa serve --config chispa.json --data /tmp/chispa-data\ntarget/release/chispa deploy --admin http://127.0.0.1:9701 --project demo --function site examples/static-site\npython3 acceptance/suite.py      # 28 scripts inside unshare -rn' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/chispa` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/chispa/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * sello — full deep dive
   * ================================================================ */
  {
    slug: 'sello',
    depth: 'deep',
    abstract: s(
      'A local verifier for supabase/auth against Postgres: the applicable MUST/MUST NOT clauses of RFC 6749, RFC 7636, OAuth 2.1, RFC 9700, OIDC Core 1.0, RFC 7515/7519 and SAML 2.0 Web SSO as executable tests with clause → test → result traceability; concurrent session and refresh-token operations checked against a model; violations reduced to minimal reproducers; and published advisories reproduced on the vulnerable and the fixed release.',
      'Un verificador local de supabase/auth contra Postgres: las cláusulas MUST/MUST NOT aplicables de RFC 6749, RFC 7636, OAuth 2.1, RFC 9700, OIDC Core 1.0, RFC 7515/7519 y SAML 2.0 Web SSO como pruebas ejecutables con trazabilidad cláusula → prueba → resultado; operaciones concurrentes de sesiones y refresh tokens comprobadas contra un modelo; violaciones reducidas a reproductores mínimos; y advisories publicados reproducidos en la versión vulnerable y en la corregida.',
    ),
    headline: [
      { value: '1,149', label: s('clauses extracted', 'cláusulas extraídas') },
      { value: '508', label: s('applicable · 641 not, each with a reason', 'aplicables · 641 no, cada una con motivo') },
      { value: '182', label: s('tests citing them', 'pruebas que las citan') },
      { value: '3', label: s('published advisories reproduced both ways', 'advisories publicados reproducidos en ambos sentidos') },
    ],
    caveat: s(
      'It verifies pinned releases of supabase/auth in one local machine, with fixture identity providers instead of real social providers; nothing here speaks for Supabase’s hosted platform, and passing it is not a certification.',
      'Verifica versiones fijadas de supabase/auth en una máquina local, con proveedores de identidad de fixture en lugar de proveedores sociales reales; nada de esto habla por la plataforma hospedada de Supabase, y pasarlo no es una certificación.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'norms/ (10 texts, sha256-pinned) → clauses.json → applicability.json (reason per clause)\n  → suites: authcode · pkce · redirect · jwt · idtoken · saml · saml-replay · rp-oidc · email\n  → bench: supabase/auth v2.199.0 · postgres 15.20 · mailpit · fixture OIDC and SAML IdPs\nsessions: scenario + seed → concurrent clients → history → model checker + Postgres → MODELO OK / DB OK\n          violation → reduce (ddmin) → repro --k 5',
          },
        ],
      },
      {
        kind: 'evidence',
        title: s('Published advisories, vulnerable and fixed', 'Advisories publicados, vulnerable y corregida'),
        blocks: [
          {
            table: {
              head: [s('Advisory', 'Advisory'), s('Releases', 'Versiones'), s('Observed', 'Observado')],
              rows: [
                ['GHSA-3529-5m8x-rpv3', 'v2.163.0 → v2.163.1', s('The attacker host appears in the raw email only on the vulnerable release', 'El host del atacante aparece en el correo crudo solo en la versión vulnerable')],
                ['ANT-2026-CGR7Y3J8', 'v2.193.0 → v2.193.1', s('10 successful redemptions of one code in an attempt; then exactly 1 in each of 20 attempts', '10 canjes exitosos de un código en un intento; después exactamente 1 en cada uno de 20 intentos')],
                ['GHSA-v36f-qvww-8w8m', 'v2.184.0 → v2.185.0', s('A session for the attacker issuer’s ID token (200); then 400', 'Una sesión para el ID token del emisor del atacante (200); después 400')],
              ],
            },
          },
          {
            p: s(
              'Each criterion requires sello’s printed output to match its raw evidence. Concurrency: with 8 clients refreshing the same token, refresh tokens v1 and v2 gave MODELO OK and DB OK; the same seed gave 5 identical verdicts in 5 runs; the clients supabase-js 2.119.2, Next.js and Django agreed with the raw client.',
              'Cada criterio exige que la salida de sello coincida con su evidencia cruda. Concurrencia: con 8 clientes refrescando el mismo token, los refresh tokens v1 y v2 dieron MODELO OK y DB OK; la misma semilla dio 5 veredictos idénticos en 5 corridas; los clientes supabase-js 2.119.2, Next.js y Django coincidieron con el cliente crudo.',
            ),
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('A result applies only to the pinned releases (v2.199.0 and the advisories’ releases).', 'Un resultado solo vale para las versiones fijadas (v2.199.0 y las de los advisories).'),
              s('Whether a clause applies is an engineering judgement, not an official interpretation of the norm or of Supabase.', 'Si una cláusula aplica es un juicio de ingeniería, no una interpretación oficial de la norma ni de Supabase.'),
              s('Traceability shows that each applicable clause is cited by a test, not that the test exercises all the clause requires.', 'La trazabilidad muestra que cada cláusula aplicable está citada por una prueba, no que la prueba ejerza todo lo que la cláusula exige.'),
              s('Races are observed with 8 to 10 concurrent clients on a 12-core machine; not seeing a race does not prove it absent.', 'Las carreras se observan con 8 a 10 clientes concurrentes en una máquina de 12 núcleos; no ver una carrera no prueba que no exista.'),
              s('Kubernetes is approximated with kind; the connection pool is capped at 50, unlike the factory default.', 'Kubernetes se aproxima con kind; el pool de conexiones se limita a 50, a diferencia del valor de fábrica.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make check && make build\nbin/sello trace\nbin/sello up\nbin/sello regress ghsa-3529\nbin/sello run refresh-race --seed 1 --n 8 --rt-version 2\nbin/sello all --offline' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/sello` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/sello/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * paridad — full deep dive
   * ================================================================ */
  {
    slug: 'paridad',
    depth: 'deep',
    abstract: s(
      'An open-source chain that pins Resend’s public OpenAPI spec, lowers it into one intermediate representation, and generates SDKs in TypeScript, Python and Go, a CLI, an MCP server, an agent skill and HTML docs — with a contract-compatibility checker, a semver advisor, and a local release service with a persistent queue, metrics and crash recovery. Every claim of sameness is measured with external tools, never against the real API.',
      'Una cadena open source que fija la spec OpenAPI pública de Resend, la baja a una sola representación intermedia y genera SDKs en TypeScript, Python y Go, un CLI, un servidor MCP, una skill para agentes y docs en HTML — con un revisor de compatibilidad de contrato, un asesor de semver y un servicio local de releases con cola persistente, métricas y recuperación ante caídas. Cada afirmación de igualdad se mide con herramientas externas, nunca contra la API real.',
    ),
    headline: [
      { value: '144', label: s('operations, all on 5 surfaces and in docs/', 'operaciones, todas en 5 superficies y en docs/') },
      { value: '0', label: s('unjustified differences from the official SDKs', 'diferencias sin justificar con los SDKs oficiales') },
      { value: '117/117', label: s('pairs agreeing with oasdiff breaking', 'pares que coinciden con oasdiff breaking') },
      { value: '4.03 GiB', label: s('peak memory of the whole battery · limit 8', 'pico de memoria de toda la batería · límite 8') },
    ],
    caveat: s(
      'Tests never touch Resend’s real API: real deduplication, real rate limits, restricted-key permissions, delivery and latency are not tested. The network-fault criterion (tc netem) was skipped with 77 because it needs sudo.',
      'Las pruebas nunca tocan la API real de Resend: la deduplicación real, los límites de tasa reales, los permisos de claves restringidas, la entrega y la latencia no se prueban. El criterio de fallas de red (tc netem) se omitió con 77 porque necesita sudo.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'spec/ resend.yaml @ resend-openapi 8c6f120b (sha256 in spec/PIN)\n  → ir/ (one representation + overlay.yaml)\n  → sdks/typescript · sdks/python · sdks/go · cli/ · mcp/ · skill/ · docs/\ncompat/  contract-check (vs oasdiff) · semver advice (vs api-extractor, griffe, apidiff)\nrelease/ persistent queue → Verdaccio · pypiserver · file GOPROXY → smoke tests · Prometheus metrics',
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            table: {
              head: [s('Criterion', 'Criterio'), s('Result', 'Resultado')],
              rows: [
                ['C3', s('0 unjustified differences; 139 operations compared with resend-node, 138 with resend-python, 100 with resend-go; 204 justified', '0 diferencias sin justificar; 139 operaciones comparadas con resend-node, 138 con resend-python, 100 con resend-go; 204 justificadas')],
                ['C5', s('144 cases, 0 different between TS, Python, Go, CLI and MCP', '144 casos, 0 distintos entre TS, Python, Go, CLI y MCP')],
                ['C7', s('0 appearances of the test key in 10,809 outputs', '0 apariciones de la clave de prueba en 10,809 salidas')],
                ['C8', s('720 requests through prism proxy --errors, 0 violations', '720 peticiones por prism proxy --errors, 0 violaciones')],
                ['C13', s('the official MCP conformance framework passes on Streamable HTTP and stdio', 'el marco oficial de conformidad MCP pasa en Streamable HTTP y stdio')],
                ['C19', s('no proposed version bump smaller than four external tools require, 58 pairs', 'ningún salto de versión propuesto menor que el que exigen cuatro herramientas externas, 58 pares')],
                ['C22', s('8 SIGKILL cut points, each converging to the reference state', '8 puntos de corte con SIGKILL, cada uno converge al estado de referencia')],
              ],
            },
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('The pinned spec defines no error responses; the error catalogue comes from Resend’s error page, and a server that answers differently would not be detected.', 'La spec fijada no define respuestas de error; el catálogo de errores sale de la página de errores de Resend, y un servidor que responda distinto no se detectaría.'),
              s('`/emails/batch` is treated as all-or-nothing, because partial acceptance is not documented.', '`/emails/batch` se trata como todo o nada, porque la aceptación parcial no está documentada.'),
              s('Python TypedDicts cannot express every schema rule; Go cannot send an optional field as explicit null.', 'Los TypedDict de Python no expresan todas las reglas del esquema; Go no puede enviar un campo opcional como null explícito.'),
              s('The decision log’s quality (C28) needs human judgement.', 'La calidad del registro de decisiones (C28) requiere juicio humano.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make bootstrap\nmake generate             # deterministic: no diff on a second run\nmake battery              # C1–C26 → .paridad/runs/battery.json\nmake verify C=c25         # contract-check vs oasdiff' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/paridad` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/paridad/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * Andén — full deep dive
   * ================================================================ */
  {
    slug: 'anden',
    depth: 'deep',
    abstract: s(
      'A scale-to-zero container platform over a datacenter of 3 simulated nodes on one machine: its own OCI runtime and image store, an edge that holds the first connection to a sleeping service while it wakes, two wake routes (relaunch, and restore with CRIU), placement with anti-affinity, zero-downtime rollouts and rollbacks, and fencing on node crash or partition — all without root.',
      'Una plataforma de contenedores scale-to-zero sobre un datacenter de 3 nodos simulados en una máquina: runtime OCI y almacén de imágenes propios, un edge que retiene la primera conexión a un servicio dormido mientras despierta, dos rutas de despertar (relanzar, y restaurar con CRIU), colocación con anti-afinidad, despliegues y reversiones sin downtime, y fencing ante caída o partición de un nodo — todo sin root.',
    ),
    headline: [
      { value: '53.4 ms', label: s('p50 warm wake by relaunch · p99 250.8 ms', 'p50 del despertar tibio por relanzamiento · p99 250.8 ms') },
      { value: '35.3 ms', label: s('p50 by restore · plain criu restore 16.6 ms', 'p50 por restore · criu restore directo 16.6 ms') },
      { value: '4.70 s', label: s('without service after a node is killed', 'sin servicio tras matar un nodo') },
      { value: '2,220', label: s('OCI runtime-tools assertions ok, 0 not ok', 'aserciones ok de runtime-tools OCI, 0 not ok') },
    ],
    caveat: s(
      'Nodes, crashes and partitions are software on one host: no real NICs, disks, power or inter-host latency. Cold-cache wakes need sudo and were skipped with 77.',
      'Nodos, caídas y particiones son software en un solo host: sin NICs, discos, energía ni latencia entre hosts reales. Los despertares en caché fría necesitan sudo y se omitieron con 77.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'client netns → edge (holds the connection) → service asleep?\n  yes → detection → placement → rootfs → network → start → readiness → first byte\n        route relaunch: new process from the image\n        route restore:  criu restore of the dumped process\nandend (control plane, Postgres) ↔ anden-agent ×3 (node1..3: cgroups v2, netns, nftables)',
          },
        ],
      },
      {
        kind: 'measurements',
        title: s('Wake routes against references (n = 100 each)', 'Rutas de despertar contra referencias (n = 100 cada una)'),
        blocks: [
          {
            table: {
              head: [s('Route', 'Ruta'), s('p50', 'p50'), s('p90', 'p90'), s('p99', 'p99'), s('Reading', 'Lectura')],
              rows: [
                ['anden-relaunch', '54.6', '63.5', '74.8', s('comparable with runc and crun', 'comparable con runc y crun')],
                ['anden-restore', '35.3', '43.3', '58.1', s('equivalent in mechanism to criu restore', 'equivalente en el mecanismo a criu restore')],
                ['runc 1.5.2', '38.0', '43.5', '84.2', '—'],
                ['crun', '88.0', '109.1', '116.0', '—'],
                ['criu restore', '16.6', '17.0', '17.6', '—'],
              ],
            },
          },
          {
            p: s(
              'Density (C26), 32 MiB services by relaunch: from 10 to 1,000 asleep, memory per sleeper fell from 4,048.4 KiB to 112.4 KiB, with 0 errors; the run stopped at the last step, not at the 6 GiB limit.',
              'Densidad (C26), servicios de 32 MiB por relanzamiento: de 10 a 1,000 dormidos, la memoria por dormido bajó de 4,048.4 KiB a 112.4 KiB, con 0 errores; la corrida paró en el último escalón, no en el límite de 6 GiB.',
            ),
          },
        ],
      },
      {
        kind: 'failures',
        title: s('Re-run on this machine', 'Re-corrido en esta máquina'),
        blocks: [
          {
            p: s(
              'On 2026-12-03, C7 passed and C12 failed: all 200 wakes had phases that add up to the client within tolerance, but every restore wake fell back to relaunch — this machine has CRIU 4.3.1 where the repository pins 4.2.1, and LIMITATIONS says a failed dump falls back to relaunch and loses the memory. The versioned run of 2026-11-08 is the one quoted here.',
              'El 2026-12-03, C7 pasó y C12 falló: los 200 despertares tuvieron fases que suman lo del cliente dentro de la tolerancia, pero cada despertar por restore cayó a relanzar — esta máquina tiene CRIU 4.3.1 donde el repositorio fija 4.2.1, y LIMITATIONS dice que un volcado fallido cae a relanzar y pierde la memoria. La corrida versionada del 2026-11-08 es la que se cita aquí.',
            ),
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('Out of scope: live migration between real hosts, BGP and production eBPF, volume replication, fleet scale, microVMs.', 'Fuera de alcance: migración en vivo entre hosts reales, BGP y eBPF de producción, replicación de volúmenes, escala de flota, microVMs.'),
              s('Without root, restore runs without a seccomp filter and supports no volumes; CRIU cannot dump MPTCP sockets.', 'Sin root, restore corre sin filtro seccomp y no admite volúmenes; CRIU no puede volcar sockets MPTCP.'),
              s('Only the declared 20-test OCI subset is required; hooks, AppArmor and SELinux are refused at create.', 'Solo se exige el subconjunto OCI declarado de 20 pruebas; hooks, AppArmor y SELinux se rechazan en create.'),
              s('Fencing trusts that the monotonic clocks of agent and control plane advance together — true on one machine.', 'El fencing confía en que los relojes monotónicos del agente y del plano de control avanzan igual — cierto en una máquina.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make build\nbin/anden up && bin/anden status --json\nmake check\nmake accept          # C1–C30; 0 or 77 accepted\nbin/anden down' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/anden` },
      { label: s('vault/DESIGN.md', 'vault/DESIGN.md'), href: `${GH}/anden/blob/main/vault/DESIGN.md` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/anden/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * calco — full deep dive
   * ================================================================ */
  {
    slug: 'calco',
    depth: 'deep',
    abstract: s(
      'An x86-64 → x86-64 dynamic binary translator for Linux user mode: it loads static and dynamic ELF executables, decodes each guest instruction table-driven and re-encodes it into its own code cache with identity memory mapping and 1:1 registers, chains blocks, emulates a closed table of system calls, delivers signals with exact state, runs threads over a shared cache, invalidates self-modifying code by range — and never makes a guest page executable.',
      'Un traductor binario dinámico de x86-64 a x86-64 para modo usuario de Linux: carga ejecutables ELF estáticos y dinámicos, decodifica cada instrucción del invitado con tablas y la recodifica en su propia caché de código con mapeo de memoria identidad y registros 1:1, encadena bloques, emula una tabla cerrada de llamadas al sistema, entrega señales con estado exacto, corre hilos sobre una caché compartida, invalida código automodificable por rango — y nunca hace ejecutable una página del invitado.',
    ),
    headline: [
      { value: '0', label: s('discrepancies in 100,000 random sequences against the CPU', 'discrepancias en 100,000 secuencias aleatorias contra el CPU') },
      { value: '6/6', label: s('mutants detected, each reduced to ≤ 3 instructions', 'mutantes detectados, cada uno reducido a ≤ 3 instrucciones') },
      { value: '0.3241', label: s('calco ÷ qemu-x86_64, geometric mean', 'calco ÷ qemu-x86_64, media geométrica') },
      { value: '2.2636', label: s('calco ÷ native: the cost of translating', 'calco ÷ nativo: el costo de traducir') },
    ],
    caveat: s(
      'Instruction exactness is shown against one CPU (Zen 3); on another vendor or generation undefined flags and some decodings may differ. Performance comes from one run of the benchmark on one machine against one qemu-x86_64.',
      'La exactitud de instrucción se demuestra contra un CPU (Zen 3); en otro fabricante o generación las flags indefinidas y algunas decodificaciones pueden diferir. El rendimiento sale de una corrida del benchmark en una máquina contra un qemu-x86_64.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'run(rip): BlockMap lookup ──hit──→ enter trampoline → translated block\n             │ miss                         │ exit reason\n             └→ translate under lock:       ├ EXIT_BRANCH → chain: patch the rel32 to the new block\n                decode (isa/scope.tsv)      ├ syscall     → closed table (execve re-runs calco)\n                → re-encode into code cache ├ cpuid       → x86-64-v2 only\n                → publish block             └ signal      → rt_sigframe with exact guest state',
          },
          {
            p: s(
              'Three decisions hold up the rest: identity mapping (a guest address is the same host address), registers 1:1 (guest registers live in host registers while translated code runs, with translator state reached through GS), and no guest page is executable on the host — guest code is only read, to translate it.',
              'Tres decisiones sostienen el resto: mapeo identidad (una dirección del invitado es la misma del anfitrión), registros 1:1 (los registros del invitado viven en los del anfitrión mientras corre código traducido, con el estado del traductor alcanzado por GS) y ninguna página del invitado es ejecutable en el anfitrión — el código del invitado solo se lee, para traducirlo.',
            ),
          },
        ],
      },
      {
        kind: 'measurements',
        title: s('Time against qemu-x86_64 and native (median seconds, pinned to one core)', 'Tiempo contra qemu-x86_64 y nativo (segundos, mediana, fijado a un núcleo)'),
        blocks: [
          {
            table: {
              head: [s('Workload', 'Carga'), s('Native', 'Nativo'), s('qemu-x86_64', 'qemu-x86_64'), s('calco', 'calco')],
              rows: [
                ['sqlite', '6.3511', '17.4328', '8.6286'],
                ['lua', '2.0465', '21.2298', '4.7302'],
                ['tcc', '0.0363', '0.3092', '0.0978'],
                ['gzip', '0.5464', '1.7675', '0.6580'],
                ['sha512-sse', '0.0007', '0.0158', '0.0044'],
              ],
            },
          },
          {
            p: s(
              'calco against qemu-x86_64 is equivalent: the same binary, the same output, translated user mode in both. calco against native is the cost of translating, not a race between equals. Two workloads are very short, so their ratio includes process start-up.',
              'calco contra qemu-x86_64 es equivalente: el mismo binario, la misma salida, modo usuario traducido en ambos. calco contra nativo es el costo de traducir, no una carrera entre iguales. Dos cargas son muy cortas, así que su cociente incluye el arranque del proceso.',
            ),
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            list: [
              s('busybox: 64 cases of 55 applets equal to native; its own suite 903 PASS of 903 in the subset that passes natively.', 'busybox: 64 casos de 55 applets iguales a nativo; su propia suite 903 PASS de 903 en el subconjunto que pasa en nativo.'),
              s('SQLite: the same output and the same SHA-256 of the database file as native; Lua: 9 scripts equal.', 'SQLite: la misma salida y el mismo SHA-256 del archivo de la base que en nativo; Lua: 9 scripts iguales.'),
              s('QEMU’s own x86 tests (test-x86_64, sha512-sse, linux-test, testthread) give identical output natively and under calco.', 'Las propias pruebas x86 de QEMU (test-x86_64, sha512-sse, linux-test, testthread) dan salida idéntica en nativo y bajo calco.'),
              s('Re-run on 2026-12-03: the machine’s own sqlite3 3.54.1 and Python 3.14.10, dynamically linked, printed the same as natively under calco.', 'Re-corrido el 2026-12-03: el sqlite3 3.54.1 y el Python 3.14.10 del propio sistema, enlazados dinámicamente, imprimieron lo mismo que en nativo bajo calco.'),
            ],
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('x86-64 Linux user mode only: no AVX or later (VEX, EVEX), no 32-bit mode, no system mode.', 'Solo modo usuario de Linux x86-64: sin AVX ni posteriores (VEX, EVEX), sin modo de 32 bits, sin modo sistema.'),
              s('The random comparison does not test faults: cases are built not to fault, so CPU exceptions are not compared.', 'La comparación aleatoria no prueba fallas: los casos se construyen para no fallar, así que las excepciones del CPU no se comparan.'),
              s('Self-modifying code is shown with one thread; a thread modifying code another is running is not tested.', 'El código automodificable se muestra con un hilo; un hilo que modifica código que otro está ejecutando no se prueba.'),
              s('Threads are shown by 50 consecutive runs; a race that did not appear is not ruled out.', 'Los hilos se muestran con 50 corridas seguidas; una carrera que no apareció no queda descartada.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make check\ncargo build --release\ntarget/release/calco /usr/bin/sqlite3 :memory: "select sqlite_version()"\npython3 scripts/random_compare.py     # 100,000 cases against the CPU\npython3 scripts/bench.py             # native · qemu-x86_64 · calco' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/calco` },
      { label: s('vault/JIT.md', 'vault/JIT.md'), href: `${GH}/calco/blob/main/vault/JIT.md` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/calco/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * veta — full deep dive
   * ================================================================ */
  {
    slug: 'veta',
    depth: 'deep',
    abstract: s(
      'A columnar analytical SQL engine in Rust with no third-party crates: immutable parts sorted by primary key with a sparse index, column codecs and its own compressor (vlz), background merges with crash recovery, vectorised multi-threaded execution, a cost-based optimizer with cardinality statistics, and its own Parquet reader and writer — compared with ClickHouse and DuckDB on ClickBench and TPC-H.',
      'Un motor SQL analítico columnar en Rust sin crates de terceros: partes inmutables ordenadas por clave primaria con índice disperso, códecs de columna y compresor propio (vlz), fusiones en segundo plano con recuperación ante caídas, ejecución vectorizada y multihilo, un optimizador por costo con estadísticas de cardinalidad y lectura y escritura propias de Parquet — comparado con ClickHouse y DuckDB en ClickBench y TPC-H.',
    ),
    headline: [
      { value: '43/43', label: s('ClickBench equal to DuckDB 2.0.0 and to ClickHouse', 'ClickBench igual a DuckDB 2.0.0 y a ClickHouse') },
      { value: '22/22', label: s('TPC-H at SF1 and at SF10', 'TPC-H en SF1 y en SF10') },
      { value: '1.088', label: s('median q-error of cardinality estimates (≤ 2)', 'error q mediano de las estimaciones de cardinalidad (≤ 2)') },
      { value: '667', label: s('Rust tests + 300 harness tests, 0 failing', 'pruebas de Rust + 300 del arnés, 0 fallos') },
    ],
    caveat: s(
      'The K4 performance closure recorded only whether each threshold was met (every query ≤ 15 times each reference, geometric mean ≤ 4), not the ratios; and all timings are hot, on one machine, because the page cache cannot be dropped without root.',
      'El cierre de rendimiento de K4 solo registró si cada umbral se cumplía (cada consulta ≤ 15 veces cada referencia, media geométrica ≤ 4), no los cocientes; y todos los tiempos son en caliente, en una máquina, porque sin root no se vacía la caché de páginas.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'load (TSV / Parquet) → part: one file per column (codec + vlz) · sparse index per granule\n  merger: pick ≤ 10 parts → merge → publish → covered parts removed after verify\nsql → parser → binder → optimizer (cardinality, join order by cost)\n    → vectorised operators (Scan → Filter → HashAggregate / HashJoin → Project), --threads N',
          },
          {
            p: s(
              'Plan of a real query (demo of 2026-12-03, synthetic rows): a range on the primary key over 1,000,000 rows. The Scan estimated 1,000,000 rows and read 24,576 — the sparse index skipped the rest; the Filter estimated 20,019.5 and kept 20,001.',
              'Plan de una consulta real (demo del 2026-12-03, filas sintéticas): un rango sobre la clave primaria en 1,000,000 filas. El Scan estimó 1,000,000 filas y leyó 24,576 — el índice disperso se saltó el resto; el Filter estimó 20,019.5 y conservó 20,001.',
            ),
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            table: {
              head: [s('Check', 'Comprobación'), s('Result', 'Resultado')],
              rows: [
                ['clickbench-verify --tamper 8', s('FAIL, as it must: the altered reference is detected', 'FAIL, como debe: se detecta la referencia alterada')],
                ['join-reorder', s('cost order 1.961× faster than syntactic on TPC-H SF1, same results', 'orden por costo 1.961× más rápido que el sintáctico en TPC-H SF1, mismos resultados')],
                ['corruption', s('one byte changed in each of 7 file types: the part goes to detached/', 'un byte cambiado en cada uno de 7 tipos de archivo: la parte va a detached/')],
                ['parquet-write', s('what veta writes, DuckDB and ClickHouse read with no differences', 'lo que escribe veta, DuckDB y ClickHouse lo leen sin diferencias')],
                ['compressor', s('vlz ratio 6.509 against lz4’s 5.008; decompression 0.74× of lz4', 'razón de vlz 6.509 contra 5.008 de lz4; descompresión 0.74× de lz4')],
                ['threads', s('T(1 thread) ÷ T(12 threads) ≥ 3.0 on ClickBench', 'T(1 hilo) ÷ T(12 hilos) ≥ 3.0 en ClickBench')],
              ],
            },
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('One node and one process per query: no cluster, replication, network server or production concurrency.', 'Un nodo y un proceso por consulta: sin clúster, replicación, servidor de red ni concurrencia de producción.'),
              s('No INSERT, UPDATE or DELETE in SQL — data enters with `veta load`; no spill to disk.', 'Sin INSERT, UPDATE ni DELETE en SQL — los datos entran con `veta load`; sin derrame a disco.'),
              s('The SQL is the subset the 65 benchmark queries need: no UNION, windows or nested types.', 'El SQL es el subconjunto que piden las 65 consultas de los bancos: sin UNION, ventanas ni tipos anidados.'),
              s('ClickBench uses 10 of its 100 files (10 M rows); TPC-H SF10 has no official answers, so it is compared only with DuckDB.', 'ClickBench usa 10 de sus 100 archivos (10 M filas); TPC-H SF10 no tiene respuestas oficiales, así que solo se compara con DuckDB.'),
              s('veta’s time is process wall clock including start-up; the references report their own — conservative against veta, but not the same measure.', 'El tiempo de veta es reloj de pared del proceso con arranque incluido; las referencias reportan el suyo — conservador contra veta, pero no la misma medida.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make check\npython3 -m harness fetch       # pinned binaries and data\npython3 -m harness all         # every criterion; 77 = a reference binary is missing' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/veta` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/veta/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * oteadero — full deep dive
   * ================================================================ */
  {
    slug: 'oteadero',
    depth: 'deep',
    abstract: s(
      'A single-machine real-time telemetry engine in Go: multi-tenant ingestion with backpressure, quotas and fair share; an append-only log fsynced before acknowledging; event-time windows with watermarks and late-event classification; DDSketch quantiles and HyperLogLog cardinality with published bounds; alert rules on replicated evaluators with leases and epochs; and live tail with gap-free resumption.',
      'Un motor de telemetría en tiempo real en Go, en una máquina: ingestión multi-inquilino con contrapresión, cuotas y reparto justo; un log de solo anexado con fsync antes de confirmar; ventanas por tiempo de evento con watermarks y clasificación de tardíos; cuantiles DDSketch y cardinalidad HyperLogLog con cotas publicadas; reglas de alerta en evaluadores replicados con arrendamientos y épocas; y live tail con reanudación sin huecos.',
    ),
    headline: [
      { value: '271,733', label: s('windows equal to the oracle (re-run 2026-12-03)', 'ventanas iguales al oráculo (re-corrido 2026-12-03)') },
      { value: '0.0099', label: s('worst relative quantile error · bound 0.01', 'peor error relativo de cuantil · cota 0.01') },
      { value: '≤ 5%', label: s('cardinality error in every window', 'error de cardinalidad en todas las ventanas') },
      { value: '≥ 1 M/s', label: s('events sustained with fsync, 8 logical CPUs', 'eventos sostenidos con fsync, 8 CPUs lógicas') },
    ],
    caveat: s(
      'One machine: the ingestion process is not replicated, evaluators are local processes, and there is no historical storage or query language — persistence is the input log and checkpoints.',
      'Una máquina: el proceso de ingestión no está replicado, los evaluadores son procesos locales y no hay almacenamiento histórico ni lenguaje de consultas — la persistencia es el log de entrada y los checkpoints.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'tenants → HTTP ingest (quota, fair share, backpressure) → sequencer → log segments (fsync) → ack\n  → aggregation: event-time windows · watermark · late events · DDSketch · HyperLogLog → exports\n  → evaluate ×N (lease + epoch) → rules → notifications (idempotent keys) → receiver\n  → live tail (resume token) ; /metrics\noracle/: reads only the raw log and recomputes everything — never imports, reads or runs the engine',
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            table: {
              head: [s('Check', 'Comprobación'), s('Result', 'Resultado')],
              rows: [
                ['crit_windows', s('271,733 windows, 0 differences', '271,733 ventanas, 0 diferencias')],
                ['crit_recovery', s('kill -9 and 8,917 bytes truncated: 268,807 windows, 0 differences', 'kill -9 y 8,917 bytes truncados: 268,807 ventanas, 0 diferencias')],
                ['crit_quantiles', s('25,704 quantiles, max relative error 0.00989999', '25,704 cuantiles, error relativo máximo 0.00989999')],
                ['crit_vmalert_replay', s('transitions identical to vmalert in replay', 'transiciones idénticas a vmalert en replay')],
                ['crit_notify_once', s('seeded kills: 0 lost, 0 effective duplicates', 'muertes sembradas: 0 perdidos, 0 duplicados efectivos')],
                ['crit_sim_sweep', s('200 seeds with faults, 0 failed', '200 semillas con fallas, 0 fallidas')],
                ['crit_mutants', s('8 of 8 mutants detected', '8 de 8 mutantes detectados')],
              ],
            },
          },
          {
            p: s('The first four rows were re-run on 2026-12-03 and gave the same verdicts; the rest are the K2 and K3 closures.', 'Los primeros cuatro renglones se re-corrieron el 2026-12-03 y dieron los mismos veredictos; el resto son los cierres de K2 y K3.'),
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('No multi-machine cluster, multi-region, WAN latency or production traffic.', 'Sin clúster de varias máquinas, multirregión, latencia WAN ni tráfico de producción.'),
              s('Drops are not in the log: after a crash, those since the last checkpoint are lost from the counters.', 'Los descartes no están en el log: tras una caída, los ocurridos desde el último checkpoint se pierden de los contadores.'),
              s('Each evaluator aggregates in one thread and can fall behind `serve` under heavy load.', 'Cada evaluador agrega en un solo hilo y puede quedar detrás de `serve` con mucha carga.'),
              s('The VictoriaMetrics comparison is comparable, not equivalent.', 'La comparación con VictoriaMetrics es comparable, no equivalente.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make build && make check\nmake refs        # Prometheus 3.16.0 and VictoriaMetrics v1.155.0, by SHA-256\nmake criteria\npython3 scripts/crit_bench.py' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/oteadero` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/oteadero/blob/main/LIMITATIONS.md` },
    ],
  },

  /* ================================================================ *
   * malla-wg — full deep dive
   * ================================================================ */
  {
    slug: 'malla-wg',
    depth: 'deep',
    abstract: s(
      'A Tailscale-like mesh VPN from scratch in Go: WireGuard in userspace with its own primitives (X25519, ChaCha20-Poly1305, XChaCha20-Poly1305, BLAKE2s, HKDF), a TUN data plane, disco-style discovery and hole punching with path selection and relay-to-direct migration, an HTTPS relay, and a coordination server with keys, peer map and access policies — checked by interop with the kernel and wireguard-go, and by an RFC 4787 NAT matrix.',
      'Una VPN en malla tipo Tailscale desde cero en Go: WireGuard en espacio de usuario con primitivas propias (X25519, ChaCha20-Poly1305, XChaCha20-Poly1305, BLAKE2s, HKDF), plano de datos por TUN, descubrimiento y hole punching con elección de camino y migración de relay a directo, un relay HTTPS y un servidor de coordinación con claves, mapa de pares y políticas de acceso — comprobado por interoperabilidad con el kernel y wireguard-go, y por una matriz de NAT de RFC 4787.',
    ),
    headline: [
      { value: '185', label: s('NAT cells, theory recomputed by test and checker', 'celdas de NAT, teoría recalculada por la prueba y el checker') },
      { value: '5', label: s('cells where an oracle disagreed, recorded as findings', 'celdas donde un oráculo no coincidió, registradas como hallazgos') },
      { value: '2,000/2,000', label: s('pings across a rekey with the kernel', 'pings a través de un rekey con el kernel') },
      { value: '16 + 6 + 11', label: s('exit criteria of K1, K2 and K3, all passing', 'criterios de salida de K1, K2 y K3, todos pasan') },
    ],
    caveat: s(
      'Its cryptography is unaudited: passing RFC and Wycheproof vectors does not show resistance to side channels. The NAT matrix holds for Linux NATs and the simulator — nothing about consumer routers, carrier CGNAT or real populations.',
      'Su criptografía no está auditada: pasar los vectores RFC y Wycheproof no demuestra resistencia a canales laterales. La matriz de NAT vale para NATs de Linux y el simulador — nada sobre routers domésticos, CGNAT de operadores ni poblaciones reales.',
    ),
    sections: [
      {
        kind: 'architecture',
        blocks: [
          {
            code: 'malla up → device (noise IK handshake, timers, anti-replay) ↔ TUN (allowed-IPs routing)\n         → magic bind: disco ping/pong per candidate → confirmed direct path, else relay\n         → malla-relay (HTTPS, carries only WireGuard ciphertext)\nmalla-coord → keys · peer map · policies (symmetric, tags, groups) · revocation',
          },
          {
            p: s(
              'The NAT matrix crosses RFC 4787 mapping (EIM, ADM, APDM) with filtering (EIF, ADF, APDF), plus hairpin and CGNAT, into 185 cells; the theory is computed separately by the test and by the checker, then measured in the seeded simulator and in real nftables NATs inside network namespaces.',
              'La matriz de NAT cruza el mapeo de RFC 4787 (EIM, ADM, APDM) con el filtrado (EIF, ADF, APDF), más hairpin y CGNAT, en 185 celdas; la teoría la calculan por separado la prueba y el checker, y luego se mide en el simulador con semilla y en NATs reales de nftables dentro de espacios de red.',
            ),
          },
        ],
      },
      {
        kind: 'evidence',
        blocks: [
          {
            list: [
              s('Handshake and ping with the kernel’s WireGuard and with wireguard-go, both sides as initiator and responder; preshared key and cookie reply under load.', 'Handshake y ping con el WireGuard del kernel y con wireguard-go, ambos lados como iniciador y respondedor; clave precompartida y respuesta de cookie bajo carga.'),
              s('An encrypted datagram sent twice to the kernel: rx_packets grows by 1.', 'Un dato cifrado enviado dos veces al kernel: rx_packets crece en 1.'),
              s('Crossed initiations in the simulator, seeds 1 to 32: one coherent session in all 32 — after the first closing check found seed 24 deriving none.', 'Iniciaciones cruzadas en el simulador, semillas 1 a 32: una sesión coherente en las 32 — después de que la primera verificación de cierre encontró que la semilla 24 no derivaba ninguna.'),
              s('All UDP blocked: 4 MiB over TCP inside the tunnel arrive through the relay with the same SHA-256; the relay’s capture holds no plaintext byte.', 'Todo el UDP bloqueado: 4 MiB por TCP dentro del túnel llegan por el relay con el mismo SHA-256; la captura del relay no tiene ningún byte en claro.'),
            ],
          },
        ],
      },
      {
        kind: 'failures',
        title: s('Where the theory did not hold', 'Donde la teoría no se sostuvo'),
        blocks: [
          {
            p: s(
              'Three simulator cells stayed relay where the theory says direct, because the bind confirmed a path only by a pong from the pinged address; two real-NAT cells went direct where the theory says relay, because nftables’ APDM answers through the same external port. None was fixed by changing the product. On the unmerged branch p03 the bind confirms by the ping’s destination, and the simulator then matches the theory in all 185 cells.',
              'Tres celdas del simulador quedaron en relay donde la teoría dice directo, porque el bind confirmaba un camino solo con un pong desde la dirección pingueada; dos celdas con NAT real dieron directo donde la teoría dice relay, porque el APDM de nftables responde por el mismo puerto externo. Ninguna se arregló cambiando el producto. En la rama p03, sin fusionar, el bind confirma por el destino del ping, y el simulador coincide entonces con la teoría en las 185 celdas.',
            ),
          },
        ],
      },
      {
        kind: 'limitations',
        blocks: [
          {
            list: [
              s('ADM has no real oracle: nftables cannot express address-dependent mapping, so those cells are measured only in the simulator.', 'ADM no tiene oráculo real: nftables no puede expresar el mapeo dependiente de la dirección, así que esas celdas solo se miden en el simulador.'),
              s('The relay accepts the node key a client declares: a malicious client could receive another node’s relayed ciphertext — availability, not confidentiality.', 'El relay acepta la clave de nodo que declara el cliente: un cliente malicioso podría recibir el ciphertext relayado de otro nodo — disponibilidad, no confidencialidad.'),
              s('Path choice has no hysteresis; without traffic, switching to direct can take up to 30 s.', 'La elección de camino no tiene histéresis; sin tráfico, pasar a directo puede tardar hasta 30 s.'),
              s('Relay and migration measured with one small flow and two nodes; coordination outage measured for 10 s.', 'Relay y migración medidos con un flujo pequeño y dos nodos; la caída de la coordinación medida durante 10 s.'),
              s('Out of scope: port prediction for symmetric NAT, IPv6, kernel-level acceleration.', 'Fuera de alcance: predicción de puertos para NAT simétrico, IPv6, aceleración a nivel del kernel.'),
            ],
          },
        ],
      },
      {
        kind: 'reproduce',
        blocks: [{ code: 'make check\nmake vectors\nmake test-unpriv\ngo test -tags mutant_noreplay -run \'^TestCritAntiReplayProperty$\' ./internal/noise   # must fail' }],
      },
    ],
    sources: [
      { label: s('Repository', 'Repositorio'), href: `${GH}/malla-wg` },
      { label: s('matrix/findings.json', 'matrix/findings.json'), href: `${GH}/malla-wg/blob/main/matrix/findings.json` },
      { label: s('LIMITATIONS.md', 'LIMITATIONS.md'), href: `${GH}/malla-wg/blob/main/LIMITATIONS.md` },
    ],
  },
];

export function getTech(slug: string): TechDoc | undefined {
  return TECH.find((t) => t.slug === slug);
}
