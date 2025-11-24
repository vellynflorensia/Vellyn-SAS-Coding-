document.addEventListener('DOMContentLoaded', function() {
    // Fungsionalitas Sederhana: Penanganan Formulir Kontak
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah submit form bawaan

            // Simulasi pengiriman data
            const nama = document.getElementById('nama').value;
            const email = document.getElementById('email').value;
            const pesan = document.getElementById('pesan').value;

            // Log data ke konsol
            console.log('Formulir Kontak Dikirim:');
            console.log(`Nama: ${nama}`);
            console.log(`Email: ${email}`);
            console.log(`Pesan: ${pesan}`);

            // Tampilkan pesan sukses ke pengguna
            formMessage.innerHTML = `Terima kasih, **${nama}**! Pesan Anda telah kami terima. Kami akan segera menghubungi Anda.`;
            formMessage.style.color = 'var(--secondary-color)';
            
            // Reset form setelah 3 detik
            setTimeout(() => {
                contactForm.reset();
                formMessage.innerHTML = '';
            }, 3000);
        });
    }

    // Fungsionalitas Sederhana: Menambahkan ke Keranjang (Hanya Log ke Konsol)
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('data-name');
            const productPrice = this.getAttribute('data-price');
            
            alert(`Produk "${productName}" (Rp ${productPrice/1000}.000) ditambahkan ke keranjang (simulasi).`);
            console.log(`[KERANJANG] Ditambahkan: ${productName} - Rp ${productPrice}`);
        });
    });
});