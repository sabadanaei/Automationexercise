import path from "node:path";
import { config as loadEnv } from "dotenv";

type SupportedEnv = "qa" | "staging" | "prod";

const testEnv = (process.env.TEST_ENV ?? "prod") as SupportedEnv;
const envFile = `.env.${testEnv}`;

loadEnv({ path: path.resolve(process.cwd(), envFile) });

const fallbackBaseUrl = "https://automationexercise.com";

export const envConfig = {
  testEnv,
  baseUrl: process.env.BASE_URL ?? fallbackBaseUrl,
};
