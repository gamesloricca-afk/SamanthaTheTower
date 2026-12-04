import { build, version as esbuildVersion } from "esbuild";
import { createHash } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.argv[2] ?? join(root, "dist"));
const pkgPath = fileURLToPath(import.meta.resolve("thetowersdk/package.json"));
const pkg = JSON.parse(await readFile(pkgPath, "utf8"));
if (pkg.name !== "thetowersdk" || pkg.version !== "0.14.1") throw new Error("Unexpected SDK identity/version.");
await mkdir(outputDir, { recursive: true });
const outputFile = join(outputDir, "sji-sdk-public-api.mjs");
const result = await build({
  entryPoints: [join(root, "browser-entry.mjs")], outfile: outputFile,
  bundle: true, platform: "browser", format: "esm", target: ["es2022"],
  treeShaking: true, sourcemap: false, legalComments: "none", metafile: true
});
const output = Object.values(result.metafile.outputs).find(x => x.entryPoint?.endsWith("browser-entry.mjs"));
if (!output) throw new Error("Browser bundle output missing.");
if (output.imports.some(x => x.external)) throw new Error("External imports remain in browser bundle.");
const sdkInputs = Object.keys(result.metafile.inputs).filter(x => x.includes("thetowersdk"));
if (!sdkInputs.some(x => x.includes("save-decoder")) || !sdkInputs.some(x => x.includes("/save/"))) {
  throw new Error("Public decoder/extractor sources absent from bundle.");
}
const bytes = await readFile(outputFile);
const report = {
  status: "PUBLIC_API_BROWSER_BUILD_PASSED", sdk: { name: pkg.name, version: pkg.version },
  entryPoints: ["thetowersdk/save-decoder", "thetowersdk/save"],
  bundler: { name: "esbuild", version: esbuildVersion },
  target: { platform: "browser", format: "esm", ecmaScript: "es2022" },
  output: { file: "sji-sdk-public-api.mjs", bytes: (await stat(outputFile)).size,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    externalImportCount: output.imports.filter(x => x.external).length },
  bundledSdkInputCount: sdkInputs.length, testData: "No player data read during build."
};
await writeFile(join(outputDir, "build-report.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
