document.addEventListener('DOMContentLoaded', function() {
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            [nameInput, emailInput, messageInput].forEach(input => {
                if (input) input.classList.remove('is-invalid');
            });
            
            const alertDiv = document.getElementById('liveAlert');
            if (alertDiv) alertDiv.classList.add('d-none');
            let isValid = true;
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();
            if (name.length < 3) {
                nameInput.classList.add('is-invalid');
                isValid = false;
            }
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                emailInput.classList.add('is-invalid');
                isValid = false;
            }
            if (message === "") {
                messageInput.classList.add('is-invalid');
                isValid = false;
            }
            
            const alertMessageSpan = document.getElementById('alertMessage');
            if (isValid) {
                alertMessageSpan.innerText = 'Pesan berhasil dikirim! Terima kasih sudah menghubungi saya.';
                alertDiv.classList.remove('alert-danger', 'd-none');
                alertDiv.classList.add('alert-success');
                alertDiv.classList.remove('d-none');
                contactForm.reset();
                alertDiv.scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => alertDiv.classList.add('d-none'), 5000);
            } else {
                alertMessageSpan.innerText = 'Gagal mengirim. Periksa kembali form yang Anda isi.';
                alertDiv.classList.remove('alert-success', 'd-none');
                alertDiv.classList.add('alert-danger');
                alertDiv.classList.remove('d-none');
                alertDiv.scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => alertDiv.classList.add('d-none'), 4000);
            }
        });
    }
    const galleryImages = document.querySelectorAll('.gallery-img');
    if (galleryImages.length > 0) {
        const modalImg = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        galleryImages.forEach(img => {
            img.addEventListener('click', function() {
                const largeImg = this.getAttribute('data-img');
                const title = this.getAttribute('data-title');
                if (modalImg && modalTitle) {
                    modalImg.src = largeImg;
                    modalTitle.innerText = title;
                }
            });
        });
    }
});