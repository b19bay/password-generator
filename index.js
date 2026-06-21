const crypto = require("crypto");
function generate(length = 16) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  return Array.from(crypto.randomFillSync(new Uint8Array(length))).map((b) => chars[b % chars.length]).join("");
}
console.log(generate(parseInt(process.argv[2]) || 16));
