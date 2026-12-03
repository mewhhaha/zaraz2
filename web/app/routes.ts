import * as $_index from "./routes/_index.tsx";
import * as $_root_home from "./routes/_root.home/route.tsx";
import * as $auth__ from "./routes/auth.$/route.tsx";
import * as $auth__index from "./routes/auth._index/route.tsx";

export const routes = [
  [new URLPattern({ pathname: "/home" }), $_root_home],
  [new URLPattern({ pathname: "/auth" }), $auth__index],
  [new URLPattern({ pathname: "/" }), $_index],
  [new URLPattern({ pathname: "/auth/*" }), $auth__]
] as const;
