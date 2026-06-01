// ─── State ───────────────────────────────────────────────
let history = [];
let historyOpen = true; // Standardmäßig offen
let countdownTimer;

// ─── Load Data ───────────────────────────────────────────
// Auskommentiert, da es lokal nicht funktioniert -> CORS
//async function loadData() {
//  try {
//    // Erzwinge die Abfrage bei jedem echten Seitenaufruf
//    const res = await fetch('../sys_stats.json?nocache=' + new Date().getTime());
//    const data = await res.json();
//    const arr = Array.isArray(data) ? data : [data];
//    history = arr;
//    const latest = arr[arr.length - 1];
//    
//    // Status wieder auf ONLINE setzen (falls der Prerender ihn überschrieben hat)
//    document.getElementById('status-text').textContent = 'ONLINE';
//    document.getElementById('status-text').style.color = 'var(--accent3)';
//    document.querySelector('.pulse').style.background = 'var(--accent3)';
//    document.querySelector('.pulse').style.boxShadow = '0 0 8px var(--accent3)';
//
//    render(latest);
//    if (historyOpen) renderHistory();
//    resetCountdown();
//  } catch(e) {
//    document.getElementById('status-text').textContent = 'FEHLER';
//    document.getElementById('status-text').style.color = 'var(--danger)';
//    document.querySelector('.pulse').style.background = 'var(--danger)';
//    document.querySelector('.pulse').style.boxShadow = '0 0 8px var(--danger)';
//  }
//}

// Lokale Version ohne Cors-Probleme
function loadData() {
    const arr = Array.isArray(LOCAL_DATA) ? LOCAL_DATA : [LOCAL_DATA];
    history = arr;
    const latest = arr[arr.length - 1];
    render(latest);
    if (historyOpen) renderHistory();
}

// Inhalte der sys_stats.json
const LOCAL_DATA = [{
        "time": "2026-05-28T15:00:01Z",
        "cpu": 20.0,
        "cores": 6,
        "ram": 49.6,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 176
    },
    {
        "time": "2026-05-28T16:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 46.9,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 177
    },
    {
        "time": "2026-05-28T17:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 50.0,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 177
    },
    {
        "time": "2026-05-28T18:00:01Z",
        "cpu": 27.3,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 177
    },
    {
        "time": "2026-05-28T19:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 177
    },
    {
        "time": "2026-05-28T20:00:01Z",
        "cpu": 20.0,
        "cores": 6,
        "ram": 50.0,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-28T21:00:01Z",
        "cpu": 11.1,
        "cores": 6,
        "ram": 49.9,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-28T22:00:01Z",
        "cpu": 11.1,
        "cores": 6,
        "ram": 50.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-28T23:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 49.7,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T00:00:01Z",
        "cpu": 18.2,
        "cores": 6,
        "ram": 49.9,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T01:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 50.0,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T02:00:01Z",
        "cpu": 25.0,
        "cores": 6,
        "ram": 49.9,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T03:00:01Z",
        "cpu": 22.2,
        "cores": 6,
        "ram": 49.7,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T04:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.6,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T05:00:01Z",
        "cpu": 27.3,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T06:00:01Z",
        "cpu": 28.6,
        "cores": 6,
        "ram": 49.7,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T07:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T08:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T09:00:01Z",
        "cpu": 100.0,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T10:00:01Z",
        "cpu": 27.3,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T11:00:01Z",
        "cpu": 22.2,
        "cores": 6,
        "ram": 49.2,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T12:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.6,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T13:00:01Z",
        "cpu": 25.0,
        "cores": 6,
        "ram": 50.0,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T14:00:01Z",
        "cpu": 18.2,
        "cores": 6,
        "ram": 49.6,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T15:00:01Z",
        "cpu": 50.0,
        "cores": 6,
        "ram": 49.2,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 178
    },
    {
        "time": "2026-05-29T16:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 180
    },
    {
        "time": "2026-05-29T17:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 50.0,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 182
    },
    {
        "time": "2026-05-29T18:00:01Z",
        "cpu": 11.1,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 182
    },
    {
        "time": "2026-05-29T19:00:01Z",
        "cpu": 20.0,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 183
    },
    {
        "time": "2026-05-29T20:00:01Z",
        "cpu": 18.2,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 184
    },
    {
        "time": "2026-05-29T21:00:01Z",
        "cpu": 11.1,
        "cores": 6,
        "ram": 49.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 184
    },
    {
        "time": "2026-05-29T22:00:01Z",
        "cpu": 15.4,
        "cores": 6,
        "ram": 50.0,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 184
    },
    {
        "time": "2026-05-29T23:00:01Z",
        "cpu": 22.2,
        "cores": 6,
        "ram": 49.0,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 184
    },
    {
        "time": "2026-05-30T00:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 49.2,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 184
    },
    {
        "time": "2026-05-30T01:00:01Z",
        "cpu": 18.2,
        "cores": 6,
        "ram": 49.6,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 184
    },
    {
        "time": "2026-05-30T02:00:01Z",
        "cpu": 28.6,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 185
    },
    {
        "time": "2026-05-30T03:00:01Z",
        "cpu": 25.0,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 185
    },
    {
        "time": "2026-05-30T04:00:01Z",
        "cpu": 25.0,
        "cores": 6,
        "ram": 49.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 185
    },
    {
        "time": "2026-05-30T05:00:01Z",
        "cpu": 100.0,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 185
    },
    {
        "time": "2026-05-30T06:00:01Z",
        "cpu": 11.1,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 186
    },
    {
        "time": "2026-05-30T07:00:01Z",
        "cpu": 23.1,
        "cores": 6,
        "ram": 50.0,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 187
    },
    {
        "time": "2026-05-30T08:00:01Z",
        "cpu": 27.3,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 187
    },
    {
        "time": "2026-05-30T09:00:01Z",
        "cpu": 22.2,
        "cores": 6,
        "ram": 49.2,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 187
    },
    {
        "time": "2026-05-30T10:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 188
    },
    {
        "time": "2026-05-30T11:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.7,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 188
    },
    {
        "time": "2026-05-30T12:00:01Z",
        "cpu": 27.3,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 188
    },
    {
        "time": "2026-05-30T13:00:01Z",
        "cpu": 30.8,
        "cores": 6,
        "ram": 49.7,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 189
    },
    {
        "time": "2026-05-30T14:00:01Z",
        "cpu": 16.7,
        "cores": 6,
        "ram": 49.6,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 189
    },
    {
        "time": "2026-05-30T15:00:01Z",
        "cpu": 15.4,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 189
    },
    {
        "time": "2026-05-30T16:00:01Z",
        "cpu": 20.0,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 189
    },
    {
        "time": "2026-05-30T17:00:01Z",
        "cpu": 33.3,
        "cores": 6,
        "ram": 49.9,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-30T18:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-30T19:00:01Z",
        "cpu": 15.4,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-30T20:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-30T21:00:01Z",
        "cpu": 18.2,
        "cores": 6,
        "ram": 49.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-30T22:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 50.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-30T23:00:01Z",
        "cpu": 18.2,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T00:00:01Z",
        "cpu": 22.2,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T01:00:01Z",
        "cpu": 12.5,
        "cores": 6,
        "ram": 49.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T02:00:01Z",
        "cpu": 16.7,
        "cores": 6,
        "ram": 49.9,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T03:00:01Z",
        "cpu": 9.1,
        "cores": 6,
        "ram": 49.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T04:00:01Z",
        "cpu": 18.2,
        "cores": 6,
        "ram": 49.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T05:00:01Z",
        "cpu": 25.0,
        "cores": 6,
        "ram": 49.1,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T06:00:01Z",
        "cpu": 10.0,
        "cores": 6,
        "ram": 49.3,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T07:00:01Z",
        "cpu": 28.6,
        "cores": 6,
        "ram": 49.7,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T08:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.7,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T09:00:01Z",
        "cpu": 22.2,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T10:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.4,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T11:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.8,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T12:00:01Z",
        "cpu": 14.3,
        "cores": 6,
        "ram": 49.6,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 190
    },
    {
        "time": "2026-05-31T13:00:01Z",
        "cpu": 11.1,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 192
    },
    {
        "time": "2026-05-31T14:00:01Z",
        "cpu": 22.2,
        "cores": 6,
        "ram": 49.7,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 192
    },
    {
        "time": "2026-05-31T15:00:01Z",
        "cpu": 22.2,
        "cores": 6,
        "ram": 49.5,
        "ram_max": 7,
        "disk": 6,
        "disk_max": 237,
        "banned": 192
    }
];


// ─── Render ──────────────────────────────────────────────
function render(d) {
    // 1. Festplatten-Berechnung
    // Umrechnungsfaktor von GiB zu GB (~1.07374)
    const GIB_TO_GB = 1.07374;
    const maxDiskGB = Math.floor(d.disk_max * GIB_TO_GB);

    // Da d.disk bereits der Prozentwert ist (z.B. 5 = 5%):
    const diskPct = Math.round(d.disk);
    const diskUsedGB = ((diskPct / 100) * maxDiskGB).toFixed(1);

    // 2. CPU-Berechnung
    const cpuPct = Math.round(d.cpu);

    // 3. RAM-Berechnung
    const ramUsedGB = ((d.ram / 100) * d.ram_max).toFixed(1);

    // Timestamp formatieren
    const dt = new Date(d.time);
    const fmt = dt.toLocaleString('de-DE', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
    document.getElementById('ts').textContent = fmt;
    document.getElementById('footer-ts').textContent = 'LETZTE AKTUALISIERUNG: ' + fmt;

    // CPU Gauge
    setGauge('gauge-cpu-fill', 'gauge-cpu-text', cpuPct, colorByPct(cpuPct));
    document.getElementById('cpu-cores').textContent = (d.cores || 'N/V') + ' Kerne';

    // RAM Gauge
    document.getElementById('ram-abs').textContent = ramUsedGB + ' / ' + d.ram_max + ' GB';
    setGauge('gauge-ram-fill', 'gauge-ram-text', d.ram, '#a855f7');

    // Disk Gauge
    // Anzeige nutzt jetzt den umgerechneten Max-Wert (z.B. 254 GB statt 237 GiB)
    document.getElementById('disk-abs').textContent = diskUsedGB + ' / ' + maxDiskGB + ' GB';
    setGauge('gauge-disk-fill', 'gauge-disk-text', diskPct, 'var(--accent2)');

    // Banned
    document.getElementById('banned-val').textContent = d.banned;
}

function colorByPct(p) {
    if (p < 60) return 'var(--accent3)';
    if (p < 80) return 'var(--warn)';
    return 'var(--danger)';
}

function setGauge(fillId, textId, pct, color) {
    const arc = 198;
    const offset = arc - (arc * Math.min(pct, 100) / 100);
    const el = document.getElementById(fillId);
    el.style.strokeDashoffset = arc;
    el.style.stroke = color;
    requestAnimationFrame(() => requestAnimationFrame(() => {
        el.style.strokeDashoffset = offset;
    }));
    document.getElementById(textId).textContent = Math.round(pct) + '%';
    document.getElementById(textId).style.fill = color;
}

// ─── History Chart ────────────────────────────────────────
function toggleHistory() {
    historyOpen = !historyOpen;
    const sec = document.getElementById('history-section');
    const btn = document.getElementById('history-btn');
    if (historyOpen) {
        sec.classList.add('open');
        btn.textContent = 'Verlauf ausblenden';
        renderHistory();
    } else {
        sec.classList.remove('open');
        btn.textContent = 'Verlauf anzeigen';
    }
}

function renderHistory() {
    const canvas = document.getElementById('history-chart');
    const W = canvas.parentElement.offsetWidth - 48;
    canvas.width = W;
    canvas.height = 200;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, 200);

    if (history.length < 1) return;
    document.getElementById('hist-count').textContent = history.length + ' Einträge';

    const labels = history.map(d => {
        const dt = new Date(d.time);
        return dt.getHours().toString().padStart(2, '0') + ':' + dt.getMinutes().toString().padStart(2, '0');
    });

    const datasets = [{
            key: 'cpu',
            color: '#00e5ff',
            label: 'CPU %'
        },
        {
            key: 'ram',
            color: '#a855f7',
            label: 'RAM %'
        },
    ];

    const PAD = {
        t: 20,
        r: 56,
        b: 36,
        l: 40
    };
    const gW = W - PAD.l - PAD.r;
    const gH = 200 - PAD.t - PAD.b;

    // Banned IPs – rechte Achse
    const bannedVals = history.map(d => d.banned ?? 0);
    const bannedMax = Math.max(...bannedVals, 1);
    // Schöne runde Obergrenze (nächste 5er / 10er Stufe)
    const bannedAxisMax = bannedMax <= 5 ? 5 : Math.ceil(bannedMax / 5) * 5;

    // Grid lines + linke Y-Achse (%)
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = PAD.t + (gH / 4) * i;
        ctx.beginPath();
        ctx.moveTo(PAD.l, y);
        ctx.lineTo(PAD.l + gW, y);
        ctx.stroke();
        // Links: %
        ctx.fillStyle = 'rgba(100,140,160,0.6)';
        ctx.font = '10px Share Tech Mono';
        ctx.textAlign = 'right';
        ctx.fillText((100 - i * 25) + '%', PAD.l - 6, y + 4);
        // Rechts: Banned-Achse
        const bannedTick = Math.round(bannedAxisMax - (i / 4) * bannedAxisMax);
        ctx.fillStyle = 'rgba(255,45,85,0.55)';
        ctx.textAlign = 'left';
        ctx.fillText(bannedTick, PAD.l + gW + 6, y + 4);
    }

    // X labels
    ctx.fillStyle = 'rgba(100,140,160,0.6)';
    ctx.font = '10px Share Tech Mono';
    ctx.textAlign = 'center';
    const step = Math.max(1, Math.floor(labels.length / 8));
    labels.forEach((lbl, i) => {
        if (i % step === 0) {
            const x = PAD.l + (i / Math.max(labels.length - 1, 1)) * gW;
            ctx.fillText(lbl, x, 200 - 8);
        }
    });

    // Lines (CPU + RAM – linke Achse)
    datasets.forEach(ds => {
        const vals = history.map(d => d[ds.key]);
        if (vals.length < 1) return;
        const pts = vals.map((v, i) => ({
            x: PAD.l + (i / Math.max(vals.length - 1, 1)) * gW,
            y: PAD.t + gH - (Math.min(v, 100) / 100) * gH
        }));

        // Area
        const grad = ctx.createLinearGradient(0, PAD.t, 0, PAD.t + gH);
        grad.addColorStop(0, ds.color + '30');
        grad.addColorStop(1, ds.color + '00');
        ctx.beginPath();
        ctx.moveTo(pts[0].x, PAD.t + gH);
        pts.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.lineTo(pts[pts.length - 1].x, PAD.t + gH);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Line
        ctx.beginPath();
        pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
        ctx.strokeStyle = ds.color;
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Dots
        if (vals.length <= 24) {
            pts.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = ds.color;
                ctx.fill();
            });
        }
    });

    // Banned IPs – Linie (rechte Achse)
    if (bannedVals.length > 0) {
        const bColor = '#ff2d55';
        const bPts = bannedVals.map((v, i) => ({
            x: PAD.l + (i / Math.max(bannedVals.length - 1, 1)) * gW,
            y: PAD.t + gH - (v / bannedAxisMax) * gH
        }));

        // Area
        const bGrad = ctx.createLinearGradient(0, PAD.t, 0, PAD.t + gH);
        bGrad.addColorStop(0, bColor + '28');
        bGrad.addColorStop(1, bColor + '00');
        ctx.beginPath();
        ctx.moveTo(bPts[0].x, PAD.t + gH);
        bPts.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.lineTo(bPts[bPts.length - 1].x, PAD.t + gH);
        ctx.closePath();
        ctx.fillStyle = bGrad;
        ctx.fill();

        // Line
        ctx.beginPath();
        bPts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
        ctx.strokeStyle = bColor;
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';
        ctx.setLineDash([]);
        ctx.stroke();

        // Dots
        if (bannedVals.length <= 24) {
            bPts.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = bColor;
                ctx.fill();
            });
        }
    }

    // Legend
    const allLegend = [...datasets, {
        key: 'banned',
        color: '#ff2d55',
        label: 'GESPERRTE IPs'
    }];
    let lx = PAD.l;
    allLegend.forEach(ds => {
        ctx.fillStyle = ds.color;
        ctx.fillRect(lx, 4, 16, 3);
        ctx.fillStyle = 'rgba(200,220,232,0.7)';
        ctx.font = '10px Share Tech Mono';
        ctx.textAlign = 'left';
        ctx.fillText(ds.label, lx + 20, 9);
        lx += ds.label.length > 6 ? 100 : 80;
    });
}

// ─── Background Refresh ──────────────────────────────────
function resetCountdown() {
    clearInterval(countdownTimer);
    countdownTimer = setInterval(() => {
        loadData();
    }, 3600000); // 1 Stunde in Millisekunden
}

// ─── Init ─────────────────────────────────────────────────
loadData();
window.addEventListener('resize', () => {
    if (historyOpen) renderHistory();
});