const frmClb = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

frmClb.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!frmClb.checkValidity()) {
    frmClb.reportValidity();
    ketQua.classList.add('d-none');
    return;
  }

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kyNang = frmClb.querySelector('input[name="kn"]:checked')?.value || '';

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove('d-none');
});

frmClb.addEventListener('reset', () => {
  ketQua.classList.add('d-none');
  ketQua.textContent = '';
});
