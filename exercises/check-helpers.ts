// Hilfsfunktionen für die Selbstchecks der Übungen. Nicht Teil der Aufgaben.
import { execFileSync } from 'node:child_process';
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
