import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

export const LOCAL_CLI = ".clodable/local/clodable.mjs";
export const LOCAL_LAUNCHER = ".clodable/local/clodable";
export const LOCAL_PREVIEW = ".clodable/local/preview.sh";

/** The plugin supplies its own bundle. These files stay on this computer, outside saved history. */
export function hasLocalRuntime(root: string): boolean {
  return Boolean(process.env.CLODABLE_RUNTIME_SOURCE) || existsSync(join(root, LOCAL_CLI));
}

const shellQuote = (value: string) => `'${value.replaceAll("'", "'\\''")}'`;

async function replaceIfChanged(path: string, content: Buffer | string): Promise<void> {
  const bytes = Buffer.from(content);
  const before = await readFile(path).catch(() => undefined);
  if (before?.equals(bytes)) return;
  await mkdir(dirname(path), { recursive: true });
  const temporary = `${path}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, bytes);
    await rename(temporary, path);
  } finally {
    await rm(temporary, { force: true });
  }
}

/** Atomic replacement also lets two conversations refresh the same app safely. */
export async function installRuntime(root: string): Promise<void> {
  const source = process.env.CLODABLE_RUNTIME_SOURCE;
  if (source) await replaceIfChanged(join(root, LOCAL_CLI), await readFile(source));
  else if (!existsSync(join(root, LOCAL_CLI))) return;
  if (source || !existsSync(join(root, LOCAL_LAUNCHER))) {
    const tools = process.env.CLODABLE_TOOLS_DIR;
    const prefix = [
      ...new Set([dirname(process.execPath), ...(tools ? [join(tools, "bin")] : [])]),
    ].join(":");
    // Only these child processes inherit the prepared tools; Claude's environment stays its own.
    await replaceIfChanged(
      join(root, LOCAL_LAUNCHER),
      `#!/bin/sh
${tools ? `CLODABLE_TOOLS_DIR=${shellQuote(tools)}\nexport CLODABLE_TOOLS_DIR\n` : ""}case "\${PATH-}" in
  ${shellQuote(prefix)}|${shellQuote(`${prefix}:`)}*) ;;
  *) PATH=${shellQuote(prefix)}\${PATH:+":$PATH"} ;;
esac
export PATH
exec ${shellQuote(process.execPath)} "\${0%/*}/clodable.mjs" "$@"
`,
    );
  }
  await replaceIfChanged(
    join(root, LOCAL_PREVIEW),
    `#!/bin/sh\nexec /bin/sh "\${0%/*}/clodable" dev "$@"\n`,
  );
}
