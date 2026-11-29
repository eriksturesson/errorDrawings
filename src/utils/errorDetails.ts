// Keep caller-controlled text from injecting terminal escape sequences or fake log lines.
function property(value: unknown, key: string): unknown {
  if (value === null || (typeof value !== "object" && typeof value !== "function")) return undefined;
  try {
    return (value as Record<string, unknown>)[key];
  } catch {
    return undefined;
  }
}

function printable(value: unknown, fallback: string, limit: number): string {
  if (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean" && typeof value !== "bigint") return fallback;
  const text = String(value);
  const truncated = text.length > limit;
  return text.slice(0, limit).replace(/[\x00-\x1f\x7f-\x9f\u2028\u2029\u202a-\u202e\u2066-\u2069]/g, char =>
    "\\u" + ("0000" + char.charCodeAt(0).toString(16)).slice(-4)
  ) + (truncated ? "…" : "");
}

export function errorDetails(error: unknown, fallbackCode: string) {
  const message = property(error, "message");
  return {
    code: printable(property(error, "code") ?? property(error, "status"), fallbackCode, 128),
    message: printable(message ?? error, "Unknown error", 2048),
    severity: property(error, "severity"),
  };
}
