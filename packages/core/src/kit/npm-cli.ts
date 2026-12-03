import packageInfo from "../../package.json" with { type: "json" };

// release.mjs keeps core and the CLI on the same version; bundling embeds this exact pin.
export const NPM_CLI = `clodable@${packageInfo.version}`;
