/* ==================================================================== *
 * Runs — terminal output of each project's own commands, run on
 * 2026-12-03 on the development machine (AMD Ryzen 5 5600G, Arch Linux)
 * from a fresh clone of its repository. Copied verbatim; the only edits
 * are a local build path shortened to the binary's name and a scratch
 * data directory shown as ./data. Omissions are stated in `note`.
 * ==================================================================== */
import type { T } from './projects';

export type Run = { id: string; slug: string; date: string; title: T; note?: T; text: string };

export const RUNS: Run[] = [
  {
    id: "vidrio-vjs",
    slug: "vidrio",
    date: "2026-12-03",
    title: { en: "vidrio and vjs, built from main", es: "vidrio y vjs, compilados desde main" },
    text: "$ vidrio --version\nvidrio 0.1.0\n$ vjs demo.js\n6765 7 2026 12\n1,2,3 2,4\nobject 100000000000000000000",
  },
  {
    id: "commitproof-gate",
    slug: "commitproof",
    date: "2026-12-03",
    title: { en: "The K6 report re-rendered, and the K7 gate over the committed evidence", es: "El reporte de K6 re-renderizado, y el gate de K7 sobre la evidencia versionada" },
    note: { en: "The go build line of make is omitted.", es: "Se omite la línea de go build de make." },
    text: "$ make ci-report\nscripts/ci-report.sh\n{\"command\":\"render\",\"exit_code\":0,\"input\":\"20261011T231036Z-C2-3-real-f4505b54.tar.zst\",\"mode\":\"run\",\"outputs\":[{\"bytes\":841275,\"file\":\"20261011T231036Z-C2-3-real-f4505b54.html\",\"sha256\":\"35dc3e484d12349a16546967d953001065287c0f015c5ac0a878c1c67118c94c\"}],\"run_id\":\"20261011T231036Z-C2-3-real-f4505b54\",\"seal_root\":\"a5472bd9c4212b63ab9397b7ff513a05ba7efe81aeeed54c7da492d6b20c4969\",\"verdict\":\"FAIL\"}\nci-report: 20261011T231036Z-C2-3-real-f4505b54.html identical to the committed example (35dc3e484d12349a16546967d953001065287c0f015c5ac0a878c1c67118c94c)\nexit 0\n$ bin/cpgate K7 --evidence evidence/K7\n{\"command\":\"cpgate\",\"criteria\":{\"K7.1\":\"PASS\",\"K7.2\":\"PASS\",\"K7.3\":\"PASS\",\"K7.4\":\"PASS\",\"K7.5\":\"PASS\",\"K7.6\":\"PASS\",\"K7.7\":\"PASS\"},\"exit_code\":0,\"result\":\"PASS\",\"sprint\":\"K7\"}\nexit 0",
  },
  {
    id: "bitacora-replicas",
    slug: "bitacora",
    date: "2026-12-03",
    title: { en: "Three replicas, a follower killed, convergence checked", es: "Tres réplicas, un seguidor matado, convergencia comprobada" },
    text: "$ target/release/bitacora-verify c16\nescrituras_tras_caida: 1000\nsha256 replica1: d5e62ded9be1aa1bac0b852f6dbb57828eea2f6f279e64d810a94b83a628d7df\nsha256 replica2: d5e62ded9be1aa1bac0b852f6dbb57828eea2f6f279e64d810a94b83a628d7df\nsha256 replica3: d5e62ded9be1aa1bac0b852f6dbb57828eea2f6f279e64d810a94b83a628d7df\nsha256 modelo: d5e62ded9be1aa1bac0b852f6dbb57828eea2f6f279e64d810a94b83a628d7df\nconvergencia: identica\nexit 0\n$ target/release/bitacora-verify c25\nkill 2 46\ncaida 2 547\ndeteccion_ms: 501\numbral_ms: 1500\nexit 0",
  },
  {
    id: "mta-sim",
    slug: "mta-proof",
    date: "2026-12-03",
    title: { en: "Simulated-mode properties, and the timeline of one message", es: "Propiedades en modo simulado, y la línea de tiempo de un mensaje" },
    text: "$ python3 -m verifier verify --out out --only determinism,classification,backoff_expiry\nverifier: classification ...\nverifier: backoff_expiry ...\nverifier: determinism ...\npass  classification\npass  backoff_expiry\npass  determinism\nverdict pass: out/report.json\nexit 0\n$ bin/mtaq timeline --db out/runs/backoff-1/engine.db --msg m00000001 | jq -c '{state, attempts: (.attempts|length), first: .attempts[0] | {result, code, enhanced, class}, last: .attempts[-1] | {result, started_at_ms}}'\n{\"state\":\"expired\",\"attempts\":42,\"first\":{\"result\":\"deferred\",\"code\":451,\"enhanced\":\"4.3.0\",\"class\":\"transient\"},\"last\":{\"result\":\"expired\",\"started_at_ms\":423222772}}",
  },
  {
    id: "chispa-limits",
    slug: "chispa",
    date: "2026-12-03",
    title: { en: "A function that spins, one that allocates, one that is healthy", es: "Una función que gira, otra que reserva memoria, otra sana" },
    text: "$ chispa deploy --admin http://127.0.0.1:9701 --project demo --function spin acceptance/functions/spin\ndeployed demo/spin v1\n$ chispa deploy --admin http://127.0.0.1:9701 --project demo --function healthy acceptance/functions/healthy\ndeployed demo/healthy v1\n$ chispa deploy --admin http://127.0.0.1:9701 --project demo --function hog acceptance/functions/hog\ndeployed demo/hog v1\n$ curl -s -w \" %{http_code} %{time_total}s\\n\" http://127.0.0.1:9700/demo/spin\n{\"error\":\"cpu_time_exceeded\"} 546 0.202615s\n$ curl -s -w \" %{http_code} %{time_total}s\\n\" http://127.0.0.1:9700/demo/hog\n{\"error\":\"memory_limit_exceeded\"} 546 0.072470s\n$ curl -s -w \" %{http_code} %{time_total}s\\n\" http://127.0.0.1:9700/demo/healthy\nhealthy 200 0.001739s\n$ chispa logs --data ./data --project demo -n 3\n2026-12-03T20:45:53.455Z demo/spin v1 546 cpu_time_exceeded 202ms id=2e1bcff2-3f38-4a64-9b48-8cf2bc88bd1f\n2026-12-03T20:45:53.532Z demo/hog v1 546 memory_limit_exceeded 72ms id=6353723c-f29b-49da-926c-ccbc6179e586\n2026-12-03T20:45:53.538Z demo/healthy v1 200 ok 2ms id=f8e7fb62-b24e-4f78-9019-1620679ef13b",
  },
  {
    id: "sello-trace",
    slug: "sello",
    date: "2026-12-03",
    title: { en: "Clause → test traceability", es: "Trazabilidad cláusula → prueba" },
    note: { en: "The first lines of the listing are omitted.", es: "Se omiten las primeras líneas del listado." },
    text: "$ bin/sello trace\nDOCUMENTADO email.otp.segundo-uso doc:https://supabase.com/docs/guides/auth/auth-email-passwordless\nDOCUMENTADO email.otp.vencido doc:https://supabase.com/docs/guides/auth/auth-email-passwordless\nDOCUMENTADO email.password.incorrecta doc:https://supabase.com/docs/reference/javascript/auth-signinwithpassword\nDOCUMENTADO model.S5 impl:internal/api/logout.go:54\nDOCUMENTADO model.S6 impl:internal/models/user.go:524\nDOCUMENTADO redirect.lista-permitida.barra-final doc:https://supabase.com/docs/guides/auth/redirect-urls\nDOCUMENTADO redirect.lista-permitida.codificacion doc:https://supabase.com/docs/guides/auth/redirect-urls\nDOCUMENTADO redirect.lista-permitida.fragmento impl:internal/utilities/request.go:131\nDOCUMENTADO redirect.lista-permitida.mayusculas doc:https://supabase.com/docs/guides/auth/redirect-urls\nDOCUMENTADO redirect.lista-permitida.path-traversal doc:https://supabase.com/docs/guides/auth/redirect-urls\nDOCUMENTADO redirect.lista-permitida.query-extra doc:https://supabase.com/docs/guides/auth/redirect-urls\nRESUMEN clausulas=1149 aplicables=508 no-aplicables=641 pruebas=182\nexit 0",
  },
  {
    id: "paridad-cli",
    slug: "paridad",
    date: "2026-12-03",
    title: { en: "The generated CLI against a local endpoint that answers 429 once", es: "El CLI generado contra un endpoint local que responde 429 una vez" },
    note: { en: "The endpoint (and the id it returns) is a 17-line script written for this demo; the lines marked [capture] are what it received.", es: "El endpoint (y el id que devuelve) es un script de 17 líneas escrito para esta demo; las líneas marcadas [capture] son lo que recibió." },
    text: "$ RESEND_BASE_URL=http://127.0.0.1:4810 RESEND_API_KEY=re_test_… paridad emails send --from \"Acme <hola@acme.test>\" --to ana@acme.test --subject \"Folio 1024\" --text \"Listo\" --idempotency-key folio-1024\n{\n  \"id\": \"49a3999c-0ce1-4ea6-ab68-afcd6dc2e794\"\n}\nexit 0\n[capture] POST /emails  authorization: Bearer re_…  idempotency-key: folio-1024\n[capture] body {\"from\":\"Acme <hola@acme.test>\",\"to\":\"ana@acme.test\",\"subject\":\"Folio 1024\",\"text\":\"Listo\"}\n[capture] POST /emails  authorization: Bearer re_…  idempotency-key: folio-1024\n[capture] body {\"from\":\"Acme <hola@acme.test>\",\"to\":\"ana@acme.test\",\"subject\":\"Folio 1024\",\"text\":\"Listo\"}",
  },
  {
    id: "anden-wake",
    slug: "anden",
    date: "2026-12-03",
    title: { en: "Sleep by inactivity, and 200 wakes broken into phases", es: "Sueño por inactividad, y 200 despertares desglosados por fases" },
    note: { en: "C12 fails on this machine: CRIU 4.3.1 is installed where the repository pins 4.2.1, the dump fails and every restore wake falls back to relaunch.", es: "C12 falla en esta máquina: hay CRIU 4.3.1 donde el repositorio fija 4.2.1, el volcado falla y cada despertar por restore cae a relaunch." },
    text: "$ python3 acceptance/c07_sleep.py\nmkdir -p bin\nCGO_ENABLED=0 go build -o bin/ ./cmd/... ./verify/cmd/...\nC7 ok\nexit 0\n$ python3 acceptance/c12_phases.py\nmkdir -p bin\nCGO_ENABLED=0 go build -o bin/ ./cmd/... ./verify/cmd/...\nC12 failed: matched {'relaunch': 200, 'restore': 0}, within tolerance 200/200\nexit 1",
  },
  {
    id: "calco-native",
    slug: "calco",
    date: "2026-12-03",
    title: { en: "The system’s own programs, translated and native", es: "Los programas del propio sistema, traducidos y nativos" },
    text: "$ uname -m\nx86_64\nexit 0\n$ calco /usr/bin/sqlite3 :memory: select sqlite_version(), sum(value*value) from generate_series(1,100000)\n3.54.1|333338333350000\nexit 0\n$ /usr/bin/sqlite3 :memory: select sqlite_version(), sum(value*value) from generate_series(1,100000)\n3.54.1|333338333350000\nexit 0\n$ calco /usr/bin/python3 -I -c import hashlib,sys;print(sys.version.split()[0], hashlib.sha256(b'calco'*1000).hexdigest()[:16])\n3.14.10 1ee32f6cedb95394\nexit 0\n$ /usr/bin/python3 -I -c import hashlib,sys;print(sys.version.split()[0], hashlib.sha256(b'calco'*1000).hexdigest()[:16])\n3.14.10 1ee32f6cedb95394\nexit 0\n$ calco /usr/bin/sh -c echo $((6*7)) | tr 0-9 a-j\nec\nexit 0",
  },
  {
    id: "veta-demo",
    slug: "veta",
    date: "2026-12-03",
    title: { en: "One million rows in four parts, a query, a plan, a merge", es: "Un millón de filas en cuatro partes, una consulta, un plan, una fusión" },
    note: { en: "The rows are synthetic, generated for this demo.", es: "Las filas son sintéticas, generadas para esta demo." },
    text: "$ veta sql --db db CREATE TABLE visits (id BIGINT NOT NULL, city VARCHAR NOT NULL, ms INTEGER NOT NULL, at TIMESTAMP NOT NULL, PRIMARY KEY (id))\n$ veta load --db db --table visits --tsv visits-0.tsv\nload: 1 parts, 250000 rows\n$ veta load --db db --table visits --tsv visits-1.tsv\nload: 1 parts, 250000 rows\n$ veta load --db db --table visits --tsv visits-2.tsv\nload: 1 parts, 250000 rows\n$ veta load --db db --table visits --tsv visits-3.tsv\nload: 1 parts, 250000 rows\n$ veta parts --db db --table visits\nall_1_1_0\t250000\t0\t444493\nall_2_2_0\t250000\t0\t444504\nall_3_3_0\t250000\t0\t444500\nall_4_4_0\t250000\t0\t444503\n$ veta sql --db db SELECT city, count(*) AS n, avg(ms) AS avg_ms, max(ms) FROM visits GROUP BY city ORDER BY n DESC\nZapopan\t200559\t300.13156228341785\t599\nTlajomulco\t200180\t299.8374662803477\t599\nGuadalajara\t199986\t299.41356394947644\t599\nTlaquepaque\t199695\t299.9641703597987\t599\nTonalá\t199580\t300.5582423088486\t599\n$ veta sql --db db --explain-analyze SELECT city, count(*) FROM visits WHERE id BETWEEN 100000 AND 120000 GROUP BY city\n{\"op\":\"Project\",\"est_rows\":5.003054243615123,\"actual_rows\":5,\"relations\":[{\"alias\":\"visits\",\"table\":\"visits\"}],\"predicates\":[\"(visits.id >= 100000)\",\"(visits.id <= 120000)\"],\"children\":[{\"op\":\"HashAggregate\",\"est_rows\":5.003054243615123,\"actual_rows\":5,\"relations\":[{\"alias\":\"visits\",\"table\":\"visits\"}],\"predicates\":[\"(visits.id >= 100000)\",\"(visits.id <= 120000)\"],\"children\":[{\"op\":\"Filter\",\"est_rows\":20019.53125,\"actual_rows\":20001,\"relations\":[{\"alias\":\"visits\",\"table\":\"visits\"}],\"predicates\":[\"(visits.id >= 100000)\",\"(visits.id <= 120000)\"],\"children\":[{\"op\":\"Scan\",\"est_rows\":1000000.0,\"actual_rows\":24576,\"relations\":[{\"alias\":\"visits\",\"table\":\"visits\"}],\"predicates\":[],\"children\":[]}]}]}]}\n$ veta merge --db db --table visits --final\nmerge: visits: 1 merges, 1 active parts\n$ veta parts --db db --table visits\nall_1_4_1\t1000000\t1\t1706243",
  },
  {
    id: "oteadero-oracle",
    slug: "oteadero",
    date: "2026-12-03",
    title: { en: "Engine against its independent oracle", es: "El motor contra su oráculo independiente" },
    note: { en: "The time line under each script is /usr/bin/time.", es: "La línea de tiempo bajo cada script es /usr/bin/time." },
    text: "$ python3 scripts/crit_windows.py\nventanas comparadas: 271733\nventanas: 0 diferencias\n5.89 s\nexit 0\n$ python3 scripts/crit_recovery.py\ntruncated_bytes: 8917\nventanas comparadas: 268807\nventanas: 0 diferencias\n5.91 s\nexit 0\n$ python3 scripts/crit_quantiles.py\ncuantiles comparados: 25704\nerror relativo máximo: 0.00989999\n13.16 s\nexit 0\n$ python3 scripts/crit_sim_same_seed.py\nhash: cf00e968affbff2b0b512d15b33c55f318b32197a9b6751959cae8146a98c145\n0.40 s\nexit 0",
  },
  {
    id: "malla-vectors",
    slug: "malla-wg",
    date: "2026-12-03",
    title: { en: "Own cryptography against the RFC and Wycheproof vectors, and one mutant", es: "Criptografía propia contra los vectores RFC y Wycheproof, y un mutante" },
    text: "$ make vectors\ngo test -count=1 -run '^(TestCritVectors.*|TestCritWycheproof.*)$' ./internal/x25519 ./internal/chachapoly ./internal/blake2s ./internal/hkdf\nok  \tgithub.com/CesarManzoCode/malla-wg/internal/x25519\t0.256s\nok  \tgithub.com/CesarManzoCode/malla-wg/internal/chachapoly\t0.006s\nok  \tgithub.com/CesarManzoCode/malla-wg/internal/blake2s\t0.002s\nok  \tgithub.com/CesarManzoCode/malla-wg/internal/hkdf\t0.002s\n$ go test -tags mutant_noreplay -run TestCritAntiReplayProperty ./internal/noise\n--- FAIL: TestCritAntiReplayProperty (0.00s)\n    replay_test.go:106: property anti-replay violated: seed=20261031 step=1 counter=3 limit=18446744073709543423 highest=3 got=true want=false\nFAIL\nFAIL\tgithub.com/CesarManzoCode/malla-wg/internal/noise\t0.002s\nFAIL\n$ go test -run TestCritAntiReplayProperty ./internal/noise\nok  \tgithub.com/CesarManzoCode/malla-wg/internal/noise\t0.011s",
  },
];

export function runsOf(slug: string): Run[] {
  return RUNS.filter((r) => r.slug === slug);
}
