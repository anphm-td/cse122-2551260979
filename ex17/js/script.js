document.addEventListener("DOMContentLoaded", function () {
  const formDangKy = document.getElementById("form-dang-ky");
  const inputHoTen = document.getElementById("ho-ten");
  const inputEmail = document.getElementById("email");
  const inputMatKhau = document.getElementById("mat-khau");
  const inputXacNhan = document.getElementById("xac-nhan-mat-khau");

  const tbHoTen = document.getElementById("tb-ho-ten");
  const tbEmail = document.getElementById("tb-email");
  const tbMatKhau = document.getElementById("tb-mat-khau");
  const tbXacNhan = document.getElementById("tb-xac-nhan");
  const ketQuaGui = document.getElementById("ket-qua-gui");

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
    inputEl.classList.remove("ok", "loi");
    tbEl.classList.remove("ok", "loi");

    if (hopLe) {
      inputEl.classList.add("ok");
      tbEl.classList.add("ok");
      tbEl.textContent = "✓ Hợp lệ";
    } else {
      inputEl.classList.add("loi");
      tbEl.classList.add("loi");
      tbEl.textContent = `✗ ${thongBao}`;
    }

    return hopLe;
  }

  function kiemTraHoTen() {
    const giaTri = inputHoTen.value.trim();

    if (giaTri === "") {
      return datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên không được để trống");
    }
    if (giaTri.length < 2) {
      return datTrangThai(inputHoTen, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
    }

    return datTrangThai(inputHoTen, tbHoTen, true);
  }

  function kiemTraEmail() {
    const giaTri = inputEmail.value.trim();

    if (giaTri === "") {
      return datTrangThai(inputEmail, tbEmail, false, "Email không được để trống");
    }
    if (!giaTri.includes("@")) {
      return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
    }

    const phanSau = giaTri.split("@")[1] || "";
    if (phanSau === "" || !phanSau.includes(".")) {
      return datTrangThai(inputEmail, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    }
    if (!regexEmail.test(giaTri)) {
      return datTrangThai(inputEmail, tbEmail, false, "Email không đúng định dạng chuẩn");
    }

    return datTrangThai(inputEmail, tbEmail, true);
  }

  function kiemTraMatKhau() {
    const giaTri = inputMatKhau.value;

    if (giaTri.length < 6) {
      return datTrangThai(inputMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }

    return datTrangThai(inputMatKhau, tbMatKhau, true);
  }

  function kiemTraXacNhan() {
    const giaTri = inputXacNhan.value;

    if (giaTri === "") {
      return datTrangThai(inputXacNhan, tbXacNhan, false, "Vui lòng nhập lại mật khẩu");
    }
    if (giaTri !== inputMatKhau.value) {
      return datTrangThai(inputXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    }

    return datTrangThai(inputXacNhan, tbXacNhan, true);
  }

  function xoaThongBaoGui() {
    ketQuaGui.className = "ket-qua-gui";
    ketQuaGui.textContent = "";
  }

  // Kiểm tra trực tiếp khi người dùng gõ sửa (input event)
  inputHoTen.addEventListener("input", function () {
    xoaThongBaoGui();
    kiemTraHoTen();
  });

  inputEmail.addEventListener("input", function () {
    xoaThongBaoGui();
    kiemTraEmail();
  });

  inputMatKhau.addEventListener("input", function () {
    xoaThongBaoGui();
    kiemTraMatKhau();
    if (inputXacNhan.value !== "" || inputXacNhan.classList.contains("loi") || inputXacNhan.classList.contains("ok")) {
      kiemTraXacNhan();
    }
  });

  inputXacNhan.addEventListener("input", function () {
    xoaThongBaoGui();
    kiemTraXacNhan();
  });

  // Kiểm tra toàn bộ khi bấm nút Đăng ký
  formDangKy.addEventListener("submit", function (event) {
    event.preventDefault();

    const hopLeHoTen = kiemTraHoTen();
    const hopLeEmail = kiemTraEmail();
    const hopLeMatKhau = kiemTraMatKhau();
    const hopLeXacNhan = kiemTraXacNhan();

    if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
      ketQuaGui.className = "ket-qua-gui thanh-cong";
      ketQuaGui.textContent = `✓ Đăng ký thành công cho tài khoản ${inputEmail.value.trim()}!`;
    } else {
      xoaThongBaoGui();
    }
  });
});
