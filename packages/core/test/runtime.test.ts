import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { promisify } from "node:util";
import { afterEach, describe, expect, it, vi } from "vitest";
import { installRuntime, LOCAL_CLI, LOCAL_LAUNCHER, LOCAL_PREVIEW } from "../src/kit/runtime.js";

const run = promisify(execFile);
const roots: string[] = [];
const executable = Object.getOwnPropertyDescriptor(process, "execPath")!;

afterEach(async () => {
  Object.defineProperty(process, "execPath", executable);
  vi.unstubAllEnvs();
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
});

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), "clodable's runtime "));
  roots.push(root);
  const source = join(root, "installed 'copy.mjs");
  const tools = join(root, "tools 'folder");
  const node = join(root, "node 'folder", "node");
  await mkdir(dirname(node), { recursive: true });
  await symlink(executable.value as string, node);
  Object.defineProperty(process, "execPath", { ...executable, value: node });
  await writeFile(
    source,
    `import { execFileSync } from "node:child_process";
console.log(JSON.stringify({
  args: process.argv.slice(2),
  path: process.env.PATH,
  tools: process.env.CLODABLE_TOOLS_DIR,
  language: process.env.CLODABLE_LANGUAGE,
  port: process.env.PORT,
  child: execFileSync("node", ["-p", "process.versions.node"], { encoding: "utf8" }).trim()
}));
`,
  );
  vi.stubEnv("CLODABLE_RUNTIME_SOURCE", source);
  vi.stubEnv("CLODABLE_TOOLS_DIR", tools);
  vi.stubEnv("CLODABLE_LANGUAGE", "fr");
  return { root, source, tools, node };
}

describe.skipIf(process.platform === "win32")("installed runtime launchers", () => {
  it("runs commands and preview children with private tools and each caller's language", async () => {
    const { root, tools, node } = await fixture();
    const parentPath = process.env.PATH;
    await installRuntime(root);
    const [command, preview] = await Promise.all([
      run("/bin/sh", [LOCAL_LAUNCHER, "status", "a 'quoted value", "$literal"], {
        cwd: root,
        env: { PATH: "/missing", CLODABLE_LANGUAGE: "fr" },
      }),
      run("/bin/sh", [LOCAL_PREVIEW, "--port", "5189"], {
        cwd: root,
        env: { PATH: "/missing", CLODABLE_LANGUAGE: "en", PORT: "5189" },
      }),
    ]);
    expect(JSON.parse(command.stdout)).toEqual({
      args: ["status", "a 'quoted value", "$literal"],
      path: `${dirname(node)}:${join(tools, "bin")}:/missing`,
      tools,
      language: "fr",
      child: process.versions.node,
    });
    expect(JSON.parse(preview.stdout)).toMatchObject({
      args: ["dev", "--port", "5189"],
      tools,
      language: "en",
      port: "5189",
      child: process.versions.node,
    });
    expect(process.env.PATH).toBe(parentPath);
  });

  it("keeps refreshes stable and reuses an existing runtime without carrying another session's language", async () => {
    const { root, tools, node } = await fixture();
    await installRuntime(root);
    const before = await readFile(join(root, LOCAL_LAUNCHER), "utf8");
    vi.stubEnv("PATH", `${dirname(node)}:${join(tools, "bin")}:/missing`);
    vi.stubEnv("CLODABLE_LANGUAGE", "en");
    await Promise.all([installRuntime(root), installRuntime(root)]);
    expect(await readFile(join(root, LOCAL_LAUNCHER), "utf8")).toBe(before);
    const child = await run("/bin/sh", [LOCAL_LAUNCHER, "history"], {
      cwd: root,
      env: { PATH: process.env.PATH, CLODABLE_LANGUAGE: "en" },
    });
    expect(JSON.parse(child.stdout).path).toBe(process.env.PATH);
    vi.stubEnv("CLODABLE_RUNTIME_SOURCE", undefined);
    vi.stubEnv("CLODABLE_TOOLS_DIR", undefined);
    await installRuntime(root);
    expect(await readFile(join(root, LOCAL_LAUNCHER), "utf8")).toBe(before);
    const inherited = await run("/bin/sh", [LOCAL_LAUNCHER, "history"], {
      cwd: root,
      env: { PATH: "/missing" },
    });
    expect(JSON.parse(inherited.stdout)).toMatchObject({ tools, child: process.versions.node });
    expect(JSON.parse(inherited.stdout)).not.toHaveProperty("language");
  });

  it("keeps a working runtime when its source cannot be read, and creates a launcher for an existing local bundle", async () => {
    const { root, source } = await fixture();
    await installRuntime(root);
    const before = await readFile(join(root, LOCAL_LAUNCHER), "utf8");
    await rm(source);
    await expect(installRuntime(root)).rejects.toThrow();
    expect(await readFile(join(root, LOCAL_LAUNCHER), "utf8")).toBe(before);
    await rm(join(root, LOCAL_LAUNCHER));
    vi.stubEnv("CLODABLE_RUNTIME_SOURCE", undefined);
    await installRuntime(root);
    const result = await run("/bin/sh", [LOCAL_LAUNCHER, "check"], {
      cwd: root,
      env: { PATH: "/missing" },
    });
    expect(JSON.parse(result.stdout).args).toEqual(["check"]);
    expect(await readFile(join(root, LOCAL_CLI), "utf8")).toContain("execFileSync");
  });
});
