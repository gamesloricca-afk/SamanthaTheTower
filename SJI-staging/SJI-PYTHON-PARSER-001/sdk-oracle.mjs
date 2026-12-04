import { readFile,writeFile } from "node:fs/promises";
import { readToolExportJson,findBattleHistoryItems } from "thetowersdk/save";
const [input,output]=process.argv.slice(2); if(!input||!output) throw new Error("Usage: node sdk-oracle.mjs input output");
const bytes=await readFile(input); const root=readToolExportJson(new Uint8Array(bytes));
if(!root) throw new Error("TowerSDK rejected synthetic Tool Export");
await writeFile(output,JSON.stringify({root,battleHistory:findBattleHistoryItems(root)},null,2)+"\n");
console.log("Sanitized synthetic SDK oracle generated.");
