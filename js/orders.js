// js/orders.js - Sipariş Yönetimi (Filtreleme, Detay Görüntüleme)

document.addEventListener('DOMContentLoaded', function() {
    const ordersTableBody = document.getElementById('ordersTableBody');
    const orderSearchInput = document.getElementById('orderSearchInput');
    const statusFilter = document.getElementById('statusFilter');
    const orderDetailModal = new bootstrap.Modal(document.getElementById('orderDetailModal'));
    const orderModalTitle = document.getElementById('orderModalTitle');
    const orderModalBody = document.getElementById('orderModalBody');

    const statusClasses = {
        "Tamamlandı": "badge-completed",
        "Kargolandı": "badge-shipped",
        "Beklemede": "badge-pending",
        "İptal Edildi": "badge-cancelled"
    };

    function getDemoOrders() {
        return [
            { id: 1089, customer: "Ayşe Kaya", date: "2025-10-10", amount: 149.99, status: "Tamamlandı", products: [{name: "4K Webcam", qty: 1, price: 149.99}] },
            { id: 1088, customer: "Mehmet Vural", date: "2025-10-09", amount: 89.99, status: "Kargolandı", products: [{name: "Erkek Slim Fit Kot", qty: 1, price: 89.99}] },
            { id: 1087, customer: "Zeynep Çelik", date: "2025-10-09", amount: 241.00, status: "Beklemede", products: [{name: "Kadın Spor Ayakkabısı", qty: 2, price: 120.50}] },
            { id: 1086, customer: "Ahmet Yılmaz", date: "2025-10-08", amount: 75.00, status: "Tamamlandı", products: [{name: "Bluetooth Kulaklık", qty: 1, price: 75.00}] },
            { id: 1085, customer: "Fatma Öztürk", date: "2025-10-07", amount: 19.90, status: "Kargolandı", products: [{name: "Retro Güneş Gözlüğü", qty: 1, price: 19.90}] },
            { id: 1084, customer: "Mustafa Demir", date: "2025-10-06", amount: 55.50, status: "Tamamlandı", products: [{name: "Deri Seyahat Cüzdanı", qty: 1, price: 55.50}] },
            { id: 1083, customer: "Elif Arslan", date: "2025-10-05", amount: 199.00, status: "Tamamlandı", products: [{name: "Akıllı Saat Pro X", qty: 1, price: 199.00}] },
            { id: 1082, customer: "Caner Doğan", date: "2025-10-04", amount: 29.99, status: "İptal Edildi", products: [{name: "Premium Pamuklu T-Shirt", qty: 1, price: 29.99}] },
        ];
    }

    let orders = getDemoOrders();

    function renderOrders(ordersToRender) {
        ordersTableBody.innerHTML = '';
        if (ordersToRender.length === 0) {
            ordersTableBody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Arama kriterlerine uygun sipariş bulunamadı.</td></tr>';
            return;
        }

        ordersToRender.forEach(order => {
            const row = ordersTableBody.insertRow();
            row.innerHTML = `
                <td>#${order.id}</td>
                <td>${order.customer}</td>
                <td>${order.date}</td>
                <td>$${order.amount.toFixed(2)}</td>
                <td><span class="badge rounded-pill badge-status ${statusClasses[order.status]}">${order.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary view-details-btn" data-id="${order.id}">
                        <i class="fas fa-eye me-1"></i> Detay
                    </button>
                </td>
            `;
        });
    }

    function applyFiltersAndRender() {
        let filteredOrders = [...orders];
        const searchTerm = orderSearchInput.value.toLowerCase();
        const status = statusFilter.value;

        if (searchTerm) {
            filteredOrders = filteredOrders.filter(o => o.customer.toLowerCase().includes(searchTerm));
        }
        if (status) {
            filteredOrders = filteredOrders.filter(o => o.status === status);
        }
        
        renderOrders(filteredOrders);
    }
    
    function showOrderDetails(id) {
        const order = orders.find(o => o.id === id);
        if (!order) return;

        orderModalTitle.textContent = `Sipariş Detayı: #${order.id}`;
        
        let productsHtml = order.products.map(p => `
            <tr>
                <td>${p.name}</td>
                <td>${p.qty}</td>
                <td>$${p.price.toFixed(2)}</td>
                <td>$${(p.qty * p.price).toFixed(2)}</td>
            </tr>
        `).join('');

        orderModalBody.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <h6>Müşteri Bilgileri</h6>
                    <p><strong>Ad Soyad:</strong> ${order.customer}</p>
                    <p><strong>Sipariş Tarihi:</strong> ${order.date}</p>
                </div>
                <div class="col-md-6">
                    <h6>Sipariş Durumu</h6>
                    <select class="form-select" id="modalOrderStatus" data-order-id="${order.id}">
                        <option value="Beklemede" ${order.status === 'Beklemede' ? 'selected' : ''}>Beklemede</option>
                        <option value="Kargolandı" ${order.status === 'Kargolandı' ? 'selected' : ''}>Kargolandı</option>
                        <option value="Tamamlandı" ${order.status === 'Tamamlandı' ? 'selected' : ''}>Tamamlandı</option>
                        <option value="İptal Edildi" ${order.status === 'İptal Edildi' ? 'selected' : ''}>İptal Edildi</option>
                    </select>
                </div>
            </div>
            <hr>
            <h6>Sipariş Edilen Ürünler</h6>
            <table class="table table-bordered">
                <thead><tr><th>Ürün</th><th>Adet</th><th>Birim Fiyat</th><th>Toplam</th></tr></thead>
                <tbody>${productsHtml}</tbody>
            </table>
            <div class="text-end fw-bold fs-5">Genel Toplam: $${order.amount.toFixed(2)}</div>
        `;
        
        orderDetailModal.show();
    }

    document.getElementById('saveOrderStatusBtn').addEventListener('click', function() {
        const statusSelect = document.getElementById('modalOrderStatus');
        const orderId = parseInt(statusSelect.dataset.orderId);
        const newStatus = statusSelect.value;
        
        const orderIndex = orders.findIndex(o => o.id === orderId);
        if (orderIndex !== -1) {
            orders[orderIndex].status = newStatus;
            applyFiltersAndRender();
        }
        orderDetailModal.hide();
    });

    ordersTableBody.addEventListener('click', function(e) {
        const target = e.target.closest('.view-details-btn');
        if (target) {
            const orderId = parseInt(target.dataset.id);
            showOrderDetails(orderId);
        }
    });

    orderSearchInput.addEventListener('input', applyFiltersAndRender);
    statusFilter.addEventListener('change', applyFiltersAndRender);

    applyFiltersAndRender();
});