let data = JSON.parse(localStorage.getItem("tabungan")) || [];
const list = document.getElementById("list");
const target = document.getElementById("target");
const nama = document.getElementById("nama");

/* DARK MODE */
darkToggle.onclick=()=>{
    document.body.classList.toggle("dark");
    localStorage.setItem("dark",document.body.classList.contains("dark"));
}
if(localStorage.getItem("dark")=="true")document.body.classList.add("dark");

/* FORMAT ANGKA */
function formatAngka(n){
    return new Intl.NumberFormat("id-ID").format(n);
}
function angka(str){
    return Number(str.replace(/\./g,""));
}
target.oninput=()=>target.value=formatAngka(angka(target.value||"0"));

/* MODAL */
function buka(judul,isi){
    modalTitle.innerText=judul;
    modalBody.innerHTML=isi;
    modal.classList.remove("hidden");
}
function tutup(){modal.classList.add("hidden")}

/* SIMPAN */
function simpan(){
    if(!nama.value||!target.value)return alert("Lengkapi data");
    data.push({
        nama:nama.value,
        target:angka(target.value),
        saldo:0,
        histori:[]
    });
    localStorage.setItem("tabungan",JSON.stringify(data));
    nama.value=""; target.value="";
    tampil();
}

/* SETOR */
function setor(i){
    if(data[i].saldo>=data[i].target){
        return alert("Target sudah tercapai 🎉");
    }
    buka("Setor Tabungan",`
        <input id="nominal" placeholder="Nominal setor">
        <button class="setor" style="width:100%" onclick="simpanSetor(${i})">Simpan</button>
        <button style="width:100%;margin-top:8px" onclick="tutup()">Batal</button>
    `);
    nominal.oninput=()=>nominal.value=formatAngka(angka(nominal.value||"0"));
}
function simpanSetor(i){
    const n=angka(nominal.value||"0");
    const sisa=data[i].target-data[i].saldo;
    if(n<=0)return alert("Nominal tidak valid");
    if(n>sisa)return alert("Melebihi sisa target");
    data[i].saldo+=n;
    data[i].histori.push({j:n,t:new Date().toLocaleString("id-ID")});
    localStorage.setItem("tabungan",JSON.stringify(data));
    tutup(); tampil();
}

/* HISTORI */
function histori(i){
    buka("Histori Setoran",
        (data[i].histori.length
        ? data[i].histori.map(h=>`
            <p><b>Rp ${formatAngka(h.j)}</b><br><small>${h.t}</small></p>
          `).join("")
        : "<p>Belum ada histori</p>")
        + `<button style="width:100%;margin-top:10px" onclick="tutup()">Tutup</button>`
    );
}

/* DELETE */
function hapus(i){
    buka("Hapus Tabungan",`
        <div class="delete-box">
            <div class="delete-icon">🗑️</div>
            <p>Hapus <b>${data[i].nama}</b>?</p>
            <div class="delete-actions">
                <button class="btn-cancel" onclick="tutup()">Batal</button>
                <button class="btn-delete" onclick="confirmHapus(${i})">Hapus</button>
            </div>
        </div>
    `);
}
function confirmHapus(i){
    data.splice(i,1);
    localStorage.setItem("tabungan",JSON.stringify(data));
    tutup(); tampil();
}

/* RENDER */
function tampil(){
    list.innerHTML="";
    data.forEach((t,i)=>{
        const p=Math.min(t.saldo/t.target*100,100);
        list.innerHTML+=`
        <div class="tabungan">
            <b>${t.nama}</b><br>
            Rp ${formatAngka(t.saldo)} / Rp ${formatAngka(t.target)}
            <div class="progress">
                <div class="progress-bar" style="width:${p}%"></div>
            </div>
            <small>${p.toFixed(0)}%</small>
            <div class="actions">
                <button class="setor ${t.saldo>=t.target?'disabled':''}" onclick="setor(${i})">Setor</button>
                <button class="histori" onclick="histori(${i})">Histori</button>
                <button class="delete" onclick="hapus(${i})">Hapus</button>
            </div>
        </div>`;
    });
}
tampil();