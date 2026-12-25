// Hilfsfunktionen für die Selbstchecks der Übungen. Nicht Teil der Aufgaben.
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import path from 'node:path';

function run(bin: string, args: string[]): string {
  try {
    execFileSync(process.execPath, [path.resolve(bin), ...args], { encoding: 'utf8', stdio: 'pipe' });
    return '';
  } catch (error) {
    const { stdout, stderr } = error as { stdout?: string; stderr?: string };
    return `${stdout ?? ''}${stderr ?? ''}`.trim() || String(error);
  }
}

/** Typprüfung eines Übungsordners. Liefert die Fehlermeldungen, leer heißt fehlerfrei. */
export function typeErrors(folder: string): string {
  return run('node_modules/typescript/bin/tsc', ['--noEmit', '-p', folder]);
}

/** ESLint für einen Übungsordner. Liefert die Meldungen, leer heißt fehlerfrei. */
export function lintErrors(folder: string): string {
  return run('node_modules/eslint/bin/eslint.js', ['--no-ignore', folder]);
}

export interface TestRun {
  passed: number;
  failed: number;
  /** Meldungen von Playwright, zum Beispiel wenn die Datei fehlt. */
  output: string;
}

interface JsonReport {
  stats: { expected: number; unexpected: number };
  errors: { message?: string }[];
}

/**
 * Führt eine Testdatei in einem eigenen Playwright-Lauf aus und zählt die Ergebnisse.
 * `config` ist die Playwright-Konfiguration, `file` ein Teil des Dateinamens.
 */
export function runTests(config: string, file: string, env: Record<string, string> = {}): TestRun {
  const childEnv: NodeJS.ProcessEnv = { ...process.env, ...env };
  delete childEnv.CI; // sonst würde der innere Lauf einen zweiten Shop starten
  const args = ['test', '-c', config, file, '--workers=1', '--reporter=json', '--output=test-results/selfcheck'];
  const result = spawnSync(process.execPath, [path.resolve('node_modules/@playwright/test/cli.js'), ...args], {
    encoding: 'utf8',
    env: childEnv,
    maxBuffer: 50 * 1024 * 1024,
  });
  try {
    const report = JSON.parse(result.stdout) as JsonReport;
    return {
      passed: report.stats.expected,
      failed: report.stats.unexpected,
      output: report.errors.map((error) => error.message ?? '').join('\n'),
    };
  } catch {
    return { passed: 0, failed: 0, output: `${result.stdout}${result.stderr}`.trim() };
  }
}

/** Startet einen zweiten Shop mit Fehlerschalter. Rückgabe: Funktion zum Beenden. */
export async function startFaultyShop(port: number, faults: string): Promise<() => void> {
  const args = ['--disable-warning=ExperimentalWarning', '--import', 'tsx', 'app/backend/src/server.ts', '--mode=test'];
  const shop = spawn(process.execPath, args, {
    env: { ...process.env, PORT: String(port), SHOP_FAULTS: faults },
    stdio: 'ignore',
  });
  for (let attempt = 0; attempt < 100; attempt++) {
    await sleep(100);
    if (shop.exitCode !== null) break;
    const response = await fetch(`http://localhost:${port}/api/health`).catch(() => null);
    if (response?.ok && shop.exitCode === null) return () => void shop.kill();
  }
  shop.kill();
  throw new Error(`Der Shop mit Fehlerschalter startet nicht. Ist Port ${port} belegt?`);
}
