import type { RequestContext } from "../request-context";

export function GET({ request }: RequestContext) {
  return Response.redirect(new URL("/home", request.url).href, 301);
}
