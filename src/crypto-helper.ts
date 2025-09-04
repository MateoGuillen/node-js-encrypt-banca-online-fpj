import CryptoJS from "crypto-js";
import aesjs from "aes-js";
import { AES_KEY, AES_IV, KEY, IV } from "./config/env";

export type Payload = Record<string, unknown>;

// ==============================
// 🔹 CryptoJS
// ==============================
export function encryptCryptoJS(payload: Payload): string {
  const jsonStr = JSON.stringify(payload);

  const encrypted = CryptoJS.AES.encrypt(
    CryptoJS.enc.Utf8.parse(jsonStr),
    CryptoJS.enc.Utf8.parse(AES_KEY),
    {
      iv: CryptoJS.enc.Utf8.parse(AES_IV),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    }
  );

  return encrypted.ciphertext.toString(CryptoJS.enc.Base64);
}

export function decryptCryptoJS(base64Str: string): Payload {
  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: CryptoJS.enc.Base64.parse(base64Str) } as any,
    CryptoJS.enc.Utf8.parse(AES_KEY),
    {
      iv: CryptoJS.enc.Utf8.parse(AES_IV),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    }
  );

  return JSON.parse(CryptoJS.enc.Utf8.stringify(decrypted));
}

// ==============================
// 🔹 aes-js
// ==============================
function padPKCS7(buffer: Uint8Array): Uint8Array {
  const blockSize = 16;
  const padAmount = blockSize - (buffer.length % blockSize);
  const padding = new Uint8Array(padAmount).fill(padAmount);
  return new Uint8Array([...buffer, ...padding]);
}

function unpadPKCS7(buffer: Uint8Array): Uint8Array {
  const padAmount = buffer[buffer.length - 1];
  return buffer.slice(0, buffer.length - padAmount);
}

export function encryptAESjs(payload: Payload): string {
  const jsonStr = JSON.stringify(payload);
  const data = new Uint8Array(Buffer.from(jsonStr, "utf8"));

  const paddedData = padPKCS7(data);
  const aesCbc: any = new (aesjs.ModeOfOperation as any).cbc(KEY, IV);

  const encryptedBytes = aesCbc.encrypt(paddedData);
  return Buffer.from(encryptedBytes).toString("base64");
}

export function decryptAESjs(base64Str: string): Payload {
  const encryptedBytes = new Uint8Array(Buffer.from(base64Str, "base64"));
  const aesCbc: any = new (aesjs.ModeOfOperation as any).cbc(KEY, IV);

  const decryptedBytes = aesCbc.decrypt(encryptedBytes);
  const unpadded = unpadPKCS7(decryptedBytes);

  return JSON.parse(Buffer.from(unpadded).toString("utf8"));
}

// ==============================
// 🔹 Helper genérico
// ==============================
export function encrypt(
  payload: Payload,
  lib: "cryptojs" | "aesjs" = "cryptojs"
): string {
  return lib === "aesjs" ? encryptAESjs(payload) : encryptCryptoJS(payload);
}

export function decrypt(
  base64Str: string,
  lib: "cryptojs" | "aesjs" = "cryptojs"
): Payload {
  return lib === "aesjs" ? decryptAESjs(base64Str) : decryptCryptoJS(base64Str);
}

// ==============================
// 🚀 Ejemplo de uso
// ==============================
if (require.main === module) {
  const payload: Payload = { usuario: "mateo", clave: "1234" };

  console.log("Payload original:", payload);

  const encCryptoJS = encrypt(payload, "cryptojs");
  console.log("\n🔒 CryptoJS cifrado (Base64):", encCryptoJS);
  console.log("🔓 CryptoJS descifrado:", decrypt(encCryptoJS, "cryptojs"));

  const encAESjs = encrypt(payload, "aesjs");
  console.log("\n🔒 aes-js cifrado (Base64):", encAESjs);
  console.log("🔓 aes-js descifrado:", decrypt(encAESjs, "aesjs"));

  // ✅ Cross test
  console.log("\n✅ Descifrado cruzado:");
  console.log("AESjs descifra CryptoJS:", decrypt(encCryptoJS, "aesjs"));
  console.log("CryptoJS descifra AESjs:", decrypt(encAESjs, "cryptojs"));
}
