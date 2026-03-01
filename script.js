const loginBtn = document.getElementById('loginBtn');
const artikel = document.getElementById('artikel');

loginBtn.addEventListener('click', () => {
    artikel.style.display = 'block';  // Hanya tampilkan artikel
    loginBtn.style.display = 'none';  // Sembunyikan tombol login
});
