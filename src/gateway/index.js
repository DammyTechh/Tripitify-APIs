const { Router } = require("express");
const router = Router();


const authRouter = require("../components/user/routes/auth.routes");
const onboardingRoute = require("../components/user/routes/onboarding-routes");
const docsRouter = require("../documentation/route");


router.use("/auth", authRouter);
router.use("/onboarding", onboardingRoute);
router.use("/docs", docsRouter);

module.exports = router;
