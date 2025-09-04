import { encrypt, decrypt } from "./crypto-helper";

const payload = {
  usuario: "mateo",
  clave: "1234",
};

// 🔹 Encriptar con CryptoJS
const encryptedCryptoJS = encrypt(payload, "cryptojs");
console.log("Encrypted (CryptoJS):", encryptedCryptoJS);

// 🔹 Encriptar con aes-js
const encryptedAESjs = encrypt(payload, "aesjs");
console.log("Encrypted (aes-js):", encryptedAESjs);

// 🔓 Desencriptar
const decryptedCryptoJS = decrypt(encryptedCryptoJS, "cryptojs");
console.log("Decrypted (CryptoJS):", decryptedCryptoJS);

const decryptedAESjs = decrypt(encryptedAESjs, "aesjs");
console.log("Decrypted (aes-js):", decryptedAESjs);

// ✅ Cross test: descifrar con la otra librería
console.log("\n✅ Cross decryption:");
console.log("AESjs descifra CryptoJS:", decrypt(encryptedCryptoJS, "aesjs"));
console.log("CryptoJS descifra AESjs:", decrypt(encryptedAESjs, "cryptojs"));
