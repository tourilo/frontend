export function isRecord(v: unknown): v is Record<string, unknown> {
    return typeof v === "object" && v !== null;
}
export function getStr(obj: Record<string, unknown>, key: string, fallback: string) {
    const v = obj[key];
    return typeof v === "string" ? v : fallback;
}