// js/products.js - Gelişmiş Ürün Yönetimi (Arama, Filtreleme, Sıralama)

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
    
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    
    // --- DOM Elementleri ---
    const productsTableBody = document.getElementById('productsTableBody');
    const productForm = document.getElementById('productForm');
    const modalTitle = document.getElementById('modalTitle');
    const productModalElement = document.getElementById('productModal');
    const productModal = new bootstrap.Modal(productModalElement);
    const currentImagePreview = document.getElementById('currentImagePreview');
    const productImageInput = document.getElementById('productImage');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');

    // --- Sıralama Durumu ---
    let currentSort = {
        column: 'id',
        direction: 'asc'
    };
    
    // --- Veri Yönetimi ---
    function getDemoProducts() {
        return [
            { id: 101, name: "Premium Pamuklu T-Shirt", category: "Giyim", stock: 150, price: 29.99, image: '' },
            { id: 102, name: "Akıllı Saat Pro X", category: "Elektronik", stock: 45, price: 199.00, image: '' },
            { id: 103, name: "Deri Seyahat Cüzdanı", category: "Aksesuar", stock: 200, price: 55.50, image: '' },
            { id: 104, name: "Kablosuz Şarj Cihazı", category: "Elektronik", stock: 85, price: 49.99, image: '' },
            { id: 105, name: "Retro Güneş Gözlüğü", category: "Aksesuar", stock: 320, price: 19.90, image: '' },
            { id: 106, name: "Erkek Slim Fit Kot", category: "Giyim", stock: 90, price: 89.99, image: '' },
            { id: 107, name: "Bluetooth Kulaklık", category: "Elektronik", stock: 110, price: 75.00, image: '' },
            { id: 108, name: "Kadın Spor Ayakkabısı", category: "Giyim", stock: 65, price: 120.50, image: '' },
            { id: 109, name: "Minimalist Sırt Çantası", category: "Aksesuar", stock: 130, price: 95.00, image: '' },
            { id: 110, name: "4K Webcam", category: "Elektronik", stock: 30, price: 149.99, image: '' },
        ];
    }

    function loadProducts() {
        try {
            const storedProducts = localStorage.getItem('ecommerceProducts');
            if (storedProducts) {
                 const parsedData = JSON.parse(storedProducts);
                 if (Array.isArray(parsedData) && parsedData.length > 0) return parsedData;
            }
        } catch (e) { console.error("LocalStorage okuma hatası:", e); }
        
        const demoProducts = getDemoProducts();
        saveProducts(demoProducts);
        return demoProducts;
    }

    function saveProducts(products) {
        localStorage.setItem('ecommerceProducts', JSON.stringify(products));
    }

    let products = loadProducts();

    // --- RENDER Fonksiyonu ---
    function renderProducts(productsToRender) {
        productsTableBody.innerHTML = ''; 
        
        if (productsToRender.length === 0) {
             productsTableBody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">Arama kriterlerine uygun ürün bulunamadı.</td></tr>';
             return;
        }

        productsToRender.forEach(product => {
            const row = productsTableBody.insertRow();
            const imageHtml = product.image 
                ? `<img src="${product.image}" alt="${product.name}" class="img-thumbnail" style="width: 50px; height: 50px; object-fit: cover;">`
                : `<i class="fas fa-image text-muted fa-2x"></i>`;

            row.innerHTML = `
                <td>${product.id}</td>
                <td>${imageHtml}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td><span class="badge bg-secondary">${product.stock}</span></td>
                <td>$${product.price.toFixed(2)}</td>
                <td>
                    <button class="btn btn-sm btn-primary edit-btn" data-id="${product.id}"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-danger delete-btn" data-id="${product.id}"><i class="fas fa-trash-alt"></i></button>
                </td>
            `;
        });
    }
    
    // --- Filtreleme, Sıralama ve Yeniden Çizme ---
    function applyFiltersAndRender() {
        let filteredProducts = [...products];

        // Arama filtresi
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchTerm));
        }

        // Kategori filtresi
        const category = categoryFilter.value;
        if (category) {
            filteredProducts = filteredProducts.filter(p => p.category === category);
        }

        // Sıralama
        filteredProducts.sort((a, b) => {
            const valA = a[currentSort.column];
            const valB = b[currentSort.column];
            
            let comparison = 0;
            if (valA > valB) {
                comparison = 1;
            } else if (valA < valB) {
                comparison = -1;
            }
            return currentSort.direction === 'desc' ? comparison * -1 : comparison;
        });
        
        updateSortIcons();
        renderProducts(filteredProducts);
    }
    
    // Sıralama İkonlarını Güncelle
    function updateSortIcons() {
        document.querySelectorAll('th.sortable .sort-icon').forEach(icon => {
            icon.classList.remove('fa-sort-up', 'fa-sort-down');
            icon.parentElement.classList.remove('text-primary');
        });
        const activeHeader = document.querySelector(`th[data-sort="${currentSort.column}"]`);
        if (activeHeader) {
            const icon = activeHeader.querySelector('.sort-icon');
            icon.classList.add(currentSort.direction === 'asc' ? 'fas' : 'fas', currentSort.direction === 'asc' ? 'fa-sort-up' : 'fa-sort-down');
            activeHeader.classList.add('text-primary');
        }
    }


    // --- Olay Dinleyicileri (Events) ---
    
    // Arama ve Filtreleme
    searchInput.addEventListener('input', applyFiltersAndRender);
    categoryFilter.addEventListener('change', applyFiltersAndRender);

    // Tablo Başlığına Tıklama (Sıralama)
    document.querySelectorAll('th.sortable').forEach(header => {
        header.addEventListener('click', () => {
            const column = header.dataset.sort;
            if (currentSort.column === column) {
                currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
            } else {
                currentSort.column = column;
                currentSort.direction = 'asc';
            }
            applyFiltersAndRender();
        });
    });

    // CRUD İşlemleri için Event Delegation
    productsTableBody.addEventListener('click', function(e) {
        const target = e.target.closest('button');
        if (!target) return;

        const id = parseInt(target.dataset.id);
        
        // Silme Butonu
        if (target.classList.contains('delete-btn')) {
            if (confirm(`Ürün ID: ${id} silinecek. Emin misiniz?`)) {
                products = products.filter(p => p.id !== id);
                saveProducts(products);
                applyFiltersAndRender(); 
                showToast("Ürün başarıyla silindi.", 'success', 'İşlem Başarılı');
            }
        }
        
        // Düzenleme Butonu
        if (target.classList.contains('edit-btn')) {
            const product = products.find(p => p.id === id);
            if (product) {
                modalTitle.textContent = `Ürün Düzenle: ${product.name}`;
                document.getElementById('productId').value = product.id;
                document.getElementById('productName').value = product.name;
                document.getElementById('productCategory').value = product.category;
                document.getElementById('productStock').value = product.stock;
                document.getElementById('productPrice').value = product.price;
                
                currentImagePreview.src = product.image ? product.image : '';
                currentImagePreview.style.display = product.image ? 'block' : 'none';
                productImageInput.value = null; 

                productModal.show();
            }
        }
    });

    // Form Gönderimi (Ekle/Güncelle)
    productForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const id = document.getElementById('productId').value;
        const newProductData = {
            name: document.getElementById('productName').value,
            category: document.getElementById('productCategory').value,
            stock: parseInt(document.getElementById('productStock').value),
            price: parseFloat(document.getElementById('productPrice').value),
            image: id ? products.find(p => p.id == id)?.image || '' : ''
        };

        const imageFile = productImageInput.files[0];
        if (imageFile) {
            newProductData.image = await getBase64Image(imageFile).catch(err => {
                showToast('Resim yüklenirken hata oluştu.', 'danger', 'Hata');
                return newProductData.image;
            });
        }
        
        if (id) { // Güncelleme
            const index = products.findIndex(p => p.id == id);
            if (index !== -1) {
                products[index] = { id: parseInt(id), ...newProductData };
                showToast("Ürün başarıyla güncellendi!", 'success', 'Güncelleme Başarılı');
            }
        } else { // Ekleme
            const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 101;
            products.push({ id: newId, ...newProductData });
            showToast("Yeni ürün başarıyla eklendi!", 'success', 'Ekleme Başarılı');
        }

        saveProducts(products); 
        productModal.hide();
        applyFiltersAndRender();
    });
    
    // Diğer Olaylar
    document.getElementById('addProductButton').addEventListener('click', () => {
        productForm.reset();
        modalTitle.textContent = "Yeni Ürün Ekle";
        document.getElementById('productId').value = '';
        currentImagePreview.style.display = 'none';
    });

    productModalElement.addEventListener('hidden.bs.modal', () => productForm.reset());
    
    // Yardımcı Resim Fonksiyonu
    function getBase64Image(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }

    // İlk Yükleme
    applyFiltersAndRender(); 
});