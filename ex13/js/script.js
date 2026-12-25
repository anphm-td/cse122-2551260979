document.addEventListener("DOMContentLoaded", function () {
  const khungDongHo = document.getElementById("dong-ho");
  const khungLoiChao = document.getElementById("loi-chao");

  // Tạo thẻ <img> tương ứng cho 1 chữ số (0 -> 00.gif ... 9 -> 09.gif)
  function taoAnhSo(chuSo) {
    return `<img src="images/0${chuSo}.gif" alt="${chuSo}">`;
  }

  // Tạo cặp ảnh hàng chục và hàng đơn vị cho giờ, phút hoặc giây
  function taoCapAnh(giaTri) {
    const hangChuc = Math.floor(giaTri / 10);
    const hangDonVi = giaTri % 10;
    return taoAnhSo(hangChuc) + taoAnhSo(hangDonVi);
  }

  // Cập nhật đồng hồ LED và lời chào theo giờ hiện hành của máy tính
  function capNhat() {
    const hienTai = new Date();
    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    const anhHaiCham = '<img src="images/haicham.gif" alt=":">';

    // Ghép đủ 8 thẻ <img>: hh:mm:ss
    khungDongHo.innerHTML =
      taoCapAnh(gio) +
      anhHaiCham +
      taoCapAnh(phut) +
      anhHaiCham +
      taoCapAnh(giay);

    // Xác định lời chào theo khung giờ
    let loiChao = "";
    if (gio < 12) {
      loiChao = "Chào buổi sáng!";
    } else if (gio <= 17) {
      loiChao = "Chào buổi chiều!";
    } else {
      loiChao = "Chào buổi tối!";
    }

    khungLoiChao.textContent = loiChao;
  }

  // Hiển thị ngay lập tức khi mở trang, sau đó tự động cập nhật mỗi giây
  capNhat();
  setInterval(capNhat, 1000);
});