// js/chart-data.js - Sadece Dashboard için Gerekli Grafik ve Aktiviteler

document.addEventListener('DOMContentLoaded', function() {
    
    const primaryBlue = '#007aff'; 
    const successGreen = '#2ecc71';
    const lightGray = '#bdc3c7';
    
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                position: 'top', // Ana grafikte üstte daha iyi durur
                labels: { font: { family: '-apple-system, sans-serif' } } 
            },
            tooltip: { 
                backgroundColor: 'rgba(0, 0, 0, 0.85)', 
                cornerRadius: 8,
                titleFont: { size: 14, weight: 'bold' },
                bodyFont: { size: 12 }
            }
        }
    };

    // --- SADECE DASHBOARD GRAFİĞİ: Haftalık Sipariş Adedi ve Gelir ---
    const weeklyReportCtx = document.getElementById('weeklyReportChart')?.getContext('2d');
    if (weeklyReportCtx) {
        new Chart(weeklyReportCtx, {
            type: 'bar',
            data: {
                labels: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
                datasets: [
                {
                    label: 'Gelir ($)',
                    data: [1500, 2100, 1800, 2500, 3200, 4500, 5000],
                    type: 'line',
                    borderColor: successGreen,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    yAxisID: 'yGelir',
                    tension: 0.4
                },
                {
                    label: 'Sipariş Sayısı',
                    data: [15, 22, 18, 28, 35, 48, 55],
                    backgroundColor: primaryBlue,
                    borderRadius: 4,
                    yAxisID: 'ySiparis'
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    x: { grid: { display: false } },
                    ySiparis: { type: 'linear', position: 'left', title: { display: true, text: 'Sipariş Adedi' }, grid: { drawBorder: false } },
                    yGelir: { type: 'linear', position: 'right', title: { display: true, text: 'Gelir ($)' }, grid: { display: false } }
                }
            }
        });
    }
    
    // --- SON AKTİVİTELER PANELİ ---
    function renderRecentActivities() {
        const activityList = document.getElementById('activity-list');
        if (!activityList) return;

        const activities = [
            { icon: 'fa-shopping-cart', color: 'text-success', text: 'Yeni sipariş alındı (#1089).', time: '15 dakika önce' },
            { icon: 'fa-user-plus', color: 'text-primary', text: 'Ahmet Yılmaz yeni müşteri olarak kaydoldu.', time: '1 saat önce' },
            { icon: 'fa-box', color: 'text-info', text: 'Akıllı Saat Pro X stoğu güncellendi.', time: '3 saat önce' },
            { icon: 'fa-times-circle', color: 'text-danger', text: 'Sipariş iptal edildi (#1082).', time: 'Dün' },
            { icon: 'fa-truck', color: 'text-warning', text: 'Sipariş kargoya verildi (#1085).', time: 'Dün' }
        ];

        let html = '';
        activities.forEach(activity => {
            html += `
                <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-start">
                    <div class="d-flex align-items-center">
                        <i class="fas ${activity.icon} ${activity.color} me-3"></i>
                        <div class="ms-2 me-auto">
                            <div class="fw-bold small">${activity.text}</div>
                            <small class="text-muted">${activity.time}</small>
                        </div>
                    </div>
                </a>
            `;
        });
        activityList.innerHTML = html;
    }
    
    renderRecentActivities();
});