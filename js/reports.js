// js/reports.js - Raporlar Sayfası için Tüm Grafikler

document.addEventListener('DOMContentLoaded', function() {
    
    // Renk Paleti ve Temel Ayarlar (chart-data.js'den kopyalandı)
    const primaryBlue = '#007aff'; 
    const successGreen = '#2ecc71';
    const warningOrange = '#f39c12'; 
    const errorRed = '#e74c3c';
    const lightGray = '#bdc3c7';
    const infoBlue = '#3498db';
    const purple = '#9b59b6';
    
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                position: 'bottom',
                labels: { font: { family: '-apple-system, sans-serif' } } 
            },
            tooltip: { 
                backgroundColor: 'rgba(0, 0, 0, 0.85)', 
                cornerRadius: 8,
                titleFont: { size: 14, weight: 'bold' },
                bodyFont: { size: 12 }
            }
        },
        scales: {
            y: { grid: { drawBorder: false }, ticks: { color: lightGray } },
            x: { grid: { display: false }, ticks: { color: lightGray } }
        }
    };

    // --- GRAFİK 1: Haftalık Sipariş Adedi ve Gelir ---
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
                plugins: { ...commonOptions.plugins, legend: { position: 'top' } },
                scales: {
                    x: { grid: { display: false } },
                    ySiparis: { type: 'linear', position: 'left', title: { display: true, text: 'Sipariş Adedi' }, grid: { drawBorder: false } },
                    yGelir: { type: 'linear', position: 'right', title: { display: true, text: 'Gelir ($)' }, grid: { display: false } }
                }
            }
        });
    }

    // --- GRAFİK 2: Kategori Bazlı Stok Durumu ---
    const categoryStockCtx = document.getElementById('categoryStockChart')?.getContext('2d');
    if (categoryStockCtx) {
        new Chart(categoryStockCtx, {
            type: 'bar',
            data: {
                labels: ['Elektronik', 'Giyim', 'Aksesuar', 'Ev & Yaşam', 'Kozmetik'],
                datasets: [{
                    label: 'Toplam Stok Adedi',
                    data: [270, 305, 650, 180, 400],
                    backgroundColor: ['rgba(0, 122, 255, 0.8)', 'rgba(46, 204, 113, 0.8)', 'rgba(243, 156, 18, 0.8)', 'rgba(52, 152, 219, 0.8)', 'rgba(155, 89, 182, 0.8)'],
                    borderRadius: 4, 
                }]
            },
            options: { 
                ...commonOptions, 
                indexAxis: 'y',
                plugins: { ...commonOptions.plugins, legend: { display: false } },
                scales: {
                    x: { title: { display: true, text: 'Stok Adedi' } },
                    y: { grid: { display: false } }
                }
            }
        });
    }
    
    // --- GRAFİK 3: Müşteri Yaş Dağılımı ---
    const customerProfileCtx = document.getElementById('customerProfileChart')?.getContext('2d');
    if (customerProfileCtx) {
        new Chart(customerProfileCtx, {
            type: 'doughnut',
            data: {
                labels: ['18-24 Yaş', '25-34 Yaş', '35-44 Yaş', '45+ Yaş'],
                datasets: [{
                    label: 'Müşteri Sayısı',
                    data: [120, 250, 180, 95], 
                    backgroundColor: [primaryBlue, successGreen, warningOrange, infoBlue],
                    borderWidth: 2,
                    borderColor: '#f8f9fa'
                }]
            },
            options: { 
                ...commonOptions, 
                scales: {},
            }
        });
    }

    // --- GRAFİK 4: Ödeme Yöntemi Kullanımı ---
    const paymentMethodCtx = document.getElementById('paymentMethodChart')?.getContext('2d');
    if(paymentMethodCtx) {
        new Chart(paymentMethodCtx, {
            type: 'radar',
            data: {
                labels: ['Kredi Kartı', 'Banka Transferi', 'Kapıda Ödeme', 'Mobil Cüzdan', 'Hediye Çeki'],
                datasets: [{
                    label: 'Kullanım Sayısı',
                    data: [65, 45, 25, 15, 5],
                    fill: true,
                    backgroundColor: 'rgba(231, 76, 60, 0.2)',
                    borderColor: errorRed,
                    pointBackgroundColor: errorRed,
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: errorRed
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
                        grid: { color: 'rgba(0, 0, 0, 0.1)' },
                        pointLabels: { font: { size: 12, weight: 'bold' } },
                        ticks: { backdropColor: 'transparent', color: lightGray }
                    }
                }
            }
        });
    }
});