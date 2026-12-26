document.addEventListener("DOMContentLoaded", function () {
  const danhSachKyQuan = [
    {
      soThuTu: 1,
      ten: "Vịnh Hạ Long",
      moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
      hinhAnh: "images/1-vinh-ha-long.jpg"
    },
    {
      soThuTu: 2,
      ten: "Hang Sơn Đoòng",
      moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
      hinhAnh: "images/2-son-doong.jpg"
    },
    {
      soThuTu: 3,
      ten: "Thác Bản Giốc",
      moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
      hinhAnh: "images/3-thac-ban-gioc.jpg"
    },
    {
      soThuTu: 4,
      ten: "Fansipan",
      moTa: '"Mái nhà Đông Dương", cao 3.147 m, thuộc Lào Cai.',
      hinhAnh: "images/4-fansipan.jpg"
    },
    {
      soThuTu: 5,
      ten: "Đồng bằng sông Cửu Long",
      moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
      hinhAnh: "images/5-mekong.jpg"
    },
    {
      soThuTu: 6,
      ten: "Động Phong Nha",
      moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
      hinhAnh: "images/6-phong-nha.jpg"
    }
  ];

  const luoiKyQuan = document.getElementById("luoi-ky-quan");

  const htmlThe = danhSachKyQuan
    .map(function (kyQuan) {
      return `
        <article class="the">
          <img src="${kyQuan.hinhAnh}" alt="${kyQuan.ten}">
          <div class="noi-dung">
            <h2>${kyQuan.soThuTu}. ${kyQuan.ten}</h2>
            <p>${kyQuan.moTa}</p>
          </div>
        </article>
      `;
    })
    .join("");

  luoiKyQuan.innerHTML = htmlThe;
});