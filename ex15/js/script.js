document.addEventListener("DOMContentLoaded", function () {
  const elPhepTinh = document.getElementById("phep-tinh");
  const elKetQua = document.getElementById("ket-qua");
  const luoiPhim = document.getElementById("luoi-phim");

  let bieuThuc = "";
  let ketQuaGanNhat = "0";
  let vuaTinhXong = false;

  const TOAN_TU = ["+", "-", "×", "÷"];

  // Định dạng biểu thức hiển thị dễ nhìn (có khoảng trắng quanh toán tử)
  function dinhDangHienThi(chuoi) {
    return chuoi
      .replace(/([+×÷])/g, " $1 ")
      .replace(/(?<=[\d)%])-/g, " − ")
      .replace(/-/g, "−")
      .replace(/\s+/g, " ")
      .trim();
  }

  function capNhatManHinh() {
    elPhepTinh.textContent = dinhDangHienThi(bieuThuc);
    elKetQua.textContent = ketQuaGanNhat;
  }

  // Tách chuỗi biểu thức thành danh sách token an toàn
  function tachToken(chuoi) {
    const chuanHoa = chuoi
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/\s+/g, "");

    const tokens = [];
    let i = 0;

    while (i < chuanHoa.length) {
      const kyTu = chuanHoa[i];

      if (/\d|\./.test(kyTu)) {
        let so = "";
        let demCham = 0;

        while (i < chuanHoa.length && /\d|\./.test(chuanHoa[i])) {
          if (chuanHoa[i] === ".") {
            demCham++;
            if (demCham > 1) {
              throw new Error("Số thập phân không hợp lệ");
            }
          }
          so += chuanHoa[i];
          i++;
        }

        if (so === ".") {
          throw new Error("Dấu chấm đơn lẻ");
        }

        tokens.push({ loai: "SO", giaTri: parseFloat(so) });
      } else if ("+-*/%()".includes(kyTu)) {
        tokens.push({ loai: "KY_HIEU", giaTri: kyTu });
        i++;
      } else {
        throw new Error("Ký tự không hợp lệ");
      }
    }

    return tokens;
  }

  // Bộ phân tích đệ quy (Recursive Descent Parser) - tính an toàn không dùng eval()
  function tinhBieuThucAnToan(chuoi) {
    const tokens = tachToken(chuoi);
    if (tokens.length === 0) {
      return 0;
    }

    let viTri = 0;

    function xem(buoc = 0) {
      return tokens[viTri + buoc];
    }

    function doc() {
      return tokens[viTri++];
    }

    // Cộng / Trừ
    function phanTichCongTru() {
      let giaTri = phanTichNhanChia();

      while (xem() && xem().loai === "KY_HIEU" && (xem().giaTri === "+" || xem().giaTri === "-")) {
        const op = doc().giaTri;
        const phai = phanTichNhanChia();
        giaTri = op === "+" ? giaTri + phai : giaTri - phai;
      }

      return giaTri;
    }

    // Nhân / Chia / Chia lấy dư (%)
    function phanTichNhanChia() {
      let giaTri = phanTichDonNgoi();

      while (
        xem() &&
        xem().loai === "KY_HIEU" &&
        (xem().giaTri === "*" || xem().giaTri === "/" || xem().giaTri === "%")
      ) {
        const op = doc().giaTri;
        const phai = phanTichDonNgoi();

        if (op === "*") {
          giaTri *= phai;
        } else if (op === "/") {
          if (phai === 0) {
            throw new Error("Chia cho 0");
          }
          giaTri /= phai;
        } else {
          if (phai === 0) {
            throw new Error("Chia cho 0");
          }
          giaTri %= phai;
        }
      }

      return giaTri;
    }

    // Dấu đơn ngôi (+ / -)
    function phanTichDonNgoi() {
      if (xem() && xem().loai === "KY_HIEU" && (xem().giaTri === "+" || xem().giaTri === "-")) {
        const op = doc().giaTri;
        const giaTri = phanTichDonNgoi();
        return op === "-" ? -giaTri : giaTri;
      }
      return phanTichHauTo();
    }

    // Phần trăm hậu tố (ví dụ: 50% -> 0.5, 200 * 10% -> 20)
    function phanTichHauTo() {
      let giaTri = phanTichCoBan();

      while (xem() && xem().loai === "KY_HIEU" && xem().giaTri === "%") {
        const keTiep = xem(1);
        const laChiaLayDu =
          keTiep && (keTiep.loai === "SO" || (keTiep.loai === "KY_HIEU" && keTiep.giaTri === "("));

        if (laChiaLayDu) {
          break;
        }

        doc();
        giaTri /= 100;
      }

      return giaTri;
    }

    // Số hoặc biểu thức trong ngoặc
    function phanTichCoBan() {
      const token = xem();
      if (!token) {
        throw new Error("Thiếu toán hạng");
      }

      if (token.loai === "SO") {
        doc();
        return token.giaTri;
      }

      if (token.loai === "KY_HIEU" && token.giaTri === "(") {
        doc();
        const giaTri = phanTichCongTru();
        if (!xem() || xem().loai !== "KY_HIEU" || xem().giaTri !== ")") {
          throw new Error("Thiếu dấu đóng ngoặc");
        }
        doc();
        return giaTri;
      }

      throw new Error("Biểu thức không hợp lệ");
    }

    const ketQua = phanTichCongTru();

    if (viTri < tokens.length) {
      throw new Error("Thừa ký tự trong biểu thức");
    }

    if (!Number.isFinite(ketQua)) {
      throw new Error("Kết quả không xác định");
    }

    // Khử sai số dấu phẩy động (ví dụ 0.1 + 0.2 -> 0.3)
    return Number(ketQua.toPrecision(12));
  }

  // Xóa sạch màn hình (nút C)
  function xoaTatCa() {
    bieuThuc = "";
    ketQuaGanNhat = "0";
    vuaTinhXong = false;
    capNhatManHinh();
  }

  // Thêm ngoặc thông minh (nút "( )")
  function themNgoac() {
    if (vuaTinhXong) {
      bieuThuc = "";
      ketQuaGanNhat = "0";
      vuaTinhXong = false;
    }

    const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
    const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
    const kyTuCuoi = bieuThuc.slice(-1);

    if (bieuThuc === "" || TOAN_TU.includes(kyTuCuoi) || kyTuCuoi === "(") {
      bieuThuc += "(";
    } else if (soNgoacMo > soNgoacDong && /[\d)%]/.test(kyTuCuoi)) {
      bieuThuc += ")";
    } else {
      bieuThuc += "×(";
    }

    capNhatManHinh();
  }

  // Thêm chữ số, dấu chấm hoặc phép tính
  function themGiaTri(giaTri) {
    const laToanTu = TOAN_TU.includes(giaTri) || giaTri === "%";

    if (vuaTinhXong) {
      if (laToanTu && ketQuaGanNhat !== "Lỗi") {
        bieuThuc = ketQuaGanNhat;
      } else {
        bieuThuc = "";
        ketQuaGanNhat = "0";
      }
      vuaTinhXong = false;
    }

    const kyTuCuoi = bieuThuc.slice(-1);

    // Chặn nhập hai dấu chấm trong cùng một số
    if (giaTri === ".") {
      const phanSoCuoi = bieuThuc.split(/[+\-×÷()%]/).pop();
      if (phanSoCuoi.includes(".")) {
        return;
      }
      if (bieuThuc === "" || TOAN_TU.includes(kyTuCuoi) || kyTuCuoi === "(") {
        bieuThuc += "0.";
        capNhatManHinh();
        return;
      }
    }

    // Thay thế toán tử liền kề thay vì nối chồng (trừ dấu "-" sau "(")
    if (TOAN_TU.includes(giaTri)) {
      if (bieuThuc === "") {
        if (giaTri === "-") {
          bieuThuc = "-";
          capNhatManHinh();
        }
        return;
      }

      if (TOAN_TU.includes(kyTuCuoi)) {
        bieuThuc = bieuThuc.slice(0, -1) + giaTri;
        capNhatManHinh();
        return;
      }

      if (kyTuCuoi === "(" && giaTri !== "-") {
        return;
      }
    }

    // Nếu vừa đóng ngoặc mà bấm số thì tự chèn dấu nhân
    if (/\d/.test(giaTri) && kyTuCuoi === ")") {
      bieuThuc += "×" + giaTri;
      capNhatManHinh();
      return;
    }

    bieuThuc += giaTri;
    capNhatManHinh();
  }

  // Tính kết quả (nút =)
  function tinhKetQua() {
    if (!bieuThuc) {
      return;
    }

    try {
      const ketQua = tinhBieuThucAnToan(bieuThuc);
      ketQuaGanNhat = String(ketQua);
    } catch (loi) {
      ketQuaGanNhat = "Lỗi";
    }

    vuaTinhXong = true;
    capNhatManHinh();
  }

  // Lắng nghe sự kiện bấm nút trên giao diện
  luoiPhim.addEventListener("click", function (event) {
    const nut = event.target.closest("button");
    if (!nut) {
      return;
    }

    const hanhDong = nut.dataset.hanhDong;
    const giaTri = nut.dataset.giaTri;

    if (hanhDong === "xoa") {
      xoaTatCa();
    } else if (hanhDong === "ngoac") {
      themNgoac();
    } else if (hanhDong === "bang") {
      tinhKetQua();
    } else if (giaTri !== undefined) {
      themGiaTri(giaTri);
    }
  });

  // Hỗ trợ nhập trực tiếp từ bàn phím vật lý
  document.addEventListener("keydown", function (event) {
    const phim = event.key;

    if (/^[0-9.]$/.test(phim)) {
      themGiaTri(phim);
    } else if (phim === "+" || phim === "-" || phim === "%") {
      themGiaTri(phim);
    } else if (phim === "*") {
      themGiaTri("×");
    } else if (phim === "/") {
      event.preventDefault();
      themGiaTri("÷");
    } else if (phim === "(" || phim === ")") {
      themNgoac();
    } else if (phim === "Enter" || phim === "=") {
      event.preventDefault();
      tinhKetQua();
    } else if (phim === "Escape") {
      xoaTatCa();
    } else if (phim === "Backspace") {
      if (vuaTinhXong) {
        xoaTatCa();
      } else {
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh();
      }
    }
  });

  capNhatManHinh();
});