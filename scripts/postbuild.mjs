import fs from "node:fs";
import path from "node:path";

/**
 * Next.js 16 static export generates the dynamic-route RSC payload at:
 *   out/proyectos/<slug>/__next.proyectos/$d$slug/__PAGE__.txt
 * but the client router requests the flat name:
 *   out/proyectos/<slug>/__next.proyectos.$d$slug.__PAGE__.txt
 * Copying the payload to the flat name keeps client-side navigation working on static hosts.
 */
const outDir = path.join(process.cwd(), "out");
const proyectosDir = path.join(outDir, "proyectos");

if (fs.existsSync(proyectosDir)) {
  let copied = 0;
  for (const entry of fs.readdirSync(proyectosDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const routeDir = path.join(proyectosDir, entry.name);
    const source = path.join(
      routeDir,
      "__next.proyectos",
      "$d$slug",
      "__PAGE__.txt",
    );
    const target = path.join(
      routeDir,
      "__next.proyectos.$d$slug.__PAGE__.txt",
    );
    if (fs.existsSync(source)) {
      fs.copyFileSync(source, target);
      copied += 1;
    }
  }
  console.log(`[postbuild] RSC payloads copiados a nombre plano: ${copied}`);
} else {
  console.warn("[postbuild] No se encontró out/proyectos; ¿se ejecutó next build?");
}
