import { bindings, defineConfig, defineWorker, exports } from "cf/config";
import process from "node:process";
import * as entrypoint from "./worker/main.ts" with { type: "cf-worker" };

const worker = defineWorker({
  name: "zaraz2",
  entrypoint,
  compatibilityDate: "2025-06-15",
  compatibilityFlags: ["nodejs_als", "webcrypto_modern_algorithms"],
  observability: { logs: { enabled: true } },
  exports: {
    DurableObjectUser: exports.durableObject({ storage: "legacy-kv" }),
    DurableObjectPasskey: exports.durableObject({ storage: "legacy-kv" }),
    DurableObjectChallenge: exports.durableObject({ storage: "legacy-kv" }),
  },
});

export default defineConfig(({ mode }) => ({
  worker: {
    ...worker,
    env: {
      ORIGIN: bindings.text(
        mode === "development"
          ? (process.env.ZARAZ_LOCAL_ORIGIN ?? "http://localhost:8787")
          : "https://zaraz2.app",
      ),
      DEMO:
        mode === "development" && process.env.DEMO
          ? bindings.text(process.env.DEMO)
          : undefined,
      SECRET_KEY: bindings.secret(),
      OBJECT_USER: bindings.durableObject({
        worker,
        exportName: "DurableObjectUser" as const,
      }),
      OBJECT_PASSKEY: bindings.durableObject({
        worker,
        exportName: "DurableObjectPasskey" as const,
      }),
      OBJECT_CHALLENGE: bindings.durableObject({
        worker,
        exportName: "DurableObjectChallenge" as const,
      }),
      ASSETS: bindings.assets(),
    },
  },
}));
