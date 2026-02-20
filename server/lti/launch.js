import { verifyLaunch } from "./verify.js";
import { CRITIQUE_LENSES } from "./critiqueLenses.js";

export default async function launch(req, res) {
  try {
    const payload = await verifyLaunch(req.body.id_token);
    
console.log("✅ LTI Payload:", payload);


    const roles =
      payload["https://purl.imsglobal.org/spec/lti/claim/roles"] || [];

    const isInstructor = roles.some(r =>
      r.includes("Instructor") || r.includes("TeachingAssistant")
    );

    const context =
      payload["https://purl.imsglobal.org/spec/lti/claim/context"] || {};

    if (isInstructor) {
      res.render("instructor", { context, lenses: CRITIQUE_LENSES });
    } else {
      res.render("student", { context, lenses: CRITIQUE_LENSES });
    }
  } catch (err) {
    console.error(err);
    res.status(401).send("Invalid LTI launch");
  }
}