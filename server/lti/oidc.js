import { v4 as uuid } from "uuid";

export default function oidc(req, res) {
  const { login_hint, lti_message_hint } = req.query;

  if (!login_hint || !lti_message_hint) {
    return res.status(400).json({
      status: "bad_request",
      message: "Missing required OIDC parameters"
    });
  }

  const state = uuid();
  const nonce = uuid();

  req.session.state = state;
  req.session.nonce = nonce;

  const redirectUrl =
    `${process.env.LTI_AUTH_URL}?` +
    `client_id=${process.env.LTI_CLIENT_ID}` +
    `&login_hint=${login_hint}` +
    `&lti_message_hint=${lti_message_hint}` +
    `&nonce=${nonce}` +
    `&state=${state}` +
    `&redirect_uri=${process.env.BASE_URL}/lti/launch` +
    `&response_type=id_token` +
    `&response_mode=form_post` +
    `&scope=openid`;

  res.redirect(redirectUrl);
}