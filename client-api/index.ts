// Modular API layer. MOCK mode serves lib/mockData.ts; API mode calls the future backend (docs/API_CONTRACTS.md).
// Components must only import data helpers from "@/client-api".
export { API, SITE } from "@/lib/config";
export { get, call, errText } from "./http";
export * from "./taxonomy";
export * from "./products";
