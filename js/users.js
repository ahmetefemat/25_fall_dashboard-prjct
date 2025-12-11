// js/users.js - Müşteri Yönetimi (CRUD, Arama)

document.addEventListener('DOMContentLoaded', function() {
    const usersTableBody = document.getElementById('usersTableBody');
    const userSearchInput = document.getElementById('userSearchInput');
    const userModal = new bootstrap.Modal(document.getElementById('userModal'));
    const userModalTitle = document.getElementById('userModalTitle');
    const userForm = document.getElementById('userForm');
    
    const avatarColors = ['#007aff', '#2ecc71', '#f39c12', '#e74c3c', '#3498db', '#9b59b6'];

    function getDemoUsers() {
        return [
            { id: 1, name: "Ayşe Kaya", email: "ayse.kaya@example.com", joined: "2025-10-10", orders: 5 },
            { id: 2, name: "Mehmet Vural", email: "mehmet.vural@example.com", joined: "2025-10-09", orders: 2 },
            { id: 3, name: "Zeynep Çelik", email: "zeynep.celik@example.com", joined: "2025-10-09", orders: 8 },
            { id: 4, name: "Ahmet Yılmaz", email: "ahmet.yilmaz@example.com", joined: "2025-10-08", orders: 1 },
            { id: 5, name: "Fatma Öztürk", email: "fatma.ozturk@example.com", joined: "2025-10-07", orders: 3 },
            { id: 6, name: "Mustafa Demir", email: "mustafa.demir@example.com", joined: "2025-10-06", orders: 12 },
        ];
    }

    let users = getDemoUsers();

    function renderUsers(usersToRender) {
        usersTableBody.innerHTML = '';
        if (usersToRender.length === 0) {
            usersTableBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Arama kriterlerine uygun müşteri bulunamadı.</td></tr>';
            return;
        }

        usersToRender.forEach(user => {
            const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
            const avatarColor = avatarColors[user.id % avatarColors.length];
            const row = usersTableBody.insertRow();
            row.innerHTML = `
                <td>
                    <div class="d-flex align-items-center">
                        <div class="user-avatar me-3" style="background-color: ${avatarColor};">${initials}</div>
                        <span class="fw-bold">${user.name}</span>
                    </div>
                </td>
                <td>${user.email}</td>
                <td>${user.joined}</td>
                <td><span class="badge bg-secondary">${user.orders}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-user-btn" data-id="${user.id}"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger delete-user-btn" data-id="${user.id}"><i class="fas fa-trash-alt"></i></button>
                </td>
            `;
        });
    }

    function applyFilterAndRender() {
        const searchTerm = userSearchInput.value.toLowerCase();
        if (!searchTerm) {
            renderUsers(users);
            return;
        }
        const filteredUsers = users.filter(u => 
            u.name.toLowerCase().includes(searchTerm) || 
            u.email.toLowerCase().includes(searchTerm)
        );
        renderUsers(filteredUsers);
    }
    
    function openUserModal(user = null) {
        userForm.reset();
        if (user) {
            userModalTitle.textContent = "Müşteri Düzenle";
            document.getElementById('userId').value = user.id;
            document.getElementById('userName').value = user.name;
            document.getElementById('userEmail').value = user.email;
        } else {
            userModalTitle.textContent = "Yeni Müşteri Ekle";
            document.getElementById('userId').value = '';
        }
        userModal.show();
    }

    userForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('userId').value;
        const name = document.getElementById('userName').value;
        const email = document.getElementById('userEmail').value;
        
        if (id) { // Güncelleme
            const index = users.findIndex(u => u.id == id);
            if (index !== -1) {
                users[index].name = name;
                users[index].email = email;
            }
        } else { // Ekleme
            const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
            users.push({
                id: newId,
                name: name,
                email: email,
                joined: new Date().toISOString().slice(0, 10), // Bugünün tarihi
                orders: 0
            });
        }
        applyFilterAndRender();
        userModal.hide();
    });

    usersTableBody.addEventListener('click', function(e) {
        const editBtn = e.target.closest('.edit-user-btn');
        const deleteBtn = e.target.closest('.delete-user-btn');

        if (editBtn) {
            const userId = parseInt(editBtn.dataset.id);
            const user = users.find(u => u.id === userId);
            openUserModal(user);
        }

        if (deleteBtn) {
            const userId = parseInt(deleteBtn.dataset.id);
            if (confirm(`Müşteri #${userId} silinecek. Emin misiniz?`)) {
                users = users.filter(u => u.id !== userId);
                applyFilterAndRender();
            }
        }
    });

    document.getElementById('addUserBtn').addEventListener('click', () => openUserModal());
    userSearchInput.addEventListener('input', applyFilterAndRender);
    
    applyFilterAndRender();
});