export function readEnv(name: string, fallback?: string): string | undefined {
  return process.env[name] ?? fallback;
}
