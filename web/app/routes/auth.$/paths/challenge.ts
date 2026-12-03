import { generateRegistrationOptions } from "@simplewebauthn/server";
import { hmac } from "../helpers.ts";
import type { EnvAuth } from "../env";

export default async function ({
  request,
  env,
}: {
  request: Request;
  env: EnvAuth;
}) {
  const challenge = env.CHALLENGE.get(env.CHALLENGE.newUniqueId());

  const token = `${challenge.id.toString()}.${btoa(await hmac(env.SECRET, challenge.id.toString()))}`;

  if (request.headers.get("Accept") === "application/json") {
    const username = await request.text();
    if (!username || username.length > 256) {
      return new Response("username_invalid", { status: 400 });
    }
    const options = await generateRegistrationOptions({
      rpName: "Zaraz",
      rpID: new URL(env.ORIGIN).hostname,
      userName: username,
      challenge: challenge.id.toString(),
      attestationType: "none",
      authenticatorSelection: {
        residentKey: "required",
        userVerification: "required",
      },
    });
    await challenge.save({ registrationUsername: username });
    return Response.json(
      { token, options },
      {
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  await challenge.save({});

  return new Response(token, {
    status: 200,
    headers: { "Content-Type": "text/plain" },
  });
}
