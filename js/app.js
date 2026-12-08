/* Rakit PC Simulator - versi web */
(function () {
  "use strict";

  const STORAGE_SAVED = "rakitpc.saved.v1";
  const STORAGE_CURRENT = "rakitpc.current.v1";

  // Urutan & aksen warna tiap kategori (sama dengan versi Android)
  const CATEGORIES = [
    { key: "cpu",  label: "1. Processor (CPU)",     accent: "var(--cyan)" },
    { key: "mobo", label: "2. Motherboard",         accent: "var(--purple)" },
    { key: "gpu",  label: "3. Kartu Grafis (GPU)",  accent: "var(--pink)" },
    { key: "ram",  label: "4. Memori (RAM)",        accent: "var(--yellow)" },
    { key: "ssd",  label: "5. Penyimpanan (SSD)",   accent: "var(--green)" },
    { key: "psu",  label: "6. Power Supply (PSU)",  accent: "var(--blue)" },
    { key: "case", label: "7. Casing PC",           accent: "var(--cyan)" }
  ];

  const $ = (id) => document.getElementById(id);
  const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
  const fmt = (n) => rupiah.format(n).replace(/\s/g, "");

  // ---------- state ----------
  const firstIds = () => Object.fromEntries(CATEGORIES.map((c) => [c.key, PC_DATA[c.key][0].id]));
  let current = loadCurrent();

  function loadCurrent() {
    const base = firstIds();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_CURRENT) || "null");
      if (raw) CATEGORIES.forEach((c) => { if (PC_DATA[c.key].some((i) => i.id === raw[c.key])) base[c.key] = raw[c.key]; });
    } catch (e) { /* abaikan */ }
    return base;
  }
  function saveCurrent() {
    try { localStorage.setItem(STORAGE_CURRENT, JSON.stringify(current)); } catch (e) { /* abaikan */ }
  }

  const item = (key, id) => PC_DATA[key].find((i) => i.id === id) || PC_DATA[key][0];
  const resolve = (build) => CATEGORIES.map((c) => item(c.key, build[c.key]));
  const sameBuild = (a, b) => CATEGORIES.every((c) => a[c.key] === b[c.key]);
  const pick = (p) => Object.fromEntries(CATEGORIES.map((c) => [c.key, p[c.key]]));

  function labelFor(build) {
    if (sameBuild(build, PRESETS.biasa)) return PRESETS.biasa.label;
    if (sameBuild(build, PRESETS.luarBiasa)) return PRESETS.luarBiasa.label;
    return "Kustom";
  }
  const accentFor = (tipe) => tipe === "Spek Biasa" ? "var(--cyan)" : tipe === "Spek Luar Biasa" ? "var(--pink)" : "var(--yellow)";

  function totals(build) {
    const [cpu, mobo, gpu, ram, ssd, psu, casing] = resolve(build);
    return {
      harga: [cpu, mobo, gpu, ram, ssd, psu, casing].reduce((s, i) => s + i.price, 0),
      watt: cpu.watt + mobo.watt + gpu.watt + ram.watt + ssd.watt,
      kapasitas: psu.watt,
      parts: { cpu, mobo, gpu, ram, ssd, psu, casing }
    };
  }

  // Aturan kompatibilitas (sama dengan versi Android)
  function masalah(build) {
    const { watt, kapasitas, parts } = totals(build);
    const [moboSocket = "", moboRam = ""] = parts.mobo.socketOrType.split("|");
    const list = [];
    if (parts.cpu.socketOrType !== moboSocket)
      list.push(`• Socket CPU (${parts.cpu.socketOrType}) tidak cocok dengan Motherboard (${moboSocket}).`);
    if (parts.ram.socketOrType !== moboRam)
      list.push(`• Tipe RAM (${parts.ram.socketOrType}) tidak didukung Motherboard (${moboRam}).`);
    if (parts.mobo.formFactor === "ATX" && parts.casing.formFactor === "mATX")
      list.push("• Motherboard ATX terlalu besar untuk Casing mATX.");
    if (watt + 100 > kapasitas)
      list.push(`• Daya PSU (${kapasitas}W) kurang aman untuk beban ${watt}W (disarankan minimal ${watt + 150}W).`);
    return list;
  }

  // ---------- render: rakit ----------
  function buildSelectors() {
    const host = $("selectors");
    host.textContent = "";
    CATEGORIES.forEach((c) => {
      const wrap = document.createElement("div");
      wrap.className = "selector";
      wrap.style.setProperty("--accent", c.accent);
      const label = document.createElement("label");
      label.htmlFor = "sel-" + c.key;
      label.textContent = c.label;
      label.style.color = c.accent;
      const select = document.createElement("select");
      select.id = "sel-" + c.key;
      PC_DATA[c.key].forEach((i) => {
        const o = document.createElement("option");
        o.value = i.id;
        o.textContent = `${i.name} (${fmt(i.price)})`;
        select.appendChild(o);
      });
      select.addEventListener("change", () => { current[c.key] = select.value; render(); });
      wrap.append(label, select);
      host.appendChild(wrap);
    });
  }

  function render() {
    const t = totals(current);
    $("totalHarga").textContent = `Total: ${fmt(t.harga)}`;
    $("totalDaya").textContent = `Estimasi Beban Daya: ${t.watt}W / Kapasitas PSU: ${t.kapasitas}W`;
    const m = masalah(current);
    const status = $("status");
    status.className = "status " + (m.length ? "bad" : "ok");
    status.textContent = m.length
      ? "⚠ PERINGATAN KOMPATIBILITAS:\n" + m.join("\n")
      : "✓ KOMPATIBEL: Semua komponen cocok dan siap dirakit!";
    CATEGORIES.forEach((c) => { $("sel-" + c.key).value = current[c.key]; });
    saveCurrent();
  }

  function applyBuild(build) {
    CATEGORIES.forEach((c) => { current[c.key] = item(c.key, build[c.key]).id; });
    render();
  }

  // ---------- database (localStorage) ----------
  function readSaved() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_SAVED) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }
  function writeSaved(list) {
    try { localStorage.setItem(STORAGE_SAVED, JSON.stringify(list)); return true; }
    catch (e) { toast("Gagal menyimpan: penyimpanan browser tidak tersedia."); return false; }
  }

  function simpan() {
    const build = { ...current };
    const tipe = labelFor(build);
    const nama = $("namaRakitan").value.trim() || `Rakitan ${tipe}`;
    const t = totals(build);
    const list = readSaved();
    list.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      nama, tipe, build,
      totalHarga: t.harga, totalWatt: t.watt, dibuat: Date.now()
    });
    if (writeSaved(list)) {
      $("namaRakitan").value = "";
      renderSaved();
      toast(`Rakitan "${nama}" tersimpan`);
    }
  }

  function renderSaved() {
    const list = readSaved();
    $("savedCount").textContent = list.length;
    const host = $("savedList");
    host.textContent = "";
    if (!list.length) {
      const p = document.createElement("p");
      p.className = "empty";
      p.textContent = 'Belum ada rakitan tersimpan. Buat rakitan di tab "Rakit PC" lalu tekan Simpan.';
      host.appendChild(p);
      return;
    }
    const dateFmt = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" });
    list.forEach((s) => {
      const card = document.createElement("article");
      card.className = "card saved";
      card.style.setProperty("--accent", accentFor(s.tipe));

      const head = document.createElement("div");
      head.className = "saved-head";
      const h = document.createElement("h3");
      h.className = "saved-name";
      h.textContent = s.nama;
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = s.tipe;
      head.append(h, badge);

      const date = document.createElement("div");
      date.className = "date";
      date.textContent = dateFmt.format(new Date(s.dibuat));

      const ul = document.createElement("ul");
      resolve(s.build).forEach((i) => {
        const li = document.createElement("li");
        li.textContent = `${i.category}: ${i.name}`;
        ul.appendChild(li);
      });

      const total = document.createElement("div");
      total.className = "saved-total";
      total.textContent = `Total: ${fmt(s.totalHarga)}  •  Beban ${s.totalWatt}W`;

      const row = document.createElement("div");
      row.className = "row";
      const muat = button("Muat", "btn btn-purple btn-small", () => {
        applyBuild(s.build);
        switchTab("rakit");
        toast(`Rakitan "${s.nama}" dimuat`);
      });
      const hapus = button("Hapus", "btn btn-red btn-small", () => {
        if (!confirm(`Hapus rakitan "${s.nama}"?`)) return;
        writeSaved(readSaved().filter((x) => x.id !== s.id));
        renderSaved();
      });
      row.append(muat, hapus);

      card.append(head, date, ul, total, row);
      host.appendChild(card);
    });
  }

  function button(text, cls, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.textContent = text;
    b.addEventListener("click", onClick);
    return b;
  }

  // ---------- perawatan ----------
  function renderCare() {
    const host = $("careList");
    CARE_GUIDE.forEach((g) => {
      const card = document.createElement("article");
      card.className = "card care";
      const h = document.createElement("h3");
      h.textContent = `${g.stepNumber}. ${g.title}`;
      const iv = document.createElement("div");
      iv.className = "interval";
      iv.textContent = `Jadwal: ${g.interval}`;
      const tools = document.createElement("div");
      tools.className = "tools";
      tools.textContent = `Alat: ${g.tools}`;
      const ol = document.createElement("ol");
      g.steps.forEach((s) => { const li = document.createElement("li"); li.textContent = s; ol.appendChild(li); });
      const w = document.createElement("div");
      w.className = "warning";
      w.textContent = `⚠ Catatan: ${g.warning}`;
      card.append(h, iv, tools, ol, w);
      host.appendChild(card);
    });
  }

  // ---------- tabs, salin, toast ----------
  function switchTab(name) {
    document.querySelectorAll(".tab").forEach((t) => {
      const on = t.dataset.tab === name;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on);
    });
    ["rakit", "tersimpan", "perawatan"].forEach((n) => { $("tab-" + n).hidden = n !== name; });
    if (name === "tersimpan") renderSaved();
  }

  async function salin() {
    const t = totals(current);
    const p = t.parts;
    const teks = [
      "=== RAKITAN PC SAYA ===",
      `• CPU: ${p.cpu.name}`, `• Motherboard: ${p.mobo.name}`, `• GPU: ${p.gpu.name}`,
      `• RAM: ${p.ram.name}`, `• SSD: ${p.ssd.name}`, `• PSU: ${p.psu.name}`, `• Casing: ${p.casing.name}`,
      `Total: ${fmt(t.harga)}`
    ].join("\n");
    try {
      await navigator.clipboard.writeText(teks);
      toast("Spesifikasi berhasil disalin!");
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = teks; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Spesifikasi berhasil disalin!"); }
      catch (err) { toast("Tidak bisa menyalin otomatis."); }
      ta.remove();
    }
  }

  let toastTimer;
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  // ---------- init ----------
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
  $("presetBiasa").addEventListener("click", () => { applyBuild(pick(PRESETS.biasa)); toast("Paket Spek Biasa dipilih"); });
  $("presetLuar").addEventListener("click", () => { applyBuild(pick(PRESETS.luarBiasa)); toast("Paket Spek Luar Biasa dipilih"); });
  $("btnSimpan").addEventListener("click", simpan);
  $("btnSalin").addEventListener("click", salin);
  $("priceBiasa").textContent = fmt(totals(pick(PRESETS.biasa)).harga);
  $("priceLuar").textContent = fmt(totals(pick(PRESETS.luarBiasa)).harga);

  buildSelectors();
  renderCare();
  render();
  renderSaved();
})();
