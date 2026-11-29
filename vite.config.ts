import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { createRequire } from "module";
import { hanzoguiAliases } from "@hanzogui/vite-plugin";

const require = createRequire(import.meta.url);
// react-native-svg (pulled in by the gui icon set) ships its web implementation
// beside the native one; only the package's native entry is declared, so point
// at the web build explicitly.
const rnSvgWeb = path.join(
  path.dirname(require.resolve("react-native-svg/package.json")),
  "lib/module/ReactNativeSVG.web.js",
);

const STATIC_SUBROUTES = [
  "case-study",
  "case-study/triller",
  "case-study/damon",
  "case-study/skully",
  "case-study/bellabeat",
  "case-study/casper",
  "case-study/cover",
  "case-study/arca",
  "case-study/kanoa",
  "case-study/myle",
  "case-study/unikoin",
  "case-study/wolf",
];

/**
 * Emits explicit static HTML entrypoints for each real case-study route WITHOUT
 * creating a 404.html catch-all. That guarantees valid direct links return HTTP
 * 200 on static S3/Sites hosting while unknown routes genuinely return HTTP 404.
 */
function emitStaticRoutesPlugin(): Plugin {
  return {
    name: "sensei-emit-static-routes",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const indexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const html = fs.readFileSync(indexPath, "utf8");
      for (const route of STATIC_SUBROUTES) {
        const outDir = path.join(distDir, route);
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: true, // use 0.0.0.0 instead of ::
    port: 8080,
  },
  plugins: [react(), emitStaticRoutesPlugin()],
  define: {
    // @hanzo/gui's cross-platform code branches on these at module scope.
    "process.env.NODE_ENV": JSON.stringify(process.env.NODE_ENV || "development"),
    "process.env.GUI_TARGET": JSON.stringify("web"),
    "process.env.TAMAGUI_TARGET": JSON.stringify("web"),
    global: "globalThis",
  },
  resolve: {
    // @hanzo/gui is cross-platform; on the web it resolves through the
    // react-native-web-lite shim and the `.web.*` variants of its deps.
    extensions: [".web.tsx", ".web.ts", ".web.jsx", ".web.js", ".mjs", ".tsx", ".ts", ".jsx", ".js", ".json"],
    alias: [
      { find: "@", replacement: path.resolve(__dirname, "./src") },
      {
        find: /^react-native\/Libraries\/Utilities\/(codegenNativeComponent|codegenNativeCommands?)$/,
        replacement: path.resolve(__dirname, "script/rn-codegen-stub.mjs"),
      },
      { find: /^react-native$/, replacement: path.resolve(__dirname, "script/react-native-web-shim.mjs") },
      { find: /^react-native-svg$/, replacement: rnSvgWeb },
      ...hanzoguiAliases({ rnwLite: true }),
    ],
  },
});
