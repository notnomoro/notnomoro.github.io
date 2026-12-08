import { mkdirSync, writeFileSync } from "node:fs";

const pages = ["logros","mapa","flags","glosario","ruta","cartas","archivo","changelog","ahora","uses","status","hall","visitas","webring","transmision","secreto","creditos","tienda","archivo-muerto","juegos"];
const games = ["idor","alcance","reporte","cesar","logs","correo","clave","memoria","sopa","diffs"];
const titles = {
  logros: "Logros", mapa: "Mapa", flags: "Flags", glosario: "Glosario", ruta: "Ruta", cartas: "Cartas",
  archivo: "Archivo", changelog: "Changelog", ahora: "Ahora", uses: "Uses", status: "Status", hall: "Hall",
  visitas: "Visitas", webring: "Webring", transmision: "Transmision", secreto: "Secreto", creditos: "Creditos",
  tienda: "Tienda", "archivo-muerto": "Archivo muerto", juegos: "Juegos", idor: "IDOR", alcance: "Alcance",
  reporte: "Reporte", cesar: "Cesar", logs: "Logs", correo: "Correo", clave: "Clave", memoria: "Memoria",
  sopa: "Sopa", diffs: "Diffs",
};

function page(rel, importPath, locale, slug) {
  const title = titles[slug] || slug;
  const body = `---
import ImmersionPage from "${importPath}";
---

<ImmersionPage locale="${locale}" page="${slug}" title="${title}" />
`;
  const dir = rel.split("/").slice(0, -1).join("/");
  if (dir) mkdirSync(dir, { recursive: true });
  writeFileSync(rel, body);
}

for (const slug of pages) {
  page(`src/pages/${slug}.astro`, "../components/immersion/ImmersionPage.astro", "es", slug);
  page(`src/pages/en/${slug}.astro`, "../../components/immersion/ImmersionPage.astro", "en", slug);
}
for (const slug of games) {
  page(`src/pages/juegos/${slug}.astro`, "../../components/immersion/ImmersionPage.astro", "es", slug);
  page(`src/pages/en/juegos/${slug}.astro`, "../../../components/immersion/ImmersionPage.astro", "en", slug);
}
console.log("pages written");
