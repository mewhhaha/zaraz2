import { routes } from "../app/routes.ts";
import { router } from "@mewhhaha/ruwuter";
import { SERVICE_WORKER_SOURCE } from "./sw";

export { DurableObjectUser } from "../app/objects/user.js";
export { DurableObjectPasskey } from "../app/objects/passkey.js";
export { DurableObjectChallenge } from "../app/objects/challenge.js";

const app = router<Cloudflare.Env>(routes);

const handler: ExportedHandler<Cloudflare.Env> = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/sw.js") {
      return new Response(SERVICE_WORKER_SOURCE, {
        status: 200,
        headers: {
          "Content-Type": "text/javascript; charset=utf-8",
          "Cache-Control": "no-store",
          "Service-Worker-Allowed": "/",
        },
      });
    }

    try {
      return await app.fetch(request, env, ctx);
    } catch (error) {
      if (error instanceof Response) return error;
      throw error;
    }
  },
};

export default handler;
