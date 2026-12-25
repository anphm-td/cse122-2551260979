document.addEventListener("DOMContentLoaded", function () {
  const formLich = document.getElementById("form-lich");
  const inputNgay = document.getElementById("nhap-ngay");
  const inputThang = document.getElementById("nhap-thang");
  const inputNam = document.getElementById("nhap-nam");

  const elNam = document.getElementById("hien-thi-nam");
  const elThang = document.getElementById("hien-thi-thang");
  const elNgay = document.getElementById("hien-thi-ngay");
  const elThu = document.getElementById("hien-thi-thu");
  const elLoiChao = document.getElementById("loi-chao");
  const elThongBaoLoi = document.getElementById("thong-bao-loi");

  const dinhDangThu = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  });

  // Cập nhật lời chào theo giờ hiện tại của máy tính
  function capNhatLoiChao() {
    const gioHienTai = new Date().getHours();
    let loiChao = "";

    if (gioHienTai < 12) {
      loiChao = "Chào buổi sáng!";
    } else if (gioHienTai <= 17) {
      loiChao = "Chào buổi chiều!";
    } else {
      loiChao = "Chào buổi tối!";
    }

    elLoiChao.textContent = loiChao;
  }

  // Kiểm tra ngày/tháng/năm hợp lệ và cập nhật tờ lịch
  function inToLich(ngay, thang, nam) {
    if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
      elThongBaoLoi.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng, Năm hợp lệ.";
      return;
    }

    if (nam < 1 || nam > 9999 || thang < 1 || thang > 12 || ngay < 1 || ngay > 31) {
      elThongBaoLoi.textContent = "Giá trị Ngày, Tháng hoặc Năm nằm ngoài phạm vi hợp lệ.";
      return;
    }

    // Tháng trong JavaScript bắt đầu từ 0 (monthIndex = thang - 1)
    const ngayTao = new Date(nam, thang - 1, ngay);
    // Tránh trường hợp năm 0..99 bị JS tự cộng thành 1900..1999
    ngayTao.setFullYear(nam);

    // Xác minh ngày không bị tự động tràn sang tháng sau (ví dụ: 30/02)
    const hopLe =
      ngayTao.getFullYear() === nam &&
      ngayTao.getMonth() === thang - 1 &&
      ngayTao.getDate() === ngay;

    if (!hopLe) {
      elThongBaoLoi.textContent = `Ngày ${ngay}/${thang}/${nam} không tồn tại trong lịch.`;
      return;
    }

    elThongBaoLoi.textContent = "";
    elNam.textContent = nam;
    elThang.textContent = `Tháng ${thang}`;
    elNgay.textContent = ngay;
    elThu.textContent = dinhDangThu.format(ngayTao);
  }

  // Xử lý sự kiện submit biểu mẫu
  formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(inputNgay.value, 10);
    const thang = parseInt(inputThang.value, 10);
    const nam = parseInt(inputNam.value, 10);

    inToLich(ngay, thang, nam);
    capNhatLoiChao();
  });

  // Khởi tạo giao diện ngay khi tải trang
  capNhatLoiChao();
  inToLich(
    parseInt(inputNgay.value, 10),
    parseInt(inputThang.value, 10),
    parseInt(inputNam.value, 10)
  );
});