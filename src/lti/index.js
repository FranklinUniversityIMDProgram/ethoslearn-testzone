export function initLTI(app) {
  console.log("🔧 LTI module loaded (safe mode)");

  app.get("/lti/health", (req, res) => {
    res.json({ status: "LTI module active" });
  });
}
