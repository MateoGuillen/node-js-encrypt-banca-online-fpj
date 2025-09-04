import dotenv from "dotenv";

dotenv.config();

export const AES_KEY = process.env.AES_KEY || "1234567890123456";
export const AES_IV = process.env.AES_IV || "1234567890123456";

export const KEY = new Uint8Array(Buffer.from(AES_KEY, "utf8"));
export const IV = new Uint8Array(Buffer.from(AES_IV, "utf8"));
