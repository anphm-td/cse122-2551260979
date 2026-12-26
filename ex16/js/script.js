document.addEventListener("DOMContentLoaded", function () {
  const formThem = document.getElementById("form-them");
  const inputViec = document.getElementById("nhap-viec");
  const ulDanhSach = document.getElementById("danh-sach");
  const elChanTrang = document.getElementById("chan-trang");

  // Mảng trạng thái công việc khởi tạo theo giao diện mục tiêu
  let danhSachViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
  ];
  let maTiepTheo = 4;

  // Cập nhật dòng thống kê số việc chưa hoàn thành
  function capNhatThongKe() {
    const soViecChuaXong = danhSachViec.filter(function (viec) {
      return !viec.done;
    }).length;
    elChanTrang.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
  }

  // Bật / tắt trạng thái hoàn thành của công việc
  function doiTrangThai(id) {
    danhSachViec = danhSachViec.map(function (viec) {
      if (viec.id === id) {
        return { ...viec, done: !viec.done };
      }
      return viec;
    });
    hienThiDanhSach();
  }

  // Xóa công việc khỏi danh sách
  function xoaViec(id) {
    danhSachViec = danhSachViec.filter(function (viec) {
      return viec.id !== id;
    });
    hienThiDanhSach();
  }

  // Kết xuất lại toàn bộ danh sách công việc ra DOM
  function hienThiDanhSach() {
    ulDanhSach.innerHTML = "";

    danhSachViec.forEach(function (viec) {
      const li = document.createElement("li");
      if (viec.done) {
        li.classList.add("done");
      }

      const oKiem = document.createElement("span");
      oKiem.className = "o-kiem";
      oKiem.setAttribute("aria-hidden", "true");

      const tenViec = document.createElement("span");
      tenViec.className = "ten-viec";
      tenViec.textContent = viec.ten;

      const nutXoa = document.createElement("button");
      nutXoa.type = "button";
      nutXoa.className = "nut-xoa";
      nutXoa.textContent = "Xoá";

      // Bấm vào dòng hoặc ô kiểm để đổi trạng thái hoàn thành
      li.addEventListener("click", function () {
        doiTrangThai(viec.id);
      });

      // Bấm nút Xoá để xóa mục (ngăn sự kiện nổi bọt lên thẻ li)
      nutXoa.addEventListener("click", function (event) {
        event.stopPropagation();
        xoaViec(viec.id);
      });

      li.appendChild(oKiem);
      li.appendChild(tenViec);
      li.appendChild(nutXoa);
      ulDanhSach.appendChild(li);
    });

    capNhatThongKe();
  }

  // Thêm công việc mới khi bấm nút Thêm hoặc nhấn phím Enter
  formThem.addEventListener("submit", function (event) {
    event.preventDefault();

    const noiDung = inputViec.value.trim();
    if (!noiDung) {
      inputViec.focus();
      return;
    }

    danhSachViec.push({
      id: maTiepTheo++,
      ten: noiDung,
      done: false
    });

    inputViec.value = "";
    inputViec.focus();
    hienThiDanhSach();
  });

  // Hiển thị danh sách ban đầu
  hienThiDanhSach();
});
