// === MODUL LAPORAN ADMIN ===
export function showReport(key) {
  return `
    <div class="report">
      <strong>Laporan Admin</strong><br>
      ✅ Laporan berhasil dijalankan.<br>
      Key: ${key}<br>
      Pesan: Proses berhasil dari admin.
    </div>
  `;
}
