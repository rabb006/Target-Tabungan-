let tabungan = JSON.parse(localStorage.getItem("tabungan")) || [];

const list = document.getElementById("listTabungan");
const darkToggle = document.getElementById("darkToggle");

darkToggle.onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("dark", document.body.classList.contains("dark"));
};

if (localStorage.getItem("dark") === "true") {
    document.body.classList.add("dark");
}

function simpanTabungan() {
    const nama = document.getElementById("nama").value;
    const target = document.getElementById("target").value;

    if (!nama || !target) return alert("Lengkapi data!");

    tabungan.push({
        nama,
        target: parseInt(target),
        saldo: 0,
        histori: []
    });

    localStorage.setItem("tabungan", JSON.stringify(tabungan));
    tampilkan();
}

function setor(index) {
    const nominal = prompt("Masukkan jumlah setor:");
    if (!nominal) return;

    tabungan[index].saldo += parseInt(nominal);
    tabungan[index].histori.push({
        jumlah: parseInt(nominal),
        tanggal: new Date().toLocaleDateString()
    });

    localStorage.setItem("tabungan", JSON.stringify(tabungan));
    tampilkan();
}

function tampilkan() {
    list.innerHTML = "";

    tabungan.forEach((t, i) => {
        const persen = Math.min((t.saldo / t.target) * 100, 100);

        list.innerHTML += `
        <div class="tabungan">
            <strong>${t.nama}</strong><br>
            Rp ${t.saldo.toLocaleString()} / Rp ${t.target.toLocaleString()}
            <div class="progress">
                <div class="progress-bar" style="width:${persen}%"></div>
            </div>
            <small>${persen.toFixed(0)}%</small>

            <div class="actions">
                <button onclick="setor(${i})">Setor</button>
                <button onclick="alert('${t.histori.map(h=>h.tanggal+' : Rp '+h.jumlah).join('\\n') || 'Belum ada histori'}')">
                    Histori
                </button>
            </div>
        </div>
        `;
    });
}

tampilkan();