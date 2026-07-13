#!/usr/bin/env node
// Smoke test: verifies a deployed Avison build serves real config, not placeholders.
// Usage: node scripts/smoke-test.mjs [https://url]
const url = process.argv[2] || process.env.SITE_URL || "https://avison.zozo.solutions";
const REF = "kvegrmsphchukwbxkyzo";
let failed = false;
const fail = (m) => { console.error("✗ " + m); failed = true; };
const ok = (m) => console.log("✓ " + m);

async function main() {
  // 1. homepage 200
  const res = await fetch(url, { redirect: "follow" });
  if (res.status !== 200) fail(`homepage status ${res.status}`); else ok(`homepage 200 (${url})`);
  const html = await res.text();
  if (!/Avison/i.test(html)) fail("homepage HTML missing 'Avison'"); else ok("homepage mentions Avison");

  // 2. JS bundle contains real Supabase ref, no placeholders
  const chunks = [...html.matchAll(/\/_next\/static\/[^"']+\.js/g)].map((m) => m[0]);
  if (chunks.length === 0) fail("no JS chunks referenced in HTML");
  let sawRef = false;
  for (const c of chunks.slice(0, 12)) {
    const j = await fetch(new URL(c, url)).then((r) => r.text()).catch(() => "");
    if (j.includes("placeholder.supabase")) fail(`placeholder Supabase URL in ${c}`);
    if (j.includes(REF)) sawRef = true;
  }
  if (sawRef) ok(`bundle contains real Supabase project ref`);
  else fail("bundle never referenced the real Supabase project ref");

  // 3. properties page 200
  const p = await fetch(new URL("/properties/", url));
  if (p.status !== 200) fail(`/properties status ${p.status}`); else ok("/properties 200");

  console.log(failed ? "\nSMOKE TEST FAILED" : "\nSMOKE TEST PASSED");
  process.exit(failed ? 1 : 0);
}
main().catch((e) => { fail(e.message); process.exit(1); });
