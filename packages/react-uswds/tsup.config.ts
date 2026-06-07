import { defineConfig } from "tsup";

// Output formats:
//   dist/index.js   — CJS, for Node.js tooling and bundlers (Webpack, Jest)
//   dist/index.mjs  — ESM, for Vite, Rollup, and Salesforce LWR browser loading
//
// LWR compatibility note: Salesforce Lightning Web Runtime uses an ESM-only
// module loader in the browser. When serving this package inside an LWR page
// (via an lwc:dom="manual" bridge component), reference dist/index.mjs only.
// The CJS entry (dist/index.js) will fail at runtime in an LWR browser context
// because LWR does not support require().

export default defineConfig({
  entry: {
    index:      "src/index.ts",
    agentforce: "src/agentforce.ts",
  },
  format: ["cjs", "esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "dompurify", "@salesforce/agentforce-conversation-client"],
  injectStyle: false,
  treeshake: true,
  splitting: true,
  outDir: "dist"
});
