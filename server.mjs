// Production server. Same as react-router-serve, plus: the app is served from its folder (BASE_PATH),
// e.g. https://www.vpcommerce.tech/reelstage. Anything outside the folder is sent into it.
import compression from "compression";
import express from "express";
import morgan from "morgan";
import { createRequestHandler } from "@react-router/express";
import { BASE_PATH } from "./base-path.mjs";

const build = await import("./build/server/index.js");
const app = express();
app.disable("x-powered-by");
app.set("trust proxy", true);

app.use((req, res, next) => {
  const inFolder = req.path === BASE_PATH || req.path.startsWith(BASE_PATH + "/");
  if (inFolder) return next();
  const status = req.method === "GET" || req.method === "HEAD" ? 301 : 308;
  return res.redirect(status, BASE_PATH + (req.originalUrl === "/" ? "" : req.originalUrl));
});

app.use(compression());
app.use(`${BASE_PATH}/assets`, express.static("build/client/assets", { immutable: true, maxAge: "1y" }));
app.use(BASE_PATH, express.static("build/client", { maxAge: "1h" }));
app.use(morgan("tiny"));
app.all("*", createRequestHandler({ build, mode: process.env.NODE_ENV }));

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`ReelStage listening on port ${port}, folder ${BASE_PATH}`));
