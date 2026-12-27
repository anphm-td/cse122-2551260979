document.addEventListener("DOMContentLoaded", function () {
  const nutCongGat = document.getElementById("cong-gat");
  const elTrangThai = document.getElementById("trang-thai");

  function capNhatTrangThai() {
    const dangToi = document.body.classList.contains("toi");
    nutCongGat.setAttribute("aria-pressed", String(dangToi));
    elTrangThai.textContent = dangToi
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  nutCongGat.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    capNhatTrangThai();
  });

  capNhatTrangThai();
});
