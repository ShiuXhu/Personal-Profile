document.addEventListener("DOMContentLoaded", function() {
    // Animasi typing effect untuk nama di hero section
    const nameElement = document.querySelector('.hero-content .name');
    if (nameElement) {
        // Hapus class untuk mereset animasi jika DOM sudah dirender
        nameElement.classList.remove('animate-typing');
        // Tambahkan kembali setelah delay singkat untuk memicu animasi
        setTimeout(() => {
            nameElement.classList.add('animate-typing');
            // Setelah animasi typing selesai, hilangkan blink-caret dari nama
            const typingDuration = 2000; // Sesuai dengan durasi animasi typing di CSS (2s)
            const numSteps = 10; // Sesuai dengan steps(10, end) di CSS
            // Hitung lebar penuh teks secara dinamis untuk typing effect
            const tempSpan = document.createElement('span');
            tempSpan.style.visibility = 'hidden';
            tempSpan.style.position = 'absolute';
            tempSpan.style.fontSize = getComputedStyle(nameElement).fontSize;
            tempSpan.style.fontWeight = getComputedStyle(nameElement).fontWeight;
            tempSpan.textContent = nameElement.textContent;
            document.body.appendChild(tempSpan);
            const finalWidth = tempSpan.offsetWidth;
            document.body.removeChild(tempSpan);

            nameElement.style.width = finalWidth + 'px'; // Atur lebar akhir agar typing berfungsi

            setTimeout(() => {
                nameElement.style.borderRightColor = 'transparent'; // Hapus efek blink caret
                // nameElement.style.animation = 'none'; // Hentikan semua animasi di nama (hanya typing dan blink)
                nameElement.style.width = 'auto'; // Biarkan lebar menyesuaikan konten setelah animasi typing
            }, typingDuration + 100); // Sedikit lebih lama dari durasi typing
        }, 100);
    }

    // Animasi fade-in saat scroll untuk semua elemen dengan class 'fade-in'
    const fadeInElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null, // Menggunakan viewport sebagai root
        rootMargin: '0px',
        threshold: 0.2 // Trigger saat 20% elemen terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Berhenti mengamati setelah terlihat
            }
        });
    }, observerOptions);

    fadeInElements.forEach(el => {
        observer.observe(el);
    });

    // Penanganan pengiriman formulir kontak
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah form untuk refresh halaman

            // Ambil data form (untuk demo, kita hanya akan menampilkan alert)
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Di sini Anda bisa menambahkan logika untuk mengirim data ke server
            // Misalnya menggunakan Fetch API atau XMLHttpRequest

            // Tampilkan pesan sukses
            alert(`Terima kasih, ${name}! Pesan Anda telah terkirim.`);

            // Reset formulir setelah pengiriman
            contactForm.reset();
        });
    }

    // Smooth scrolling untuk navigasi
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
