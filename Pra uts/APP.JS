const readline = require("readline");
const { loginPromise } = require("./modules/promiseLogin");
const { showReport } = require("./modules/report");


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("=== HALAMAN LOGIN ADMIN ===");
rl.question("Masukkan username: ", (username) => {
  loginPromise(username)
    .then((key) => {
      console.log("\n✅ Login berhasil!");
      console.log("Key berhasil dibuat:", key);
      showReport(key);
    })
    .catch((err) => console.log(err))
    .finally(() => rl.close());
});
