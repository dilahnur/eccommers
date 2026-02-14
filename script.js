// Menunggu seluruh halaman selesai dimuat
window.addEventListener('load', function() {
    const loader = document.getElementById('loader-wrapper');
    
    // Memberikan jeda 1 detik agar efek loading terasa elegan
    setTimeout(() => {
        // Menambahkan efek transisi menghilang
        loader.style.opacity = '0';
        
        // Menghilangkan elemen dari tampilan setelah transisi selesai
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1000);
});

// Fungsi untuk mengirim pesan WhatsApp (digunakan di contact.html)
function kirimWA() {
    const nama = document.getElementById('nama').value;
    const produk = document.getElementById('produk').value;
    const alamat = document.getElementById('alamat').value;
    const nomorWA = "6285220214053"; // GANTI dengan nomor WhatsApp Anda

    if (nama === "" || alamat === "") {
        alert("Terjadi kesalahan, mohon isi nama dan alamat pengiriman terlebih dahulu!");
        return;
    }

    const pesan = `Halo Mandhi Karimah, saya ingin memesan:%0A%0A` +
                  `*Nama:* ${nama}%0A` +
                  `*Pesanan:* ${produk}%0A` +
                  `*Alamat:* ${alamat}%0A%0A` +
                  `Mohon segera diproses ya!`;

    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, '_blank');
}