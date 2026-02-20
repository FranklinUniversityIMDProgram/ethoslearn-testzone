import express from "express";
import session from "express-session";
import dotenv from "dotenv";

import oidc from "./lti/oidc.js";
import launch from "./lti/launch.js";
import jwks from "./lti/jwks.js";

dotenv.config();

const ltiEnabled = process.env.LTI_ENABLED === "true";

const app = express();

// Required for LTI form_post launch
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Required for secure cookies behind DigitalOcean proxy
app.set("trust proxy", 1);

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: true,      // required for HTTPS
      sameSite: "None"   // required for iframe (Canvas)
    }
  })
);

if (ltiEnabled) {
  console.log("✅ LTI Enabled");

  app.post("/lti/oidc", oidc);
  app.post("/lti/launch", launch);
  app.get("/lti/jwks", jwks);

  app.get("/lti/health", (_, res) => {
    res.json({ status: "LTI module active" });
  });

} else {
  console.log("⚠️ LTI Disabled");
}

app.get("/", (_, res) => {
  res.send("✅ EthosLearn LTI Pilot is running.");
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});