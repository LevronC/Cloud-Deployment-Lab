import dotenv from "dotenv";

dotenv.config();

const required = ["NODE_ENV", "PORT", "APP_API_KEY"];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const portNumber = Number(process.env.PORT);
if (Number.isNaN(portNumber) || portNumber <= 0) {
  throw new Error("PORT must be a positive number");
}

export const env = {
  nodeEnv: process.env.NODE_ENV as string,
  port: portNumber,
  apiKey: process.env.APP_API_KEY as string,
  appName: process.env.APP_NAME || "OpsBoard API",
  allowedOrigin: process.env.ALLOWED_ORIGIN || "*"
};
