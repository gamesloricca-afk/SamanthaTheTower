import { decodeSaveFile, decodeInflatedSave } from "thetowersdk/save-decoder";
import {
  readToolExportJson, readWorkshopFromSaveRoot, readModulesFromSaveRoot,
  readCardsFromSaveRoot, readLabsFromSaveRoot, readPerkChoicesFromSaveRoot,
  readRelicsFromSaveRoot, findBattleHistoryItems
} from "thetowersdk/save";

const extractors = Object.freeze({
  workshop: readWorkshopFromSaveRoot, modules: readModulesFromSaveRoot,
  cards: readCardsFromSaveRoot, labs: readLabsFromSaveRoot,
  perks: readPerkChoicesFromSaveRoot, relics: readRelicsFromSaveRoot,
  battleHistory: findBattleHistoryItems
});
export const SDK_VERSION = "0.14.1";
export const EXTRACTOR_NAMES = Object.freeze(Object.keys(extractors));
export const decodeWithPublicBrowserApi = input => decodeSaveFile(input);
export const decodeWithPublicInflatedApi = input =>
  decodeInflatedSave(input instanceof Uint8Array ? input : new Uint8Array(input));
export const decodeWithPublicJsonReader = input =>
  readToolExportJson(input instanceof Uint8Array ? input : new Uint8Array(input));
export function extractAll(root) {
  return Object.fromEntries(Object.entries(extractors).map(([name, fn]) => [name, fn(root)]));
}
