function login(username, password, callback) {
  console.log("🔐 Memproses login...");
  setTimeout(() => {
    if (username === "shakti" && password === "12345") {
      console.log("✅ Login berhasil!");
      callback(null, { id: 1, username: username });
    } else {
      callback("❌ Login gagal, username atau password salah!");
    }
  }, 2000);
}


function getUserData(user, callback) {
  console.log("📡 Mengambil data user...");
  setTimeout(() => {
    const userData = {
      id: user.id,
      username: user.username,
      saldo: 500000,
      level: "Gold"
    };
    console.log("📂 Data user berhasil diambil.");
    callback(null, userData);
  }, 2000);
}


function tampilkanData(userData, callback) {
  console.log("🧾 Menampilkan data ke layar...");
  setTimeout(() => {
    console.log(`
===== DATA USER =====
ID: ${userData.id}
Username: ${userData.username}
Saldo: Rp ${userData.saldo}
Level: ${userData.level}
=====================
    `);
    callback(null, userData);
  }, 1500);
}


function simpanAktivitas(userData, callback) {
  console.log("💾 Menyimpan aktivitas ke database...");
  setTimeout(() => {
    console.log(`✅ Aktivitas login ${userData.username} tersimpan!`);
    callback(null, "Selesai semua proses!");
  }, 2000);
}


login("shakti", "12345", (err, user) => {
  if (err) return console.log(err);
  getUserData(user, (err, data) => {
    if (err) return console.log(err);
    tampilkanData(data, (err, result) => {
      if (err) return console.log(err);
      simpanAktivitas(result, (err, selesai) => {
        if (err) return console.log(err);
        console.log("🚀 " + selesai);
      });
    });
  });
});
