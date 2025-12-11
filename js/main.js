// js/main.js - Geliştirilmiş Form Yönetimi ve Toast Bildirimleri

// --- Yardımcı Fonksiyon: Toast Bildirimi Gösterme ---
function showToast(message, type = 'info', title = 'Bilgi') {
    const toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) return;

    const toastId = 'toast-' + Math.random().toString(36).substr(2, 9);
    const toastHeaderClass = {
        success: 'bg-success text-white',
        danger: 'bg-danger text-white',
        info: 'bg-info text-white',
        warning: 'bg-warning text-dark'
    }[type];

    const toastHtml = `
        <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-header ${toastHeaderClass}">
                <strong class="me-auto">${title}</strong>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;

    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    // Toast DOM'dan kaldırılıyor
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}


document.addEventListener('DOMContentLoaded', function() {
    
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    function isRecaptchaVerified() {
        const response = grecaptcha.getResponse();
        if (response.length === 0) {
            showToast("Lütfen robot olmadığınızı doğrulayın.", 'warning', 'Doğrulama Gerekli');
            return false;
        }
        return true;
    }

    // Giriş Formu İşlevi (index.html)
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            loginForm.classList.add('was-validated');

            if (!loginForm.checkValidity() || !isRecaptchaVerified()) {
                return;
            }

            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();
            
            if (email === "demo@eticaret.com" && password === "123456") {
                showToast("Giriş başarılı! Yönlendiriliyorsunuz...", 'success', 'Başarılı');
                setTimeout(() => {
                    window.location.href = "dashboard.html";
                }, 1500);
            } else {
                showToast("Hatalı e-posta veya şifre.", 'danger', 'Giriş Hatası');
                grecaptcha.reset();
            }
        });
    }
    
    // Kayıt Formu İşlevi (register.html)
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();

            registerForm.classList.add('was-validated');

            const regPassword = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (regPassword !== confirmPassword) {
                showToast("Girdiğiniz şifreler uyuşmuyor.", 'warning', 'Şifre Uyuşmazlığı');
                document.getElementById('confirmPassword').value = ''; // Tekrar alanını temizle
                return;
            }

            if (!registerForm.checkValidity() || !isRecaptchaVerified()) {
                return;
            }

            showToast('Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz.', 'success', 'Hesap Oluşturuldu');
            setTimeout(() => {
                 window.location.href = "index.html";
            }, 2000);
        });
    }
});

// Şifre Sıfırlama Modal İşlevi
function handlePasswordReset() {
    const resetEmail = document.getElementById('resetEmail').value.trim();
    if (resetEmail === "") {
        alert("Lütfen e-posta adresinizi girin."); // Modal içi için alert kalabilir veya özel modal hata mesajı gösterilebilir.
        return;
    }
    
    const modalElement = document.getElementById('forgotPasswordModal');
    if (modalElement) {
        const modal = bootstrap.Modal.getInstance(modalElement);
        if (modal) {
            modal.hide();
        }
    }
    showToast(`Sıfırlama bağlantısı ${resetEmail} adresine gönderildi (Simülasyon).`, 'info', 'Şifre Sıfırlama');
    document.getElementById('resetEmail').value = '';
}