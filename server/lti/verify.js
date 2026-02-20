import { jwtVerify, createRemoteJWKSet } from "jose";

const jwks = createRemoteJWKSet(new URL(process.env.LTI_JWKS_URL));

export async function verifyLaunch(token) {
  const { payload } = await jwtVerify(token, jwks, {
    issuer: process.env.LTI_ISSUER,
    audience: process.env.LTI_CLIENT_ID
  });

  return payload;
}