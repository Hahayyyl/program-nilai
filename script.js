// Array Nama Siswa Terdaftar (Asli bercorak Indonesia lokal)
const sampleNames = [
    "Agus Santoso", "Budi Wijaya", "Siti Aminah", "Joko Prasetyo", "Eko Susilo",
    "Sri Wahyuni", "Dewi Lestari", "Rudi Hartono", "Anang Hermansyah", "Dwi Cahyo",
    "Slamet Riyadi", "Wawan Kurniawan", "Endang Sulastri", "Tatik Rahayu", "Adi Saputra",
    "Puji Astuti", "Tri Sunarso", "Yanto Sukardi", "Sugeng Priyadi", "Heri Setiawan",
    "Novianti", "Edi Purwanto", "Rini Astuti", "Didik Prasetyo", "Mulyono",
    "Ahmad Fauzi", "Lilis Karlina", "Gatot Subroto", "Rina Herawati", "Bambang Pamungkas"
];

// Memulai inisialisasi data array objek 30 siswa
let studentData = [];
let currentFilter = 'all'; // state filter ('all', 'pass', 'remedial')

// Bangun data default awal menggunakan nama asli
for (let i = 0; i < 30; i++) {
    studentData.push({
        id: i + 1,
        name: sampleNames[i] || `Siswa ${i + 1}`,
        score: 0
    });
}

// Fungsi Auto-Fill Akun Demo
function fillDemoCredentials() {
    document.getElementById('username').value = "guru_nguwet";
    document.getElementById('password').value = "123";
    showToast("Kredensial demo berhasil diisi!", "info");
}

// Fungsi Penanganan Login
function handleLogin(event) {
    event.preventDefault();
    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    const errorBox = document.getElementById('login-error-box');

    // Cek kredensial
    if (usernameInput === "guru_nguwet" && passwordInput === "123") {
        errorBox.classList.add('hidden');
        
        // Animasi Transisi Pindah Screen
        const loginScreen = document.getElementById('login-screen');
        const dashboardScreen = document.getElementById('dashboard-screen');
        
        loginScreen.classList.add('opacity-0', 'scale-95');
        
        setTimeout(() => {
            loginScreen.classList.add('hidden');
            dashboardScreen.classList.remove('hidden');
            dashboardScreen.classList.add('opacity-0');
            
            setTimeout(() => {
                dashboardScreen.classList.remove('opacity-0');
                dashboardScreen.classList.add('opacity-100');
                // Render data awal
                renderStudentsList();
                calculateStatistics();
            }, 50);
            
        }, 300);

        showToast("Selamat datang kembali, Drs. Agus Santoso!", "success");
    } else {
        errorBox.classList.remove('hidden');
        document.getElementById('login-error-text').textContent = "Username/NIP atau password salah. Coba lagi.";
        showToast("Autentikasi gagal!", "danger");
    }
}

// Fungsi Penanganan Logout
function handleLogout() {
    const loginScreen = document.getElementById('login-screen');
    const dashboardScreen = document.getElementById('dashboard-screen');
    
    dashboardScreen.classList.add('opacity-0');
    
    setTimeout(() => {
        dashboardScreen.classList.add('hidden');
        loginScreen.classList.remove('hidden');
        loginScreen.classList.add('opacity-0');
        
        document.getElementById('username').value = '';
        document.getElementById('password').value = '';
        
        setTimeout(() => {
            loginScreen.classList.remove('opacity-0');
            loginScreen.classList.add('opacity-100');
        }, 50);
        
    }, 300);

    showToast("Anda telah keluar dari Portal.", "info");
}

// Fungsi Toast Notification Cantik
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    
    let bgClass = "bg-slate-900 border border-slate-700/50 text-white";
    let icon = '<i class="fa-solid fa-circle-check text-emerald-400 mr-2"></i>';
    
    if (type === 'danger') {
        bgClass = "bg-rose-950 border border-rose-800 text-white";
        icon = '<i class="fa-solid fa-circle-exclamation text-rose-400 mr-2"></i>';
    } else if (type === 'info') {
        bgClass = "bg-indigo-950 border border-indigo-800 text-white";
        icon = '<i class="fa-solid fa-info text-indigo-400 mr-2"></i>';
    }

    toast.className = `${bgClass} flex items-center p-4 rounded-2xl shadow-xl text-xs transition-all duration-300 transform translate-y-2 opacity-0 pointer-events-auto`;
    toast.innerHTML = `${icon} <span class="font-medium">${message}</span>`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
    }, 10);

    setTimeout(() => {
        toast.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Fungsi Menampilkan (Render) Siswa
function renderStudentsList() {
    const container = document.getElementById('students-list-container');
    const searchTerm = document.getElementById('search-student').value.toLowerCase();
    
    container.innerHTML = '';
    
    studentData.forEach((student) => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm);
        
        let matchesFilter = true;
        if (currentFilter === 'pass') {
            matchesFilter = student.score >= 70;
        } else if (currentFilter === 'remedial') {
            matchesFilter = student.score < 70;
        }

        if (matchesSearch && matchesFilter) {
            const isPassed = student.score >= 70;
            const item = document.createElement('div');
            item.className = "flex items-center justify-between p-4 bg-slate-800/40 rounded-2xl border border-white/5 hover:bg-slate-800/70 transition";
            item.innerHTML = `
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">${student.id}</div>
                    <div>
                        <p class="text-xs font-bold text-white">${student.name}</p>
                        <span class="text-[10px] px-2 py-0.5 rounded-md ${isPassed ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}">${isPassed ? 'Lulus' : 'Remedial'}</span>
                    </div>
                </div>
                <input type="number" value="${student.score}" min="0" max="100" oninput="updateScore(${student.id}, this.value)" 
                    class="w-16 p-2 text-center text-xs font-bold glass-input rounded-xl focus:outline-none" />
            `;
            container.appendChild(item);
        }
    });
}

// Fungsi Update Nilai Individu
function updateScore(id, value) {
    let score = parseInt(value) || 0;
    if (score > 100) score = 100;
    if (score < 0) score = 0;
    
    const index = studentData.findIndex(s => s.id === id);
    if (index !== -1) {
        studentData[index].score = score;
        calculateStatistics();
    }
}

// Fungsi Hitung Statistik & Distribusi Grafik
function calculateStatistics() {
    let total = 0;
    let maxScore = -1;
    let minScore = 101;
    let maxStudent = '-';
    let minStudent = '-';
    let passedCount = 0;
    
    let distA = 0; // >= 80
    let distB = 0; // 70-79
    let distC = 0; // < 70

    studentData.forEach(student => {
        total += student.score;
        
        if (student.score > maxScore) {
            maxScore = student.score;
            maxStudent = student.name;
        }
        if (student.score < minScore) {
            minScore = student.score;
            minStudent = student.name;
        }
        
        if (student.score >= 70) passedCount++;
        
        if (student.score >= 80) distA++;
        else if (student.score >= 70) distB++;
        else distC++;
    });

    const avg = total / studentData.length;
    
    // Update UI Card Atas
    document.getElementById('stat-avg').textContent = avg.toFixed(2);
    document.getElementById('stat-max').textContent = maxScore;
    document.getElementById('stat-max-student').textContent = maxStudent;
    document.getElementById('stat-min').textContent = minScore;
    document.getElementById('stat-min-student').textContent = minStudent;
    
    const passPercentage = (passedCount / studentData.length) * 100;
    document.getElementById('stat-pass').textContent = `${passPercentage.toFixed(0)}%`;
    document.getElementById('stat-pass-count').textContent = `${passedCount} dari 30 siswa`;

    const badge = document.getElementById('stat-avg-badge');
    if(total === 0) {
        badge.innerHTML = `<i class="fa-solid fa-info-circle"></i> Sila Isi Data`;
    } else {
        badge.innerHTML = `<i class="fa-solid fa-check-circle text-emerald-400"></i> Terhitung`;
    }

    // Update Grafik Bar Kiri
    const totalStudents = studentData.length;
    document.getElementById('dist-a-text').textContent = `${distA} Siswa`;
    document.getElementById('dist-a-bar').style.width = `${(distA / totalStudents) * 100}%`;
    
    document.getElementById('dist-b-text').textContent = `${distB} Siswa`;
    document.getElementById('dist-b-bar').style.width = `${(distB / totalStudents) * 100}%`;
    
    document.getElementById('dist-c-text').textContent = `${distC} Siswa`;
    document.getElementById('dist-c-bar').style.width = `${(distC / totalStudents) * 100}%`;
}

// Fitur Pencarian
function filterStudents() {
    renderStudentsList();
}

// Fitur Filter Tab (Semua, Lulus, Remedial)
function setFilter(filterType) {
    currentFilter = filterType;
    ['all', 'pass', 'remedial'].forEach(type => {
        const btn = document.getElementById(`filter-${type}`);
        if(type === filterType) {
            btn.className = "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-indigo-600 text-white";
        } else {
            btn.className = "px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-400 hover:text-white";
        }
    });
    renderStudentsList();
}

// Aksi Cepat: Acak Nilai
function generateRandomData() {
    studentData.forEach(student => {
        student.score = Math.floor(Math.random() * (100 - 50 + 1)) + 50; // acak 50 - 100
    });
    renderStudentsList();
    calculateStatistics();
    showToast("Berhasil membuat simulasi nilai acak!", "success");
}

// Aksi Cepat: Reset Data
function resetAllData() {
    studentData.forEach(student => {
        student.score = 0;
    });
    renderStudentsList();
    calculateStatistics();
    showToast("Semua data nilai berhasil dikosongkan.", "info");
}

// Aksi Cepat: Set Semua ke 80
function setAllToPerfect() {
    studentData.forEach(student => {
        student.score = 80;
    });
    renderStudentsList();
    calculateStatistics();
    showToast("Semua nilai siswa disetel ke 80.", "success");
}