import type { Config } from "@react-router/dev/config";
import { BASE_PATH } from "./base-path.mjs";

export default {
  ssr: true,
  basename: BASE_PATH,
} satisfies Config;
