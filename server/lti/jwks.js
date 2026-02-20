import { createPublicKey } from "crypto";

export default function jwks(req, res) {
  if (!process.env.LTI_PRIVATE_KEY) {
    return res.status(500).json({ error: "Missing LTI_PRIVATE_KEY" });
  }

  const publicKey = createPublicKey(process.env.LTI_PRIVATE_KEY);
  const jwk = publicKey.export({ format: "jwk" });

  res.json({
    keys: [
      {
        kty: "RSA",
        kid: "ethoslearn-pilot-key-1",
        use: "sig",
        alg: "RS256",
        n: jwk.n,
        e: jwk.e
      }
    ]
  });
}
