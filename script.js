// ===== GLOBAL VARIABLES =====
let chartGerak = null;
let chartGaya = null;
let chartGelombang = null;

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
}

// ===== NAVIGATION =====
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.calc-section');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        
        // Update active button
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update active section
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(category).classList.add('active');
    });
});

// ===== DYNAMIC INPUT CHANGES =====
document.getElementById('gerakType').addEventListener('change', updateGerakInputs);
document.getElementById('gayaType').addEventListener('change', updateGayaInputs);
document.getElementById('listrikType').addEventListener('change', updateListrikInputs);
document.getElementById('gelombangType').addEventListener('change', updateGelombangInputs);

function updateGerakInputs() {
    const type = document.getElementById('gerakType').value;
    const container = document.getElementById('gerakInputs');
    
    let html = '';
    switch(type) {
        case 'kecepatan':
            html = `
                <div class="input-group">
                    <label>Jarak (m):</label>
                    <input type="number" id="gerakS" class="input-field" placeholder="Masukkan jarak">
                </div>
                <div class="input-group">
                    <label>Waktu (s):</label>
                    <input type="number" id="gerakT" class="input-field" placeholder="Masukkan waktu">
                </div>
            `;
            break;
        case 'jarak':
            html = `
                <div class="input-group">
                    <label>Kecepatan (m/s):</label>
                    <input type="number" id="gerakV" class="input-field" placeholder="Masukkan kecepatan">
                </div>
                <div class="input-group">
                    <label>Waktu (s):</label>
                    <input type="number" id="gerakT" class="input-field" placeholder="Masukkan waktu">
                </div>
            `;
            break;
        case 'waktu':
            html = `
                <div class="input-group">
                    <label>Jarak (m):</label>
                    <input type="number" id="gerakS" class="input-field" placeholder="Masukkan jarak">
                </div>
                <div class="input-group">
                    <label>Kecepatan (m/s):</label>
                    <input type="number" id="gerakV" class="input-field" placeholder="Masukkan kecepatan">
                </div>
            `;
            break;
        case 'percepatan':
            html = `
                <div class="input-group">
                    <label>Kecepatan Awal (m/s):</label>
                    <input type="number" id="gerakV0" class="input-field" placeholder="Masukkan kecepatan awal">
                </div>
                <div class="input-group">
                    <label>Kecepatan Akhir (m/s):</label>
                    <input type="number" id="gerakV1" class="input-field" placeholder="Masukkan kecepatan akhir">
                </div>
                <div class="input-group">
                    <label>Waktu (s):</label>
                    <input type="number" id="gerakT" class="input-field" placeholder="Masukkan waktu">
                </div>
            `;
            break;
    }
    container.innerHTML = html;
}

function updateGayaInputs() {
    const type = document.getElementById('gayaType').value;
    const container = document.getElementById('gayaInputs');
    
    let html = '';
    switch(type) {
        case 'gaya':
            html = `
                <div class="input-group">
                    <label>Massa (kg):</label>
                    <input type="number" id="gayaM" class="input-field" placeholder="Masukkan massa">
                </div>
                <div class="input-group">
                    <label>Percepatan (m/s²):</label>
                    <input type="number" id="gayaA" class="input-field" placeholder="Masukkan percepatan">
                </div>
            `;
            break;
        case 'kinetik':
            html = `
                <div class="input-group">
                    <label>Massa (kg):</label>
                    <input type="number" id="gayaM" class="input-field" placeholder="Masukkan massa">
                </div>
                <div class="input-group">
                    <label>Kecepatan (m/s):</label>
                    <input type="number" id="gayaV" class="input-field" placeholder="Masukkan kecepatan">
                </div>
            `;
            break;
        case 'potensial':
            html = `
                <div class="input-group">
                    <label>Massa (kg):</label>
                    <input type="number" id="gayaM" class="input-field" placeholder="Masukkan massa">
                </div>
                <div class="input-group">
                    <label>Gravitasi (m/s²):</label>
                    <input type="number" id="gayaG" class="input-field" placeholder="Masukkan gravitasi (default: 9.8)" value="9.8">
                </div>
                <div class="input-group">
                    <label>Ketinggian (m):</label>
                    <input type="number" id="gayaH" class="input-field" placeholder="Masukkan ketinggian">
                </div>
            `;
            break;
        case 'perbandingan':
            html = `
                <div class="input-group">
                    <label>Massa (kg):</label>
                    <input type="number" id="gayaM" class="input-field" placeholder="Masukkan massa">
                </div>
                <div class="input-group">
                    <label>Kecepatan (m/s):</label>
                    <input type="number" id="gayaV" class="input-field" placeholder="Masukkan kecepatan">
                </div>
                <div class="input-group">
                    <label>Gravitasi (m/s²):</label>
                    <input type="number" id="gayaG" class="input-field" placeholder="Masukkan gravitasi (default: 9.8)" value="9.8">
                </div>
                <div class="input-group">
                    <label>Ketinggian (m):</label>
                    <input type="number" id="gayaH" class="input-field" placeholder="Masukkan ketinggian">
                </div>
            `;
            break;
    }
    container.innerHTML = html;
}

function updateListrikInputs() {
    const type = document.getElementById('listrikType').value;
    const container = document.getElementById('listrikInputs');
    
    let html = '';
    switch(type) {
        case 'tegangan':
            html = `
                <div class="input-group">
                    <label>Arus (A):</label>
                    <input type="number" id="listrikI" class="input-field" placeholder="Masukkan arus">
                </div>
                <div class="input-group">
                    <label>Hambatan (Ω):</label>
                    <input type="number" id="listrikR" class="input-field" placeholder="Masukkan hambatan">
                </div>
            `;
            break;
        case 'arus':
            html = `
                <div class="input-group">
                    <label>Tegangan (V):</label>
                    <input type="number" id="listrikV" class="input-field" placeholder="Masukkan tegangan">
                </div>
                <div class="input-group">
                    <label>Hambatan (Ω):</label>
                    <input type="number" id="listrikR" class="input-field" placeholder="Masukkan hambatan">
                </div>
            `;
            break;
        case 'hambatan':
            html = `
                <div class="input-group">
                    <label>Tegangan (V):</label>
                    <input type="number" id="listrikV" class="input-field" placeholder="Masukkan tegangan">
                </div>
                <div class="input-group">
                    <label>Arus (A):</label>
                    <input type="number" id="listrikI" class="input-field" placeholder="Masukkan arus">
                </div>
            `;
            break;
        case 'dayaListrik':
            html = `
                <div class="input-group">
                    <label>Tegangan (V):</label>
                    <input type="number" id="listrikV" class="input-field" placeholder="Masukkan tegangan">
                </div>
                <div class="input-group">
                    <label>Arus (A):</label>
                    <input type="number" id="listrikI" class="input-field" placeholder="Masukkan arus">
                </div>
            `;
            break;
        case 'energiListrik':
            html = `
                <div class="input-group">
                    <label>Daya (W):</label>
                    <input type="number" id="listrikP" class="input-field" placeholder="Masukkan daya">
                </div>
                <div class="input-group">
                    <label>Waktu (s):</label>
                    <input type="number" id="listrikT" class="input-field" placeholder="Masukkan waktu">
                </div>
            `;
            break;
    }
    container.innerHTML = html;
}

function updateGelombangInputs() {
    const type = document.getElementById('gelombangType').value;
    const container = document.getElementById('gelombangInputs');
    
    let html = '';
    switch(type) {
        case 'cepat':
            html = `
                <div class="input-group">
                    <label>Panjang Gelombang λ (m):</label>
                    <input type="number" id="gelombangL" class="input-field" placeholder="Masukkan panjang gelombang">
                </div>
                <div class="input-group">
                    <label>Frekuensi (Hz):</label>
                    <input type="number" id="gelombangF" class="input-field" placeholder="Masukkan frekuensi">
                </div>
            `;
            break;
        case 'panjang':
            html = `
                <div class="input-group">
                    <label>Cepat Rambat (m/s):</label>
                    <input type="number" id="gelombangV" class="input-field" placeholder="Masukkan cepat rambat">
                </div>
                <div class="input-group">
                    <label>Frekuensi (Hz):</label>
                    <input type="number" id="gelombangF" class="input-field" placeholder="Masukkan frekuensi">
                </div>
            `;
            break;
        case 'frekuensi':
            html = `
                <div class="input-group">
                    <label>Cepat Rambat (m/s):</label>
                    <input type="number" id="gelombangV" class="input-field" placeholder="Masukkan cepat rambat">
                </div>
                <div class="input-group">
                    <label>Panjang Gelombang λ (m):</label>
                    <input type="number" id="gelombangL" class="input-field" placeholder="Masukkan panjang gelombang">
                </div>
            `;
            break;
    }
    container.innerHTML = html;
}

// ===== VALIDATION FUNCTION =====
function validateInputs(inputs) {
    for (let input of inputs) {
        if (!input.value || input.value === '') {
            showError(input.closest('.calc-section').id, 'Semua field harus diisi!');
            return false;
        }
        if (parseFloat(input.value) < 0) {
            showError(input.closest('.calc-section').id, 'Nilai tidak boleh negatif!');
            return false;
        }
    }
    return true;
}

function showError(sectionId, message) {
    const resultDiv = document.querySelector(`#${sectionId} .result-card`);
    resultDiv.className = 'result-card error show';
    resultDiv.innerHTML = `
        <h3>⚠️ Error</h3>
        <p>${message}</p>
    `;
}

function showResult(sectionId, title, content) {
    const resultDiv = document.querySelector(`#${sectionId} .result-card`);
    resultDiv.className = 'result-card show';
    resultDiv.innerHTML = `
        <h3>✅ ${title}</h3>
        ${content}
    `;
}

// ===== GERAK LURUS CALCULATIONS =====
function hitungGerak() {
    const type = document.getElementById('gerakType').value;
    let result;
    
    switch(type) {
        case 'kecepatan':
            const s = document.getElementById('gerakS');
            const t = document.getElementById('gerakT');
            if (!validateInputs([s, t])) return;
            
            const v = parseFloat(s.value) / parseFloat(t.value);
            result = `<p><strong>Kecepatan (v):</strong> ${v.toFixed(2)} m/s</p>`;
            showResult('gerak', 'Hasil Perhitungan Kecepatan', result);
            updateChartGerakLurus(type, parseFloat(s.value), parseFloat(t.value), v);
            break;
            
        case 'jarak':
            const v2 = document.getElementById('gerakV');
            const t2 = document.getElementById('gerakT');
            if (!validateInputs([v2, t2])) return;
            
            const s2 = parseFloat(v2.value) * parseFloat(t2.value);
            result = `<p><strong>Jarak (s):</strong> ${s2.toFixed(2)} m</p>`;
            showResult('gerak', 'Hasil Perhitungan Jarak', result);
            updateChartGerakLurus(type, s2, parseFloat(t2.value), parseFloat(v2.value));
            break;
            
        case 'waktu':
            const s3 = document.getElementById('gerakS');
            const v3 = document.getElementById('gerakV');
            if (!validateInputs([s3, v3])) return;
            
            const t3 = parseFloat(s3.value) / parseFloat(v3.value);
            result = `<p><strong>Waktu (t):</strong> ${t3.toFixed(2)} s</p>`;
            showResult('gerak', 'Hasil Perhitungan Waktu', result);
            updateChartGerakLurus(type, parseFloat(s3.value), t3, parseFloat(v3.value));
            break;
            
        case 'percepatan':
            const v0 = document.getElementById('gerakV0');
            const v1 = document.getElementById('gerakV1');
            const t4 = document.getElementById('gerakT');
            if (!validateInputs([v0, v1, t4])) return;
            
            const a = (parseFloat(v1.value) - parseFloat(v0.value)) / parseFloat(t4.value);
            result = `
                <p><strong>Percepatan (a):</strong> ${a.toFixed(2)} m/s²</p>
                <p><strong>Perubahan Kecepatan:</strong> ${(parseFloat(v1.value) - parseFloat(v0.value)).toFixed(2)} m/s</p>
            `;
            showResult('gerak', 'Hasil Perhitungan Percepatan', result);
            updateChartGerakLurus(type, a, parseFloat(t4.value), parseFloat(v0.value), parseFloat(v1.value));
            break;
    }
}

function updateChartGerakLurus(type, val1, val2, val3, val4) {
    const ctx = document.getElementById('chartGerak');
    
    if (chartGerak) {
        chartGerak.destroy();
    }
    
    let labels = [];
    let data = [];
    let label = '';
    
    if (type === 'kecepatan' || type === 'jarak' || type === 'waktu') {
        // Grafik s-t
        labels = Array.from({length: 11}, (_, i) => i * (val2 / 10));
        data = labels.map(t => (val3 * t));
        label = 'Jarak vs Waktu';
    } else if (type === 'percepatan') {
        // Grafik v-t
        labels = Array.from({length: 11}, (_, i) => i * (val2 / 10));
        data = labels.map(t => val3 + (val1 * t));
        label = 'Kecepatan vs Waktu';
    }
    
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#cbd5e1' : '#4a5568';
    const gridColor = isDark ? '#334155' : '#e2e8f0';
    
    chartGerak = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels.map(l => l.toFixed(1)),
            datasets: [{
                label: label,
                data: data,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointBackgroundColor: '#3b82f6'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Waktu (s)',
                        color: textColor
                    },
                    ticks: {
                        color: textColor
                    },
                    grid: {
                        color: gridColor
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: type === 'percepatan' ? 'Kecepatan (m/s)' : 'Jarak (m)',
                        color: textColor
                    },
                    ticks: {
                        color: textColor
                    },
                    grid: {
                        color: gridColor
                    }
                }
            }
        }
    });
}

// ===== GAYA & ENERGI CALCULATIONS =====
function hitungGaya() {
    const type = document.getElementById('gayaType').value;
    let result;
    
    switch(type) {
        case 'gaya':
            const m = document.getElementById('gayaM');
            const a = document.getElementById('gayaA');
            if (!validateInputs([m, a])) return;
            
            const F = parseFloat(m.value) * parseFloat(a.value);
            result = `<p><strong>Gaya (F):</strong> ${F.toFixed(2)} N</p>`;
            showResult('gaya', 'Hasil Perhitungan Gaya', result);
            break;
            
        case 'kinetik':
            const m2 = document.getElementById('gayaM');
            const v = document.getElementById('gayaV');
            if (!validateInputs([m2, v])) return;
            
            const Ek = 0.5 * parseFloat(m2.value) * Math.pow(parseFloat(v.value), 2);
            result = `<p><strong>Energi Kinetik (Ek):</strong> ${Ek.toFixed(2)} J</p>`;
            showResult('gaya', 'Hasil Perhitungan Energi Kinetik', result);
            break;
            
        case 'potensial':
            const m3 = document.getElementById('gayaM');
            const g = document.getElementById('gayaG');
            const h = document.getElementById('gayaH');
            if (!validateInputs([m3, g, h])) return;
            
            const Ep = parseFloat(m3.value) * parseFloat(g.value) * parseFloat(h.value);
            result = `<p><strong>Energi Potensial (Ep):</strong> ${Ep.toFixed(2)} J</p>`;
            showResult('gaya', 'Hasil Perhitungan Energi Potensial', result);
            break;
            
        case 'perbandingan':
            const m4 = document.getElementById('gayaM');
            const v4 = document.getElementById('gayaV');
            const g4 = document.getElementById('gayaG');
            const h4 = document.getElementById('gayaH');
            if (!validateInputs([m4, v4, g4, h4])) return;
            
            const Ek4 = 0.5 * parseFloat(m4.value) * Math.pow(parseFloat(v4.value), 2);
            const Ep4 = parseFloat(m4.value) * parseFloat(g4.value) * parseFloat(h4.value);
            const total = Ek4 + Ep4;
            
            result = `
                <p><strong>Energi Kinetik (Ek):</strong> ${Ek4.toFixed(2)} J</p>
                <p><strong>Energi Potensial (Ep):</strong> ${Ep4.toFixed(2)} J</p>
                <p><strong>Energi Total:</strong> ${total.toFixed(2)} J</p>
            `;
            showResult('gaya', 'Perbandingan Energi', result);
            updateChartEnergi(Ek4, Ep4);
            break;
    }
}

function updateChartEnergi(ek, ep) {
    const ctx = document.getElementById('chartGaya');
    
    if (chartGaya) {
        chartGaya.destroy();
    }
    
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#cbd5e1' : '#4a5568';
    const gridColor = isDark ? '#334155' : '#e2e8f0';
    
    chartGaya = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Energi Kinetik', 'Energi Potensial', 'Total Energi'],
            datasets: [{
                label: 'Energi (Joule)',
                data: [ek, ep, ek + ep],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.7)',
                    'rgba(16, 185, 129, 0.7)',
                    'rgba(251, 146, 60, 0.7)'
                ],
                borderColor: [
                    '#3b82f6',
                    '#10b981',
                    '#fb923c'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColor
                    },
                    grid: {
                        color: gridColor
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Energi (J)',
                        color: textColor
                    },
                    ticks: {
                        color: textColor
                    },
                    grid: {
                        color: gridColor
                    }
                }
            }
        }
    });
}

// ===== DAYA CALCULATIONS =====
function hitungDaya() {
    const w = document.getElementById('dayaW');
    const t = document.getElementById('dayaT');
    
    if (!validateInputs([w, t])) return;
    
    const P = parseFloat(w.value) / parseFloat(t.value);
    const result = `<p><strong>Daya (P):</strong> ${P.toFixed(2)} Watt</p>`;
    showResult('daya', 'Hasil Perhitungan Daya', result);
}

// ===== LISTRIK CALCULATIONS =====
function hitungListrik() {
    const type = document.getElementById('listrikType').value;
    let result;
    
    switch(type) {
        case 'tegangan':
            const i = document.getElementById('listrikI');
            const r = document.getElementById('listrikR');
            if (!validateInputs([i, r])) return;
            
            const V = parseFloat(i.value) * parseFloat(r.value);
            result = `<p><strong>Tegangan (V):</strong> ${V.toFixed(2)} Volt</p>`;
            showResult('listrik', 'Hasil Perhitungan Tegangan', result);
            break;
            
        case 'arus':
            const v2 = document.getElementById('listrikV');
            const r2 = document.getElementById('listrikR');
            if (!validateInputs([v2, r2])) return;
            
            const I = parseFloat(v2.value) / parseFloat(r2.value);
            result = `<p><strong>Arus (I):</strong> ${I.toFixed(2)} Ampere</p>`;
            showResult('listrik', 'Hasil Perhitungan Arus', result);
            break;
            
        case 'hambatan':
            const v3 = document.getElementById('listrikV');
            const i3 = document.getElementById('listrikI');
            if (!validateInputs([v3, i3])) return;
            
            const R = parseFloat(v3.value) / parseFloat(i3.value);
            result = `<p><strong>Hambatan (R):</strong> ${R.toFixed(2)} Ohm</p>`;
            showResult('listrik', 'Hasil Perhitungan Hambatan', result);
            break;
            
        case 'dayaListrik':
            const v4 = document.getElementById('listrikV');
            const i4 = document.getElementById('listrikI');
            if (!validateInputs([v4, i4])) return;
            
            const P = parseFloat(v4.value) * parseFloat(i4.value);
            result = `<p><strong>Daya Listrik (P):</strong> ${P.toFixed(2)} Watt</p>`;
            showResult('listrik', 'Hasil Perhitungan Daya Listrik', result);
            break;
            
        case 'energiListrik':
            const p5 = document.getElementById('listrikP');
            const t5 = document.getElementById('listrikT');
            if (!validateInputs([p5, t5])) return;
            
            const W = parseFloat(p5.value) * parseFloat(t5.value);
            result = `<p><strong>Energi Listrik (W):</strong> ${W.toFixed(2)} Joule</p>`;
            showResult('listrik', 'Hasil Perhitungan Energi Listrik', result);
            break;
    }
}

// ===== GELOMBANG CALCULATIONS =====
function hitungGelombang() {
    const type = document.getElementById('gelombangType').value;
    let result;
    
    switch(type) {
        case 'cepat':
            const l = document.getElementById('gelombangL');
            const f = document.getElementById('gelombangF');
            if (!validateInputs([l, f])) return;
            
            const v = parseFloat(l.value) * parseFloat(f.value);
            result = `<p><strong>Cepat Rambat (v):</strong> ${v.toFixed(2)} m/s</p>`;
            showResult('gelombang', 'Hasil Perhitungan Cepat Rambat', result);
            updateChartGelombang(parseFloat(l.value), parseFloat(f.value));
            break;
            
        case 'panjang':
            const v2 = document.getElementById('gelombangV');
            const f2 = document.getElementById('gelombangF');
            if (!validateInputs([v2, f2])) return;
            
            const lambda = parseFloat(v2.value) / parseFloat(f2.value);
            result = `<p><strong>Panjang Gelombang (λ):</strong> ${lambda.toFixed(2)} m</p>`;
            showResult('gelombang', 'Hasil Perhitungan Panjang Gelombang', result);
            updateChartGelombang(lambda, parseFloat(f2.value));
            break;
            
        case 'frekuensi':
            const v3 = document.getElementById('gelombangV');
            const l3 = document.getElementById('gelombangL');
            if (!validateInputs([v3, l3])) return;
            
            const freq = parseFloat(v3.value) / parseFloat(l3.value);
            result = `<p><strong>Frekuensi (f):</strong> ${freq.toFixed(2)} Hz</p>`;
            showResult('gelombang', 'Hasil Perhitungan Frekuensi', result);
            updateChartGelombang(parseFloat(l3.value), freq);
            break;
    }
}

function updateChartGelombang(lambda, freq) {
    const ctx = document.getElementById('chartGelombang');
    
    if (chartGelombang) {
        chartGelombang.destroy();
    }
    
    // Generate sine wave data
    const points = 200;
    const labels = [];
    const data = [];
    
    for (let i = 0; i <= points; i++) {
        const x = (i / points) * lambda * 3;
        labels.push(x.toFixed(2));
        data.push(Math.sin((2 * Math.PI * x) / lambda));
    }
    
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#cbd5e1' : '#4a5568';
    const gridColor = isDark ? '#334155' : '#e2e8f0';
    
    chartGelombang = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels.filter((_, i) => i % 10 === 0),
            datasets: [{
                label: `Gelombang (λ=${lambda.toFixed(2)}m, f=${freq.toFixed(2)}Hz)`,
                data: data.filter((_, i) => i % 10 === 0),
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Posisi (m)',
                        color: textColor
                    },
                    ticks: {
                        color: textColor
                    },
                    grid: {
                        color: gridColor
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Amplitudo',
                        color: textColor
                    },
                    ticks: {
                        color: textColor
                    },
                    grid: {
                        color: gridColor
                    }
                }
            }
        }
    });
}

// ===== TERMODINAMIKA CALCULATIONS =====
function hitungTermo() {
    const m = document.getElementById('termoM');
    const c = document.getElementById('termoC');
    const dt = document.getElementById('termoDT');
    
    if (!validateInputs([m, c, dt])) return;
    
    const Q = parseFloat(m.value) * parseFloat(c.value) * parseFloat(dt.value);
    const result = `
        <p><strong>Kalor (Q):</strong> ${Q.toFixed(2)} Joule</p>
        <p><strong>Kalor (Q):</strong> ${(Q / 1000).toFixed(2)} kJ</p>
    `;
    showResult('termo', 'Hasil Perhitungan Kalor', result);
}
