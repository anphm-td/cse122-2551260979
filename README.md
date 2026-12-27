# CSE122 — Thực hành Thiết kế Web (`cse122-2551260979`)

## Description

Repository lưu trữ các bài thực hành môn **CSE122 — Thiết kế Web** (Khoa Công nghệ Thông tin, Trường Đại học Thủy lợi — CSE.TLU). Các bài tập được xây dựng bằng **HTML5**, **CSS3** và **Bootstrap 6**, tuân thủ cấu trúc thư mục và quy chuẩn nộp bài của môn học.

### Danh sách bài tập

| Thư mục | Nội dung | Công nghệ chính |
| --- | --- | --- |
| `ex01/` | Bốn mùa | HTML5, CSS3 |
| `ex02/` | Hành trình Trung Hoa | HTML5, CSS3 |
| `ex03/` | Trang giới thiệu Di sản Vịnh Hạ Long | HTML5, CSS3 |
| `ex04/` | Đà Nẵng – Thành phố đáng sống | HTML5, CSS3 |
| `ex05/` | Công ty Hoa tươi Nhân Ái | HTML5, CSS3 |
| `ex06/` | 8 món ngon Hà Nội | HTML5, CSS3 |
| `ex07/` | Trang khuyến mãi dầu gội Double Rich | HTML5, CSS3 |
| `ex08/` | Ai? Cái gì? Ở đâu? ... | HTML5, CSS3 |
| `ex09/` | Hồ sơ cá nhân | HTML5, CSS3 |
| `ex10/` | Liên hệ với chúng tôi | HTML5, CSS3 |
| `ex11/` | Thư viện ảnh danh thắng Việt Nam | HTML5, CSS3 |
| `ex12/` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | HTML5, CSS3 |
| `ex13/` | Đồng hồ số điện tử thời gian thực | HTML5, CSS3 |
| `ex14/` | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | HTML5, CSS3 |
| `ex15/` |  Ứng dụng Máy tính bỏ túi đơn giản | HTML5, CSS3 |
| `ex18/` | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột | HTML5, CSS3 |
| `ex19/` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | HTML5, CSS3 |
| `ex20/` | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter | HTML5, CSS3, SVG, JavaScript |
| `ex21/` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | HTML5, CSS3 |
| `ex22/` | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | HTML5, CSS3, JavaScript |
| `ex23/` | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | HTML5, CSS3 |
| `ex24/` | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | HTML5, CSS3 |
| `ex25/` | CSE.TLU Travel — Trang du lịch với Navbar & Grid | HTML5, CSS3, Bootstrap 6 |
| `ex27/` | Danh lam thắng cảnh — Card, Dialog & Accordion | HTML5, CSS3, Bootstrap 6 |
| `ex28/` | Khám phá điểm đến — Carousel & Tabs | HTML5, CSS3, Bootstrap 6 |
| `ex29/` | Bảng dữ liệu sinh viên & Phân trang | HTML5, CSS3, Bootstrap 6 |
| `ex30/` | Bảng điều khiển quản trị Admin Dashboard | HTML5, CSS3, Bootstrap 6 |

### Cấu trúc thư mục

```text
cse122-2551260979/
├── ex01/ ... ex15/
├── ex25/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 3-thac-ban-gioc.jpg
│       └── 4-fansipan.jpg
├── ex27/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 2-son-doong.jpg
│       ├── 5-mekong.jpg
│       └── 6-phong-nha.jpg
├── ex28/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       └── 3-thac-ban-gioc.jpg
├── ex29/
│   ├── index.html
│   └── css/
│       └── style.css
├── ex30/
│   ├── index.html
│   └── css/
│       └── style.css
├── .gitignore
└── README.md
```

## Installation

1. Clone repository về máy:

```bash
git clone https://github.com/anphm-td/cse122-2551260979.git
cd cse122-2551260979
```

2. Không cần cài đặt thêm thư viện cục bộ (`npm install`), vì các bài tập chạy trực tiếp bằng HTML/CSS thuần và nạp Bootstrap 6 qua CDN (cần kết nối Internet để tải CDN ở các bài dùng Bootstrap).

## Usage

Bạn có thể xem từng bài tập theo một trong các cách sau:

- **Mở trực tiếp trên trình duyệt:** Mở tệp `exNN/index.html` (ví dụ `ex25/index.html`) bằng Chrome, Edge hoặc Firefox.
- **Dùng VS Code Live Server (khuyên dùng):** Mở thư mục dự án bằng VS Code, chuột phải vào `ex25/index.html` và chọn **Open with Live Server**.
- **Chạy máy chủ tĩnh cục bộ bằng Python:**

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/ex25/` trên trình duyệt.

## Author / Contact

- **Sinh viên:** Pham Hoang An
- **Mã sinh viên:** `2551260979`
- **Email:** phamhoangan0209@gmail.com
- **GitHub:** [anphm-td](https://github.com/anphm-td)
- **Repository:** [cse122-2551260979](https://github.com/anphm-td/cse122-2551260979)
