/* SQL Query Sandbox & 1NF-3NF Relational Normalization Workbench */
(function () {
  "use strict";

  // 1. Preloaded 3NF Relational Dataset (Academic Information System Case Study)
  const DB = {
    mahasiswa: {
      label: "mahasiswa",
      pk: "nim",
      fks: {},
      columns: [
        { name: "nim", type: "VARCHAR(12)", key: "PK", desc: "Nomor Induk Mahasiswa" },
        { name: "nama", type: "VARCHAR(60)", key: "", desc: "Nama lengkap mahasiswa" },
        { name: "prodi", type: "VARCHAR(40)", key: "", desc: "Program studi" },
        { name: "angkatan", type: "INT", key: "", desc: "Tahun masuk" },
        { name: "kota_asal", type: "VARCHAR(30)", key: "", desc: "Kota domisili asal" },
        { name: "ipk", type: "DECIMAL(3,2)", key: "", desc: "Indeks Prestasi Kumulatif" }
      ],
      rows: [
        { nim: "A12.2023.07001", nama: "Raka Pratama", prodi: "Sistem Informasi", angkatan: 2023, kota_asal: "Semarang", ipk: 3.82 },
        { nim: "A12.2023.07002", nama: "Nadia Kusuma", prodi: "Sistem Informasi", angkatan: 2023, kota_asal: "Yogyakarta", ipk: 3.91 },
        { nim: "A12.2023.07003", nama: "Dimas Wijaya", prodi: "Teknik Informatika", angkatan: 2023, kota_asal: "Surabaya", ipk: 3.45 },
        { nim: "A12.2023.07004", nama: "Siti Rahmawati", prodi: "Sistem Informasi", angkatan: 2024, kota_asal: "Semarang", ipk: 3.76 },
        { nim: "A12.2024.07005", nama: "Bima Nugroho", prodi: "Sistem Informasi", angkatan: 2024, kota_asal: "Solo", ipk: 3.64 },
        { nim: "A12.2024.07006", nama: "Alya Putri", prodi: "Teknik Informatika", angkatan: 2024, kota_asal: "Bandung", ipk: 3.88 },
        { nim: "A12.2022.07007", nama: "Fajar Santoso", prodi: "Manajemen Bisnis", angkatan: 2022, kota_asal: "Semarang", ipk: 3.29 },
        { nim: "A12.2022.07008", nama: "Tari Wulandari", prodi: "Sistem Informasi", angkatan: 2022, kota_asal: "Kudus", ipk: 3.94 },
        { nim: "A12.2023.07009", nama: "Ilham Saputra", prodi: "Akuntansi", angkatan: 2023, kota_asal: "Jakarta", ipk: 3.55 },
        { nim: "A12.2024.07010", nama: "Cinta Permata", prodi: "Sistem Informasi", angkatan: 2024, kota_asal: "Malang", ipk: 3.79 }
      ]
    },
    mata_kuliah: {
      label: "mata_kuliah",
      pk: "kode_mk",
      fks: {},
      columns: [
        { name: "kode_mk", type: "VARCHAR(10)", key: "PK", desc: "Kode unik mata kuliah" },
        { name: "nama_mk", type: "VARCHAR(60)", key: "", desc: "Nama mata kuliah" },
        { name: "sks", type: "INT", key: "", desc: "Bobot satuan kredit semester" },
        { name: "semester", type: "INT", key: "", desc: "Semester kurikulum" },
        { name: "dosen_pengampu", type: "VARCHAR(50)", key: "", desc: "Dosen penanggung jawab" },
        { name: "biaya_lab", type: "INT", key: "", desc: "Biaya praktikum (IDR)" }
      ],
      rows: [
        { kode_mk: "SI201", nama_mk: "Sistem Basis Data", sks: 4, semester: 3, dosen_pengampu: "Dr. Hendra Gunawan", biaya_lab: 150000 },
        { kode_mk: "SI204", nama_mk: "Analisis Proses Bisnis", sks: 3, semester: 3, dosen_pengampu: "Dewi Anggraini, M.Kom", biaya_lab: 75000 },
        { kode_mk: "SI301", nama_mk: "Sistem Informasi Akuntansi", sks: 3, semester: 5, dosen_pengampu: "Budi Hartono, M.Ak", biaya_lab: 100000 },
        { kode_mk: "SI305", nama_mk: "Enterprise Resource Planning", sks: 3, semester: 5, dosen_pengampu: "Dr. Hendra Gunawan", biaya_lab: 175000 },
        { kode_mk: "TI202", nama_mk: "Algoritma & Struktur Data", sks: 4, semester: 2, dosen_pengampu: "Rizal Maulana, M.Cs", biaya_lab: 125000 },
        { kode_mk: "MB104", nama_mk: "Manajemen Ritel & POS", sks: 2, semester: 2, dosen_pengampu: "Sari Indah, M.M", biaya_lab: 50000 }
      ]
    },
    krs_nilai: {
      label: "krs_nilai",
      pk: "id_krs",
      fks: { nim: "mahasiswa.nim", kode_mk: "mata_kuliah.kode_mk" },
      columns: [
        { name: "id_krs", type: "INT", key: "PK", desc: "ID transaksi KRS" },
        { name: "nim", type: "VARCHAR(12)", key: "FK", desc: "Referensi mahasiswa.nim" },
        { name: "kode_mk", type: "VARCHAR(10)", key: "FK", desc: "Referensi mata_kuliah.kode_mk" },
        { name: "tahun_ajar", type: "VARCHAR(10)", key: "", desc: "Periode akademik" },
        { name: "nilai_angka", type: "INT", key: "", desc: "Skor numerik 0 hingga 100" },
        { name: "nilai_huruf", type: "CHAR(2)", key: "", desc: "Mutu huruf (A/AB/B/BC/C)" }
      ],
      rows: [
        { id_krs: 101, nim: "A12.2023.07001", kode_mk: "SI201", tahun_ajar: "2025/1", nilai_angka: 92, nilai_huruf: "A" },
        { id_krs: 102, nim: "A12.2023.07001", kode_mk: "SI204", tahun_ajar: "2025/1", nilai_angka: 86, nilai_huruf: "A" },
        { id_krs: 103, nim: "A12.2023.07001", kode_mk: "SI301", tahun_ajar: "2025/1", nilai_angka: 84, nilai_huruf: "AB" },
        { id_krs: 104, nim: "A12.2023.07002", kode_mk: "SI201", tahun_ajar: "2025/1", nilai_angka: 95, nilai_huruf: "A" },
        { id_krs: 105, nim: "A12.2023.07002", kode_mk: "SI305", tahun_ajar: "2025/1", nilai_angka: 90, nilai_huruf: "A" },
        { id_krs: 106, nim: "A12.2023.07003", kode_mk: "SI201", tahun_ajar: "2025/1", nilai_angka: 78, nilai_huruf: "B" },
        { id_krs: 107, nim: "A12.2023.07003", kode_mk: "TI202", tahun_ajar: "2025/1", nilai_angka: 88, nilai_huruf: "A" },
        { id_krs: 108, nim: "A12.2023.07004", kode_mk: "SI201", tahun_ajar: "2025/1", nilai_angka: 87, nilai_huruf: "A" },
        { id_krs: 109, nim: "A12.2023.07004", kode_mk: "SI204", tahun_ajar: "2025/1", nilai_angka: 81, nilai_huruf: "AB" },
        { id_krs: 110, nim: "A12.2024.07005", kode_mk: "SI201", tahun_ajar: "2025/1", nilai_angka: 76, nilai_huruf: "B" },
        { id_krs: 111, nim: "A12.2024.07005", kode_mk: "MB104", tahun_ajar: "2025/1", nilai_angka: 83, nilai_huruf: "AB" },
        { id_krs: 112, nim: "A12.2024.07006", kode_mk: "TI202", tahun_ajar: "2025/1", nilai_angka: 93, nilai_huruf: "A" },
        { id_krs: 113, nim: "A12.2024.07006", kode_mk: "SI201", tahun_ajar: "2025/1", nilai_angka: 89, nilai_huruf: "A" },
        { id_krs: 114, nim: "A12.2022.07007", kode_mk: "MB104", tahun_ajar: "2025/1", nilai_angka: 74, nilai_huruf: "B" },
        { id_krs: 115, nim: "A12.2022.07007", kode_mk: "SI301", tahun_ajar: "2025/1", nilai_angka: 69, nilai_huruf: "BC" },
        { id_krs: 116, nim: "A12.2022.07008", kode_mk: "SI305", tahun_ajar: "2025/1", nilai_angka: 96, nilai_huruf: "A" },
        { id_krs: 117, nim: "A12.2022.07008", kode_mk: "SI301", tahun_ajar: "2025/1", nilai_angka: 91, nilai_huruf: "A" },
        { id_krs: 118, nim: "A12.2023.07009", kode_mk: "SI301", tahun_ajar: "2025/1", nilai_angka: 85, nilai_huruf: "A" },
        { id_krs: 119, nim: "A12.2024.07010", kode_mk: "SI201", tahun_ajar: "2025/1", nilai_angka: 88, nilai_huruf: "A" },
        { id_krs: 120, nim: "A12.2024.07010", kode_mk: "SI204", tahun_ajar: "2025/1", nilai_angka: 82, nilai_huruf: "AB" }
      ]
    }
  };

  const PRESETS = [
    {
      id: "join-transkrip",
      label: "Transkrip KRS (3-Table JOIN)",
      sql: `SELECT m.nim, m.nama, m.prodi, mk.nama_mk, mk.sks, k.nilai_angka, k.nilai_huruf
FROM krs_nilai k
INNER JOIN mahasiswa m ON k.nim = m.nim
INNER JOIN mata_kuliah mk ON k.kode_mk = mk.kode_mk
WHERE k.nilai_angka >= 85
ORDER BY k.nilai_angka DESC
LIMIT 10;`
    },
    {
      id: "agg-prodi",
      label: "Rata-rata IPK per Prodi",
      sql: `SELECT prodi, COUNT(*) AS jumlah_mhs, AVG(ipk) AS rata_ipk, MAX(ipk) AS ipk_tertinggi
FROM mahasiswa
GROUP BY prodi
ORDER BY rata_ipk DESC;`
    },
    {
      id: "agg-mk",
      label: "Performa & Biaya Lab MK",
      sql: `SELECT mk.kode_mk, mk.nama_mk, COUNT(k.id_krs) AS peserta, AVG(k.nilai_angka) AS rata_nilai, SUM(mk.biaya_lab) AS total_biaya_lab
FROM mata_kuliah mk
LEFT JOIN krs_nilai k ON mk.kode_mk = k.kode_mk
GROUP BY mk.kode_mk, mk.nama_mk
ORDER BY peserta DESC;`
    },
    {
      id: "filter-like",
      label: "Filter LIKE & AND/OR",
      sql: `SELECT nim, nama, prodi, kota_asal, ipk
FROM mahasiswa
WHERE prodi = 'Sistem Informasi' AND (kota_asal = 'Semarang' OR ipk >= 3.85)
ORDER BY ipk DESC;`
    },
    {
      id: "left-join-check",
      label: "Total SKS Mahasiswa",
      sql: `SELECT m.nim, m.nama, COUNT(k.id_krs) AS jumlah_mk, SUM(mk.sks) AS total_sks, AVG(k.nilai_angka) AS rata_skor
FROM mahasiswa m
LEFT JOIN krs_nilai k ON m.nim = k.nim
LEFT JOIN mata_kuliah mk ON k.kode_mk = mk.kode_mk
GROUP BY m.nim, m.nama
ORDER BY total_sks DESC;`
    }
  ];

  // 2. Deterministic Client-Side SQL Engine
  function tokenizeSQL(sql) {
    const cleaned = sql
      .replace(/--[^\n]*/g, " ")
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .trim()
      .replace(/;+$/, "");
    const tokens = [];
    let i = 0;
    while (i < cleaned.length) {
      const ch = cleaned[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }
      if (ch === "'" || ch === '"') {
        const quote = ch;
        let val = "";
        i++;
        while (i < cleaned.length) {
          if (cleaned[i] === quote && cleaned[i + 1] === quote) {
            val += quote;
            i += 2;
          } else if (cleaned[i] === quote) {
            i++;
            break;
          } else {
            val += cleaned[i++];
          }
        }
        tokens.push({ type: "STRING", value: val });
        continue;
      }
      const two = cleaned.slice(i, i + 2);
      if (two === "!=" || two === "<>" || two === ">=" || two === "<=") {
        tokens.push({ type: "OP", value: two });
        i += 2;
        continue;
      }
      if ("(),*=<>+".includes(ch)) {
        tokens.push({ type: ch === "=" || ch === "<" || ch === ">" ? "OP" : "PUNCT", value: ch });
        i++;
        continue;
      }
      if (/[0-9]/.test(ch)) {
        let num = "";
        while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
          num += cleaned[i++];
        }
        tokens.push({ type: "NUMBER", value: Number(num) });
        continue;
      }
      if (/[A-Za-z_.]/.test(ch)) {
        let ident = "";
        while (i < cleaned.length && /[A-Za-z0-9_.]/.test(cleaned[i])) {
          ident += cleaned[i++];
        }
        tokens.push({ type: "IDENT", value: ident });
        continue;
      }
      throw new Error(`Karakter tidak dikenali di sekitar '${ch}'.`);
    }
    return tokens;
  }

  function isKw(tok, word) {
    return tok && tok.type === "IDENT" && tok.value.toUpperCase() === word;
  }

  function splitByTopLevelComma(tokens) {
    const parts = [];
    let depth = 0;
    let cur = [];
    for (const t of tokens) {
      if (t.value === "(") depth++;
      if (t.value === ")") depth--;
      if (t.value === "," && depth === 0) {
        parts.push(cur);
        cur = [];
      } else {
        cur.push(t);
      }
    }
    if (cur.length) parts.push(cur);
    return parts;
  }

  function parseSelect(tokens) {
    let pos = 0;
    if (!isKw(tokens[pos], "SELECT")) {
      throw new Error("Kueri harus diawali dengan klausa SELECT.");
    }
    pos++;

    const clauseStop = (t) =>
      isKw(t, "FROM") ||
      isKw(t, "WHERE") ||
      isKw(t, "GROUP") ||
      isKw(t, "ORDER") ||
      isKw(t, "LIMIT");

    const selectTokens = [];
    let depth = 0;
    while (pos < tokens.length) {
      const t = tokens[pos];
      if (t.value === "(") depth++;
      if (t.value === ")") depth--;
      if (depth === 0 && isKw(t, "FROM")) break;
      selectTokens.push(t);
      pos++;
    }
    if (selectTokens.length === 0) throw new Error("Daftar kolom pada SELECT tidak boleh kosong.");
    if (pos >= tokens.length || !isKw(tokens[pos], "FROM")) {
      throw new Error("Klausa FROM wajib disertakan.");
    }
    pos++;

    if (pos >= tokens.length || tokens[pos].type !== "IDENT") {
      throw new Error("Nama tabel setelah FROM tidak valid.");
    }
    const baseTable = tokens[pos++].value.toLowerCase();
    let baseAlias = baseTable;
    if (pos < tokens.length && isKw(tokens[pos], "AS")) pos++;
    if (
      pos < tokens.length &&
      tokens[pos].type === "IDENT" &&
      !isKw(tokens[pos], "INNER") &&
      !isKw(tokens[pos], "LEFT") &&
      !isKw(tokens[pos], "JOIN") &&
      !clauseStop(tokens[pos])
    ) {
      baseAlias = tokens[pos++].value.toLowerCase();
    }

    const joins = [];
    while (
      pos < tokens.length &&
      (isKw(tokens[pos], "INNER") || isKw(tokens[pos], "LEFT") || isKw(tokens[pos], "JOIN"))
    ) {
      let joinType = "INNER";
      if (isKw(tokens[pos], "LEFT")) {
        joinType = "LEFT";
        pos++;
        if (isKw(tokens[pos], "OUTER")) pos++;
      } else if (isKw(tokens[pos], "INNER")) {
        pos++;
      }
      if (!isKw(tokens[pos], "JOIN")) throw new Error("Kata kunci JOIN diperlukan.");
      pos++;
      if (pos >= tokens.length || tokens[pos].type !== "IDENT") {
        throw new Error("Nama tabel JOIN tidak valid.");
      }
      const joinTable = tokens[pos++].value.toLowerCase();
      let joinAlias = joinTable;
      if (pos < tokens.length && isKw(tokens[pos], "AS")) pos++;
      if (pos < tokens.length && tokens[pos].type === "IDENT" && !isKw(tokens[pos], "ON")) {
        joinAlias = tokens[pos++].value.toLowerCase();
      }
      if (!isKw(tokens[pos], "ON")) throw new Error(`Klausa ON wajib untuk JOIN tabel '${joinTable}'.`);
      pos++;
      const leftCol = tokens[pos++]?.value;
      const op = tokens[pos++]?.value;
      const rightCol = tokens[pos++]?.value;
      if (!leftCol || op !== "=" || !rightCol) {
        throw new Error(`Kondisi ON pada JOIN '${joinTable}' harus berbentuk 'a.kolom = b.kolom'.`);
      }
      joins.push({ joinType, table: joinTable, alias: joinAlias, leftCol, rightCol });
    }

    let whereTokens = null;
    if (pos < tokens.length && isKw(tokens[pos], "WHERE")) {
      pos++;
      whereTokens = [];
      let wDepth = 0;
      while (pos < tokens.length) {
        const t = tokens[pos];
        if (t.value === "(") wDepth++;
        if (t.value === ")") wDepth--;
        if (wDepth === 0 && (isKw(t, "GROUP") || isKw(t, "ORDER") || isKw(t, "LIMIT"))) break;
        whereTokens.push(t);
        pos++;
      }
      if (whereTokens.length === 0) throw new Error("Kondisi WHERE tidak boleh kosong.");
    }

    let groupByCols = [];
    if (pos < tokens.length && isKw(tokens[pos], "GROUP")) {
      pos++;
      if (!isKw(tokens[pos], "BY")) throw new Error("Kata kunci BY diperlukan setelah GROUP.");
      pos++;
      const gbTokens = [];
      while (pos < tokens.length && !isKw(tokens[pos], "ORDER") && !isKw(tokens[pos], "LIMIT")) {
        gbTokens.push(tokens[pos++]);
      }
      groupByCols = splitByTopLevelComma(gbTokens).map((part) => {
        if (part.length !== 1 || part[0].type !== "IDENT") {
          throw new Error("Kolom GROUP BY tidak valid.");
        }
        return part[0].value;
      });
    }

    let orderBy = [];
    if (pos < tokens.length && isKw(tokens[pos], "ORDER")) {
      pos++;
      if (!isKw(tokens[pos], "BY")) throw new Error("Kata kunci BY diperlukan setelah ORDER.");
      pos++;
      const obTokens = [];
      while (pos < tokens.length && !isKw(tokens[pos], "LIMIT")) {
        obTokens.push(tokens[pos++]);
      }
      orderBy = splitByTopLevelComma(obTokens).map((part) => {
        if (!part.length || part[0].type !== "IDENT") {
          throw new Error("Kolom ORDER BY tidak valid.");
        }
        let dir = "ASC";
        if (part[1]) {
          const d = part[1].value.toUpperCase();
          if (d === "ASC" || d === "DESC") dir = d;
          else throw new Error(`Arah pengurutan tidak dikenal: ${part[1].value}`);
        }
        return { expr: part[0].value, dir };
      });
    }

    let limit = null;
    if (pos < tokens.length && isKw(tokens[pos], "LIMIT")) {
      pos++;
      if (pos >= tokens.length || tokens[pos].type !== "NUMBER" || tokens[pos].value < 0) {
        throw new Error("Nilai LIMIT harus berupa angka bulat non-negatif.");
      }
      limit = Math.floor(tokens[pos++].value);
    }

    if (pos < tokens.length) {
      throw new Error(`Token tidak terduga: '${tokens[pos].value}'.`);
    }

    const selectItems = splitByTopLevelComma(selectTokens).map((part) => {
      if (part.length === 1 && part[0].value === "*") {
        return { kind: "STAR", alias: "*" };
      }
      let alias = null;
      let exprTokens = part;
      const len = part.length;
      if (len >= 3 && isKw(part[len - 2], "AS") && part[len - 1].type === "IDENT") {
        alias = part[len - 1].value;
        exprTokens = part.slice(0, len - 2);
      } else if (len >= 2 && part[len - 1].type === "IDENT" && part[len - 2].value === ")") {
        alias = part[len - 1].value;
        exprTokens = part.slice(0, len - 1);
      }

      if (
        exprTokens.length === 4 &&
        exprTokens[0].type === "IDENT" &&
        exprTokens[1].value === "(" &&
        exprTokens[3].value === ")"
      ) {
        const fn = exprTokens[0].value.toUpperCase();
        if (["COUNT", "SUM", "AVG", "MIN", "MAX"].includes(fn)) {
          const arg = exprTokens[2].value;
          return {
            kind: "AGG",
            fn,
            arg,
            alias: alias || `${fn.toLowerCase()}_${arg === "*" ? "all" : arg.split(".").pop()}`
          };
        }
        throw new Error(`Fungsi agregasi tidak didukung: ${fn}`);
      }

      if (exprTokens.length === 1 && exprTokens[0].type === "IDENT") {
        const raw = exprTokens[0].value;
        return {
          kind: "COL",
          col: raw,
          alias: alias || raw.split(".").pop()
        };
      }
      throw new Error("Ekspresi SELECT tidak valid.");
    });

    return { selectItems, baseTable, baseAlias, joins, whereTokens, groupByCols, orderBy, limit };
  }

  function resolveField(rowObj, fieldName) {
    const keyLower = fieldName.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(rowObj.qualified, keyLower)) {
      return rowObj.qualified[keyLower];
    }
    if (!keyLower.includes(".")) {
      const matches = [];
      for (const [k, v] of Object.entries(rowObj.qualified)) {
        if (k.split(".")[1] === keyLower) matches.push(v);
      }
      if (matches.length === 1) return matches[0];
      if (matches.length > 1) {
        const nonNull = matches.find((v) => v !== null && v !== undefined);
        return nonNull !== undefined ? nonNull : null;
      }
    }
    return undefined;
  }

  function makeQualifiedRow(alias, tableName, rawRow) {
    const qualified = {};
    const cols = DB[tableName].columns.map((c) => c.name);
    for (const c of cols) {
      const val = rawRow ? rawRow[c] : null;
      qualified[`${alias}.${c}`.toLowerCase()] = val;
      if (alias !== tableName) {
        qualified[`${tableName}.${c}`.toLowerCase()] = val;
      }
    }
    return qualified;
  }

  function likeMatch(text, pattern) {
    if (text === null || text === undefined) return false;
    const escaped = String(pattern).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regexStr = "^" + escaped.replace(/%/g, ".*").replace(/_/g, ".") + "$";
    return new RegExp(regexStr, "i").test(String(text));
  }

  function evaluateWhere(tokens, rowObj) {
    if (!tokens || tokens.length === 0) return true;
    let idx = 0;

    function parseOr() {
      let left = parseAnd();
      while (idx < tokens.length && isKw(tokens[idx], "OR")) {
        idx++;
        const right = parseAnd();
        left = left || right;
      }
      return left;
    }

    function parseAnd() {
      let left = parsePrimary();
      while (idx < tokens.length && isKw(tokens[idx], "AND")) {
        idx++;
        const right = parsePrimary();
        left = left && right;
      }
      return left;
    }

    function parsePrimary() {
      if (tokens[idx]?.value === "(") {
        idx++;
        const val = parseOr();
        if (tokens[idx]?.value !== ")") throw new Error("Kurung tutup ')' hilang pada klausa WHERE.");
        idx++;
        return val;
      }
      const leftTok = tokens[idx++];
      if (!leftTok || leftTok.type !== "IDENT") {
        throw new Error("Kondisi WHERE membutuhkan nama kolom di sisi kiri.");
      }
      const leftVal = resolveField(rowObj, leftTok.value);
      if (leftVal === undefined) {
        throw new Error(`Kolom '${leftTok.value}' tidak ditemukan di tabel.`);
      }

      if (isKw(tokens[idx], "IS")) {
        idx++;
        let negate = false;
        if (isKw(tokens[idx], "NOT")) {
          negate = true;
          idx++;
        }
        if (!isKw(tokens[idx], "NULL")) throw new Error("Kata kunci NULL diperlukan setelah IS.");
        idx++;
        const isNull = leftVal === null || leftVal === undefined;
        return negate ? !isNull : isNull;
      }

      const opTok = tokens[idx++];
      if (!opTok) throw new Error(`Operator perbandingan hilang setelah '${leftTok.value}'.`);
      const op = isKw(opTok, "LIKE") ? "LIKE" : opTok.value;
      if (!["=", "!=", "<>", ">", "<", ">=", "<=", "LIKE"].includes(op)) {
        throw new Error(`Operator tidak didukung pada WHERE: '${opTok.value}'.`);
      }

      const rightTok = tokens[idx++];
      if (!rightTok) throw new Error(`Nilai perbandingan hilang setelah operator '${op}'.`);
      let rightVal;
      if (rightTok.type === "STRING" || rightTok.type === "NUMBER") {
        rightVal = rightTok.value;
      } else if (rightTok.type === "IDENT") {
        const maybeCol = resolveField(rowObj, rightTok.value);
        rightVal = maybeCol !== undefined ? maybeCol : rightTok.value;
      }

      if (leftVal === null || leftVal === undefined) return false;
      if (op === "LIKE") return likeMatch(leftVal, rightVal);
      if (op === "=") return leftVal == rightVal;
      if (op === "!=" || op === "<>") return leftVal != rightVal;
      if (op === ">") return Number(leftVal) > Number(rightVal);
      if (op === "<") return Number(leftVal) < Number(rightVal);
      if (op === ">=") return Number(leftVal) >= Number(rightVal);
      if (op === "<=") return Number(leftVal) <= Number(rightVal);
      return false;
    }

    const res = parseOr();
    if (idx < tokens.length) {
      throw new Error(`Ekspresi WHERE tidak valid di sekitar '${tokens[idx].value}'.`);
    }
    return res;
  }

  function computeAggregate(fn, arg, groupRows) {
    if (fn === "COUNT") {
      if (arg === "*") return groupRows.length;
      return groupRows.filter((r) => {
        const v = resolveField(r, arg);
        return v !== null && v !== undefined;
      }).length;
    }
    const vals = groupRows
      .map((r) => resolveField(r, arg))
      .filter((v) => v !== null && v !== undefined && !Number.isNaN(Number(v)))
      .map(Number);

    if (vals.length === 0) return null;
    if (fn === "SUM") return Number(vals.reduce((a, b) => a + b, 0).toFixed(2));
    if (fn === "AVG") return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
    if (fn === "MIN") return Math.min(...vals);
    if (fn === "MAX") return Math.max(...vals);
    return null;
  }

  function executeSQL(sqlText) {
    const start = performance.now();
    const tokens = tokenizeSQL(sqlText);
    if (tokens.length === 0) throw new Error("Editor SQL masih kosong.");
    const ast = parseSelect(tokens);

    if (!DB[ast.baseTable]) {
      throw new Error(`Tabel '${ast.baseTable}' tidak ditemukan. Tabel tersedia: mahasiswa, mata_kuliah, krs_nilai.`);
    }

    let workingRows = DB[ast.baseTable].rows.map((raw) => ({
      tables: [{ alias: ast.baseAlias, table: ast.baseTable }],
      qualified: makeQualifiedRow(ast.baseAlias, ast.baseTable, raw)
    }));

    for (const j of ast.joins) {
      if (!DB[j.table]) {
        throw new Error(`Tabel JOIN '${j.table}' tidak ditemukan.`);
      }
      const nextRows = [];
      const rightData = DB[j.table].rows;
      for (const leftRow of workingRows) {
        let matched = false;
        for (const rRaw of rightData) {
          const rightQualified = makeQualifiedRow(j.alias, j.table, rRaw);
          const merged = {
            tables: [...leftRow.tables, { alias: j.alias, table: j.table }],
            qualified: { ...leftRow.qualified, ...rightQualified }
          };
          const lVal = resolveField(merged, j.leftCol);
          const rVal = resolveField(merged, j.rightCol);
          if (lVal === undefined || rVal === undefined) {
            throw new Error(`Kolom JOIN tidak valid: ${j.leftCol} = ${j.rightCol}`);
          }
          if (lVal !== null && lVal === rVal) {
            matched = true;
            nextRows.push(merged);
          }
        }
        if (!matched && j.joinType === "LEFT") {
          const nullQualified = makeQualifiedRow(j.alias, j.table, null);
          nextRows.push({
            tables: [...leftRow.tables, { alias: j.alias, table: j.table }],
            qualified: { ...leftRow.qualified, ...nullQualified }
          });
        }
      }
      workingRows = nextRows;
    }

    if (ast.whereTokens) {
      workingRows = workingRows.filter((r) => evaluateWhere(ast.whereTokens, r));
    }

    const hasAgg = ast.selectItems.some((item) => item.kind === "AGG");
    let projectedRows = [];
    let columns = [];

    if (hasAgg || ast.groupByCols.length > 0) {
      const groups = new Map();
      if (ast.groupByCols.length === 0) {
        groups.set("__all__", workingRows);
      } else {
        for (const r of workingRows) {
          const keyVals = ast.groupByCols.map((c) => {
            const v = resolveField(r, c);
            if (v === undefined) throw new Error(`Kolom GROUP BY '${c}' tidak ditemukan.`);
            return v;
          });
          const key = JSON.stringify(keyVals);
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(r);
        }
      }

      columns = ast.selectItems
        .filter((it) => it.kind !== "STAR")
        .map((it) => it.alias);

      if (ast.selectItems.some((it) => it.kind === "STAR")) {
        throw new Error("SELECT * tidak dapat digabung dengan GROUP BY atau fungsi agregasi.");
      }

      for (const groupRows of groups.values()) {
        const out = {};
        const sample = groupRows[0];
        for (const item of ast.selectItems) {
          if (item.kind === "COL") {
            const val = sample ? resolveField(sample, item.col) : null;
            if (val === undefined) throw new Error(`Kolom '${item.col}' tidak ditemukan.`);
            out[item.alias] = val;
          } else if (item.kind === "AGG") {
            out[item.alias] = computeAggregate(item.fn, item.arg, groupRows);
          }
        }
        projectedRows.push(out);
      }
    } else {
      if (ast.selectItems.length === 1 && ast.selectItems[0].kind === "STAR") {
        const seen = new Set();
        const activeTables = [
          { alias: ast.baseAlias, table: ast.baseTable },
          ...ast.joins.map((j) => ({ alias: j.alias, table: j.table }))
        ];
        for (const t of activeTables) {
          for (const col of DB[t.table].columns) {
            const name = seen.has(col.name) ? `${t.alias}.${col.name}` : col.name;
            seen.add(col.name);
            columns.push({ header: name, key: `${t.alias}.${col.name}` });
          }
        }
        projectedRows = workingRows.map((r) => {
          const out = {};
          for (const c of columns) {
            out[c.header] = r.qualified[c.key.toLowerCase()];
          }
          return out;
        });
        columns = columns.map((c) => c.header);
      } else {
        columns = ast.selectItems.map((it) => it.alias);
        projectedRows = workingRows.map((r) => {
          const out = {};
          for (const item of ast.selectItems) {
            const val = resolveField(r, item.col);
            if (val === undefined) throw new Error(`Kolom '${item.col}' tidak ditemukan.`);
            out[item.alias] = val;
          }
          return out;
        });
      }
    }

    if (ast.orderBy.length > 0) {
      projectedRows.sort((a, b) => {
        for (const ob of ast.orderBy) {
          const colShort = ob.expr.split(".").pop();
          const va = Object.prototype.hasOwnProperty.call(a, ob.expr) ? a[ob.expr] : a[colShort];
          const vb = Object.prototype.hasOwnProperty.call(b, ob.expr) ? b[ob.expr] : b[colShort];
          if (va === vb) continue;
          if (va === null || va === undefined) return 1;
          if (vb === null || vb === undefined) return -1;
          let cmp = 0;
          if (typeof va === "number" && typeof vb === "number") {
            cmp = va - vb;
          } else {
            cmp = String(va).localeCompare(String(vb), "id");
          }
          return ob.dir === "DESC" ? -cmp : cmp;
        }
        return 0;
      });
    }

    if (ast.limit !== null) {
      projectedRows = projectedRows.slice(0, ast.limit);
    }

    const elapsedMs = (performance.now() - start).toFixed(2);
    return { columns, rows: projectedRows, elapsedMs };
  }

  // 3. Normalization Walkthrough Data (0NF -> 1NF -> 2NF -> 3NF)
  const NORM_STAGES = {
    "0nf": {
      title: "0NF: Unnormalized Form (Flat Spreadsheet KRS)",
      statusLabel: "Anomali Aktif",
      isValid: false,
      edgeTag: "0NF FLAT",
      summary: "Satu tabel besar menyimpan seluruh data mahasiswa, daftar mata kuliah berulang (repeating groups), nama dosen, dan nilai dalam satu sel gabungan.",
      dependencies: [
        "Tidak ada Primary Key tunggal yang atomik.",
        "Kolom kode_mk dan nilai berisi daftar nilai dipisah koma (non-atomic).",
        "Data dosen dan biaya lab terduplikasi pada setiap baris mahasiswa."
      ],
      anomalies: [
        "Insert Anomaly: Mata kuliah baru tidak dapat didaftarkan sebelum ada mahasiswa yang mengambilnya.",
        "Update Anomaly: Perubahan nama dosen mengharuskan pembaruan puluhan baris sekaligus.",
        "Delete Anomaly: Menghapus data mahasiswa terakhir otomatis menghapus informasi mata kuliah."
      ],
      tables: [
        {
          name: "krs_flat_unnormalized",
          badge: "Repeating Groups",
          headers: ["nim", "nama_prodi", "kode_mk_list", "nama_mk_list", "nilai_list"],
          rows: [
            ["A12.2023.07001", "Raka Pratama (SI)", "SI201, SI204", "Basis Data, Proses Bisnis", "92, 86"],
            ["A12.2023.07002", "Nadia Kusuma (SI)", "SI201, SI305", "Basis Data, ERP", "95, 90"],
            ["A12.2023.07003", "Dimas Wijaya (TI)", "SI201, TI202", "Basis Data, Algoritma", "78, 88"]
          ]
        }
      ]
    },
    "1nf": {
      title: "1NF: First Normal Form (Nilai Atomik & Composite Key)",
      statusLabel: "Partial Dep. Tersisa",
      isValid: false,
      edgeTag: "1NF ATOMIK",
      summary: "Setiap sel hanya menyimpan tepat 1 nilai atomik (repeating groups dipecah menjadi baris terpisah) dengan Composite Primary Key (nim, kode_mk).",
      dependencies: [
        "PK Gabungan: (nim, kode_mk) menentukan seluruh atribut lain.",
        "Partial Dependency tersisa: nama dan prodi hanya bergantung pada nim.",
        "Partial Dependency tersisa: nama_mk, sks, dan dosen hanya bergantung pada kode_mk."
      ],
      anomalies: [
        "Redundansi Tinggi: Nama mahasiswa dan IPK tetap diulang di setiap MK yang diambil.",
        "Update Anomaly: Jika Raka pindah kota atau IPK berubah, seluruh baris KRS miliknya harus diubah."
      ],
      tables: [
        {
          name: "krs_1nf",
          badge: "PK: (nim, kode_mk)",
          headers: ["nim [PK]", "kode_mk [PK]", "nama", "prodi_ketua", "nama_mk", "sks", "nilai_angka"],
          rows: [
            ["A12.2023.07001", "SI201", "Raka Pratama", "SI / Dr. Aris", "Sistem Basis Data", "4", "92"],
            ["A12.2023.07001", "SI204", "Raka Pratama", "SI / Dr. Aris", "Analisis Proses Bisnis", "3", "86"],
            ["A12.2023.07002", "SI201", "Nadia Kusuma", "SI / Dr. Aris", "Sistem Basis Data", "4", "95"],
            ["A12.2023.07003", "TI202", "Dimas Wijaya", "TI / Dr. Budi", "Algoritma & Struktur Data", "4", "88"]
          ]
        }
      ]
    },
    "2nf": {
      title: "2NF: Second Normal Form (Partial Dependency Dihapus)",
      statusLabel: "Transitive Dep. Tersisa",
      isValid: false,
      edgeTag: "2NF SPLIT",
      summary: "Atribut non-key yang hanya bergantung pada sebagian Composite Key dipisah ke tabel master masing-masing (mahasiswa dan mata_kuliah).",
      dependencies: [
        "mahasiswa: nim menentukan nama, prodi, kaprodi, dan ipk.",
        "mata_kuliah: kode_mk menentukan nama_mk, sks, dan dosen_pengampu.",
        "krs_nilai: id_krs menentukan nim, kode_mk, tahun_ajar, dan nilai_angka."
      ],
      anomalies: [
        "Sisa Transitive Dependency: prodi menentukan kaprodi pada tabel mahasiswa, sehingga perubahan ketua prodi masih memicu duplikasi."
      ],
      tables: [
        {
          name: "mahasiswa_2nf",
          badge: "PK: nim",
          headers: ["nim [PK]", "nama", "prodi", "kaprodi", "ipk"],
          rows: [
            ["A12.2023.07001", "Raka Pratama", "Sistem Informasi", "Dr. Aris", "3.82"],
            ["A12.2023.07002", "Nadia Kusuma", "Sistem Informasi", "Dr. Aris", "3.91"],
            ["A12.2023.07003", "Dimas Wijaya", "Teknik Informatika", "Dr. Budi", "3.45"]
          ]
        },
        {
          name: "mata_kuliah_2nf",
          badge: "PK: kode_mk",
          headers: ["kode_mk [PK]", "nama_mk", "sks", "dosen_pengampu"],
          rows: [
            ["SI201", "Sistem Basis Data", "4", "Dr. Hendra Gunawan"],
            ["SI204", "Analisis Proses Bisnis", "3", "Dewi Anggraini, M.Kom"]
          ]
        },
        {
          name: "krs_nilai_2nf",
          badge: "PK: id_krs",
          headers: ["id_krs [PK]", "nim [FK]", "kode_mk [FK]", "nilai_angka"],
          rows: [
            ["101", "A12.2023.07001", "SI201", "92"],
            ["102", "A12.2023.07001", "SI204", "86"],
            ["104", "A12.2023.07002", "SI201", "95"]
          ]
        }
      ]
    },
    "3nf": {
      title: "3NF: Third Normal Form (Transitive Dependency Dihapus)",
      statusLabel: "3NF Valid",
      isValid: true,
      edgeTag: "3NF VALID",
      summary: "Seluruh atribut non-key bergantung penuh dan langsung hanya pada Primary Key masing-masing tabel, siap dipakai pada sistem informasi produksi.",
      dependencies: [
        "mahasiswa (nim PK): setiap kolom bergantung langsung pada nim.",
        "mata_kuliah (kode_mk PK): sks, semester, dosen_pengampu, dan biaya_lab bergantung pada kode_mk.",
        "krs_nilai (id_krs PK, nim FK, kode_mk FK): menyimpan fakta transaksi akademik murni."
      ],
      anomalies: [
        "0 Insert Anomaly: MK baru atau mahasiswa baru dapat ditambah secara independen.",
        "0 Update Anomaly: Perubahan nama dosen atau IPK cukup 1 kali pada 1 baris.",
        "0 Delete Anomaly: Menghapus transaksi KRS tidak menghilangkan master mahasiswa atau MK."
      ],
      tables: [
        {
          name: "mahasiswa",
          badge: "3NF Verified",
          headers: ["nim [PK]", "nama", "prodi", "angkatan", "kota_asal", "ipk"],
          rows: DB.mahasiswa.rows.slice(0, 4).map((r) => [r.nim, r.nama, r.prodi, r.angkatan, r.kota_asal, r.ipk])
        },
        {
          name: "mata_kuliah",
          badge: "3NF Verified",
          headers: ["kode_mk [PK]", "nama_mk", "sks", "semester", "biaya_lab"],
          rows: DB.mata_kuliah.rows.slice(0, 4).map((r) => [r.kode_mk, r.nama_mk, r.sks, r.semester, r.biaya_lab])
        },
        {
          name: "krs_nilai",
          badge: "3NF Verified",
          headers: ["id_krs [PK]", "nim [FK]", "kode_mk [FK]", "tahun_ajar", "nilai_angka", "nilai_huruf"],
          rows: DB.krs_nilai.rows.slice(0, 4).map((r) => [r.id_krs, r.nim, r.kode_mk, r.tahun_ajar, r.nilai_angka, r.nilai_huruf])
        }
      ]
    }
  };

  // 4. UI State & Element References
  const state = {
    lastResult: null,
    lastError: false,
    showChart: false,
    activeView: "sql",
    activePreset: PRESETS[0].id,
    activeNormStage: "1nf"
  };

  const els = {
    schemaCards: document.getElementById("schema-cards"),
    datasetTape: document.getElementById("dataset-tape"),
    presetChips: document.getElementById("preset-chips"),
    sqlTextarea: document.getElementById("sql-textarea"),
    btnRun: document.getElementById("btn-run-sql"),
    btnFormat: document.getElementById("btn-format-sql"),
    btnClear: document.getElementById("btn-clear-sql"),
    btnExport: document.getElementById("btn-export-csv"),
    btnToggleChart: document.getElementById("btn-toggle-chart"),
    btnRestorePreset: document.getElementById("btn-restore-preset"),
    btnTest3nfSql: document.getElementById("btn-test-3nf-sql"),
    errBanner: document.getElementById("sql-error-banner"),
    emptyState: document.getElementById("result-empty-state"),
    statusText: document.getElementById("query-status-text"),
    kpiHeroRows: document.getElementById("kpi-hero-rows"),
    kpiHeroUnit: document.getElementById("kpi-hero-unit"),
    kpiHeroTiming: document.getElementById("kpi-hero-timing"),
    kpiEdgeTag: document.getElementById("kpi-edge-tag"),
    kpiEdgeLabel: document.getElementById("kpi-edge-label"),
    kpiTables: document.getElementById("kpi-tables"),
    kpiRows: document.getElementById("kpi-rows"),
    kpiFks: document.getElementById("kpi-fks"),
    kpiNormStage: document.getElementById("kpi-norm-stage"),
    kpiExecTime: document.getElementById("kpi-exec-time"),
    kpiResultCount: document.getElementById("kpi-result-count"),
    slabStatus: document.getElementById("slab-status"),
    slabDot: document.getElementById("slab-dot"),
    slabStatusText: document.getElementById("slab-status-text"),
    thead: document.getElementById("result-thead"),
    tbody: document.getElementById("result-tbody"),
    chartWrap: document.getElementById("result-chart-wrap"),
    chartTitle: document.getElementById("chart-title"),
    chartSubtitle: document.getElementById("chart-subtitle"),
    chartCaption: document.getElementById("chart-caption"),
    svgChart: document.getElementById("result-svg-chart"),
    normContent: document.getElementById("norm-stage-content"),
    erdDiagram: document.getElementById("erd-diagram"),
    dictGrid: document.getElementById("data-dictionary-grid")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function padIndex(n) {
    return String(n).padStart(2, "0");
  }

  function updateEdgeStatus() {
    if (state.activeView === "sql") {
      if (state.lastError) {
        els.kpiEdgeTag.classList.add("is-error");
        els.kpiEdgeLabel.textContent = "SQL ERROR";
      } else {
        els.kpiEdgeTag.classList.remove("is-error");
        els.kpiEdgeLabel.textContent = "QUERY OK";
      }
      return;
    }
    els.kpiEdgeTag.classList.remove("is-error");
    if (state.activeView === "erd") {
      els.kpiEdgeLabel.textContent = "3NF ERD";
    } else {
      const stage = NORM_STAGES[state.activeNormStage];
      els.kpiEdgeLabel.textContent = stage ? stage.edgeTag : "3NF VALID";
    }
  }

  function switchView(view) {
    state.activeView = view;
    const isNorm = view === "1nf" || view === "2nf" || view === "3nf";
    const panelId = view === "sql" ? "panel-sql-editor" : view === "erd" ? "panel-erd" : "panel-normalization";

    document.querySelectorAll(".sn-disc-btn").forEach((btn) => {
      const match = btn.getAttribute("data-view") === view;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === panelId);
    });

    if (isNorm) {
      renderNormStage(view);
    } else {
      updateEdgeStatus();
    }
  }

  function previewTableInSQL(tableName) {
    if (!DB[tableName]) return;
    switchView("sql");
    els.sqlTextarea.value = `SELECT * FROM ${tableName};`;
    state.activePreset = null;
    renderPresets();
    runCurrentSQL();
  }

  function renderDatasetTape() {
    const order = [
      { key: "krs_nilai", cls: "sn-tape-seg--ink", deskLabel: "krs_nilai · 20", short: "krs" },
      { key: "mahasiswa", cls: "sn-tape-seg--solar", deskLabel: "mahasiswa · 10", short: "mhs" },
      { key: "mata_kuliah", cls: "sn-tape-seg--stone", deskLabel: "mk · 6", short: "mk" }
    ];
    const total = order.reduce((sum, item) => sum + DB[item.key].rows.length, 0);

    els.datasetTape.innerHTML = order
      .map((item) => {
        const count = DB[item.key].rows.length;
        const pct = ((count / total) * 100).toFixed(1);
        return `<button
          type="button"
          class="sn-tape-seg ${item.cls}"
          style="width: ${pct}%;"
          data-tape-table="${item.key}"
          title="${item.key} (${count} baris · ${pct}%)"
          aria-label="Pratinjau tabel ${item.key}, ${count} baris (${pct} persen)"
        >
          <span class="sn-tape-full">${escapeHtml(item.deskLabel)}</span>
          <span class="sn-tape-short">${escapeHtml(item.short)}</span>
          <span class="sn-tape-pct">${Math.round(Number(pct))}%</span>
        </button>`;
      })
      .join("");

    els.datasetTape.querySelectorAll("[data-tape-table]").forEach((btn) => {
      btn.addEventListener("click", () => {
        previewTableInSQL(btn.getAttribute("data-tape-table"));
      });
    });
  }

  function renderSchemaExplorer() {
    els.schemaCards.innerHTML = Object.values(DB)
      .map((tbl) => {
        const colsHtml = tbl.columns
          .map((c) => {
            const badge =
              c.key === "PK"
                ? '<span class="sn-key-badge sn-key-pk">PK</span>'
                : c.key === "FK"
                ? '<span class="sn-key-badge sn-key-fk">FK</span>'
                : "";
            return `<li>
              <button type="button" class="sn-col-btn" data-insert="${tbl.label}.${c.name}" title="Sisipkan ${tbl.label}.${c.name} ke editor SQL">
                <span class="sn-col-left">${badge}<span class="sn-col-name">${escapeHtml(c.name)}</span></span>
                <span class="sn-col-type">${escapeHtml(c.type)}</span>
              </button>
            </li>`;
          })
          .join("");

        return `<div class="sn-schema-col">
          <button type="button" class="sn-schema-head-btn" data-preview="${tbl.label}" title="Jalankan SELECT * FROM ${tbl.label}">
            <span class="sn-schema-tbl-name">${escapeHtml(tbl.label)}</span>
            <span class="sn-schema-count">${tbl.rows.length} baris</span>
          </button>
          <ul class="sn-schema-list">${colsHtml}</ul>
        </div>`;
      })
      .join("");

    els.schemaCards.querySelectorAll("[data-preview]").forEach((btn) => {
      btn.addEventListener("click", () => {
        previewTableInSQL(btn.getAttribute("data-preview"));
      });
    });

    els.schemaCards.querySelectorAll("[data-insert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snippet = btn.getAttribute("data-insert");
        const ta = els.sqlTextarea;
        const start = ta.selectionStart ?? ta.value.length;
        const end = ta.selectionEnd ?? ta.value.length;
        ta.value = ta.value.slice(0, start) + snippet + ta.value.slice(end);
        ta.focus();
        ta.setSelectionRange(start + snippet.length, start + snippet.length);
      });
    });
  }

  function renderPresets() {
    els.presetChips.innerHTML = PRESETS.map(
      (p) =>
        `<button type="button" class="sn-preset-chip ${state.activePreset === p.id ? "is-active" : ""}" data-preset="${p.id}">${escapeHtml(p.label)}</button>`
    ).join("");

    els.presetChips.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-preset");
        const preset = PRESETS.find((x) => x.id === id);
        if (!preset) return;
        state.activePreset = id;
        els.sqlTextarea.value = preset.sql;
        renderPresets();
        if (state.activeView !== "sql") {
          switchView("sql");
        }
        runCurrentSQL();
      });
    });
  }

  function renderResultTable(res) {
    const numericFlags = res.columns.map(
      (col) => res.rows.length > 0 && res.rows.some((r) => typeof r[col] === "number")
    );

    els.thead.innerHTML = `<tr>
      <th class="is-idx" scope="col">NO</th>
      ${res.columns
        .map((c, idx) => `<th scope="col" class="${numericFlags[idx] ? "is-num" : ""}">${escapeHtml(c)}</th>`)
        .join("")}
    </tr>`;

    if (res.rows.length === 0) {
      els.tbody.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.tbody.innerHTML = res.rows
      .map((row, rowIdx) => {
        const cells = res.columns
          .map((col, colIdx) => {
            const v = row[col];
            if (v === null || v === undefined) {
              return `<td class="cell-null${numericFlags[colIdx] ? " cell-num" : ""}">NULL</td>`;
            }
            if (typeof v === "number") {
              return `<td class="cell-num">${v}</td>`;
            }
            return `<td>${escapeHtml(v)}</td>`;
          })
          .join("");
        return `<tr><td class="cell-idx">${padIndex(rowIdx + 1)}</td>${cells}</tr>`;
      })
      .join("");
  }

  function renderResultChart(res) {
    if (!state.showChart || !res || res.rows.length === 0) {
      els.chartWrap.classList.add("hidden");
      return;
    }

    const labelCol = res.columns.find((c) => typeof res.rows[0][c] === "string") || res.columns[0];
    const numCol = res.columns.find((c) => typeof res.rows[0][c] === "number");
    if (!numCol) {
      els.chartWrap.classList.remove("hidden");
      els.chartTitle.textContent = "Visualisasi Tidak Tersedia";
      els.chartSubtitle.textContent = "Kueri saat ini tidak memiliki kolom numerik untuk diplot.";
      els.svgChart.innerHTML = "";
      return;
    }

    const items = res.rows.slice(0, 10).map((r) => ({
      label: String(r[labelCol] ?? "-"),
      value: Number(r[numCol] ?? 0)
    }));
    const maxVal = Math.max(...items.map((x) => x.value), 1);
    const barHeight = 28;
    const gap = 12;
    const padLeft = 180;
    const padRight = 96;
    const width = 720;
    const chartW = width - padLeft - padRight;
    const height = items.length * (barHeight + gap) + 32;

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((ratio) => {
        const gx = (padLeft + ratio * chartW).toFixed(1);
        return `<line x1="${gx}" y1="8" x2="${gx}" y2="${height - 16}" stroke="#C6C8C2" stroke-width="1" />`;
      })
      .join("");

    const barsSvg = items
      .map((item, idx) => {
        const y = 14 + idx * (barHeight + gap);
        const w = Math.max(4, (item.value / maxVal) * chartW);
        const isPeak = item.value === maxVal;
        const shortLabel = item.label.length > 22 ? item.label.slice(0, 21) + "..." : item.label;
        const fill = isPeak ? "#F8D028" : "#0A0A0A";
        const stroke = isPeak ? ' stroke="#0A0A0A" stroke-width="1"' : "";
        const valText = isPeak ? `${item.value} (MAX)` : `${item.value}`;
        return `<g>
          <text x="${padLeft - 12}" y="${y + 18}" text-anchor="end" font-size="12" font-weight="${isPeak ? "600" : "400"}" fill="#0A0A0A" font-family="Jost, sans-serif">${escapeHtml(shortLabel)}</text>
          <rect x="${padLeft}" y="${y + 2}" width="${w.toFixed(1)}" height="${barHeight - 4}" rx="0" fill="${fill}"${stroke} />
          <text x="${padLeft + w + 10}" y="${y + 18}" font-size="12" font-weight="600" fill="#0A0A0A" font-family="Jost, sans-serif">${escapeHtml(valText)}</text>
        </g>`;
      })
      .join("");

    els.chartWrap.classList.remove("hidden");
    els.chartTitle.textContent = `Distribusi ${numCol} per ${labelCol}`;
    els.chartSubtitle.textContent = `${items.length} baris teratas · Sorotan kuning = nilai puncak`;
    els.chartCaption.textContent = `Grafik batang horizontal distribusi ${numCol} berdasarkan ${labelCol} untuk ${items.length} baris teratas.`;
    els.svgChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width: ${width}px; min-width: 480px; height: auto;" role="img" aria-label="Grafik distribusi ${escapeHtml(numCol)} berdasarkan ${escapeHtml(labelCol)}">
      <title>Distribusi ${escapeHtml(numCol)} berdasarkan ${escapeHtml(labelCol)}</title>
      ${gridLines}
      ${barsSvg}
    </svg>`;
  }

  function runCurrentSQL() {
    const sql = els.sqlTextarea.value.trim();
    els.errBanner.classList.add("hidden");
    try {
      const res = executeSQL(sql);
      state.lastResult = res;
      state.lastError = false;

      els.kpiHeroRows.textContent = String(res.rows.length);
      els.kpiHeroUnit.textContent = res.rows.length === 1 ? "BARIS" : "BARIS";
      els.kpiHeroTiming.textContent = `${res.elapsedMs} ms · ${res.columns.length} kolom aktif`;
      els.kpiExecTime.textContent = `${res.elapsedMs} ms`;
      els.kpiResultCount.textContent = `${res.rows.length} baris / ${res.columns.length} kolom`;
      els.slabStatus.classList.remove("is-error");
      els.slabDot.classList.remove("is-error");
      els.slabStatusText.textContent = "NOMINAL";
      els.statusText.textContent = `Berhasil mengembalikan ${res.rows.length} baris dalam ${res.elapsedMs} ms.`;

      renderResultTable(res);
      renderResultChart(res);
      updateEdgeStatus();
    } catch (err) {
      state.lastError = true;
      els.errBanner.innerHTML = `
        <svg class="sn-error-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="1.5" y="1.5" width="13" height="13" stroke="currentColor" stroke-width="1.25" />
          <path d="M8 4.5v4.5M8 11v.8" stroke="currentColor" stroke-width="1.25" stroke-linecap="square" />
        </svg>
        <span><strong>SQL Error:</strong> ${escapeHtml(err.message)}</span>
      `;
      els.errBanner.classList.remove("hidden");
      els.slabStatus.classList.add("is-error");
      els.slabDot.classList.add("is-error");
      els.slabStatusText.textContent = "SYNTAX ERROR";
      els.statusText.textContent = "Eksekusi gagal. Periksa kembali klausa dan sintaks SQL Anda.";
      updateEdgeStatus();
    }
  }

  function exportCSV() {
    if (!state.lastResult || state.lastResult.columns.length === 0) return;
    const { columns, rows } = state.lastResult;
    const escapeCell = (v) => {
      const s = v === null || v === undefined ? "" : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const lines = [columns.map(escapeCell).join(",")];
    for (const r of rows) {
      lines.push(columns.map((c) => escapeCell(r[c])).join(","));
    }
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sql_query_result.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function formatSQL() {
    let s = els.sqlTextarea.value.replace(/\s+/g, " ").trim();
    const breaks = ["FROM", "INNER JOIN", "LEFT JOIN", "WHERE", "GROUP BY", "ORDER BY", "LIMIT"];
    for (const kw of breaks) {
      s = s.replace(new RegExp(`\\b${kw}\\b`, "gi"), `\n${kw}`);
    }
    els.sqlTextarea.value = s;
  }

  // 5. Render Normalization Walkthrough (0NF -> 1NF -> 2NF -> 3NF)
  function renderNormStage(stageKey) {
    state.activeNormStage = stageKey;
    document.querySelectorAll(".sn-stage-btn").forEach((btn) => {
      const match = btn.getAttribute("data-stage") === stageKey;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });

    if (stageKey === "1nf" || stageKey === "2nf" || stageKey === "3nf") {
      if (state.activeView !== "sql" && state.activeView !== "erd") {
        state.activeView = stageKey;
        document.querySelectorAll(".sn-disc-btn").forEach((btn) => {
          const match = btn.getAttribute("data-view") === stageKey;
          btn.classList.toggle("is-active", match);
          btn.setAttribute("aria-selected", String(match));
        });
      }
    }

    const st = NORM_STAGES[stageKey];
    const pillClass = st.isValid ? "sn-status-pill--valid" : "sn-status-pill--warn";

    const tablesHtml = st.tables
      .map((t) => {
        const head = `<tr>${t.headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr>`;
        const body = t.rows
          .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="sn-norm-table-block">
          <div class="sn-norm-table-bar">
            <span class="sn-norm-table-name">${escapeHtml(t.name)}</span>
            <span class="sn-norm-table-tag">${escapeHtml(t.badge)}</span>
          </div>
          <div class="table-scroll">
            <table class="sn-ledger"><thead>${head}</thead><tbody>${body}</tbody></table>
          </div>
        </div>`;
      })
      .join("");

    els.normContent.innerHTML = `
      <div class="sn-norm-summary">
        <div class="sn-norm-summary-top">
          <h3>${escapeHtml(st.title)}</h3>
          <span class="sn-status-pill ${pillClass}">
            <span class="sn-status-dot" aria-hidden="true"></span>
            <span>${escapeHtml(st.statusLabel)}</span>
          </span>
        </div>
        <p>${escapeHtml(st.summary)}</p>
      </div>
      <div class="sn-norm-meta">
        <div class="sn-norm-meta-col">
          <h4>Ketergantungan Fungsional (FD)</h4>
          <ul>${st.dependencies.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
        </div>
        <div class="sn-norm-meta-col">
          <h4>Status Anomali &amp; Integritas</h4>
          <ul>${st.anomalies.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="sn-norm-tables">${tablesHtml}</div>
    `;

    updateEdgeStatus();
  }

  // 6. Render Architectural SOLAR NOIR Crow's-Foot ERD & Data Dictionary
  function renderERD() {
    els.erdDiagram.innerHTML = `
      <svg viewBox="0 0 860 272" role="img" aria-label="Diagram Entitas Relasi 3NF antara mahasiswa, krs_nilai, dan mata_kuliah">
        <title>Entity Relationship Diagram 3NF: mahasiswa, krs_nilai, mata_kuliah</title>
        <desc>Relasi satu-ke-banyak dari mahasiswa ke krs_nilai melalui nim, dan dari mata_kuliah ke krs_nilai melalui kode_mk.</desc>

        <!-- Crow's-Foot Connector Left: mahasiswa (1) -> krs_nilai (N) -->
        <line x1="252" y1="128" x2="320" y2="128" stroke="#0A0A0A" stroke-width="1.25" />
        <line x1="262" y1="118" x2="262" y2="138" stroke="#0A0A0A" stroke-width="1.25" />
        <line x1="268" y1="118" x2="268" y2="138" stroke="#0A0A0A" stroke-width="1.25" />
        <line x1="306" y1="128" x2="320" y2="118" stroke="#0A0A0A" stroke-width="1.25" />
        <line x1="306" y1="128" x2="320" y2="138" stroke="#0A0A0A" stroke-width="1.25" />
        <rect x="268" y="90" width="40" height="22" rx="0" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1" />
        <text x="288" y="105" text-anchor="middle" font-size="11" font-weight="600" fill="#0A0A0A" font-family="Jost, sans-serif">1 : N</text>

        <!-- Crow's-Foot Connector Right: mata_kuliah (1) -> krs_nilai (N) -->
        <line x1="540" y1="128" x2="608" y2="128" stroke="#0A0A0A" stroke-width="1.25" />
        <line x1="598" y1="118" x2="598" y2="138" stroke="#0A0A0A" stroke-width="1.25" />
        <line x1="592" y1="118" x2="592" y2="138" stroke="#0A0A0A" stroke-width="1.25" />
        <line x1="554" y1="128" x2="540" y2="118" stroke="#0A0A0A" stroke-width="1.25" />
        <line x1="554" y1="128" x2="540" y2="138" stroke="#0A0A0A" stroke-width="1.25" />
        <rect x="552" y="90" width="40" height="22" rx="0" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1" />
        <text x="572" y="105" text-anchor="middle" font-size="11" font-weight="600" fill="#0A0A0A" font-family="Jost, sans-serif">N : 1</text>

        <!-- Entity 1: mahasiswa (Master) -->
        <rect x="20" y="20" width="232" height="232" rx="0" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1" />
        <rect x="20" y="20" width="232" height="38" rx="0" fill="#0A0A0A" />
        <circle cx="38" cy="39" r="4.5" fill="#F8D028" />
        <text x="52" y="43" font-size="13" font-weight="600" fill="#FFFFFF" font-family="JetBrains Mono, monospace">mahasiswa</text>
        <line x1="20" y1="88" x2="252" y2="88" stroke="#C6C8C2" stroke-width="1" />
        <rect x="32" y="66" width="26" height="16" rx="0" fill="#F8D028" />
        <text x="45" y="78" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0A0A0A" font-family="Jost, sans-serif">PK</text>
        <text x="68" y="78" font-size="12" font-weight="600" fill="#0A0A0A" font-family="JetBrains Mono, monospace">nim</text>
        <text x="34" y="112" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">nama</text>
        <text x="34" y="138" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">prodi</text>
        <text x="34" y="164" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">angkatan</text>
        <text x="34" y="190" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">kota_asal</text>
        <text x="34" y="216" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">ipk</text>
        <text x="238" y="78" text-anchor="end" font-size="10.5" fill="#636560" font-family="JetBrains Mono, monospace">VARCHAR(12)</text>
        <text x="238" y="216" text-anchor="end" font-size="10.5" fill="#636560" font-family="JetBrains Mono, monospace">DECIMAL(3,2)</text>

        <!-- Entity 2: krs_nilai (Junction / Fact Table — Sunburst Focal Header) -->
        <rect x="320" y="20" width="220" height="232" rx="0" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.5" />
        <rect x="320" y="20" width="220" height="38" rx="0" fill="#F8D028" stroke="#0A0A0A" stroke-width="1" />
        <circle cx="338" cy="39" r="4.5" fill="#0A0A0A" />
        <text x="352" y="43" font-size="13" font-weight="600" fill="#0A0A0A" font-family="JetBrains Mono, monospace">krs_nilai</text>
        <line x1="320" y1="140" x2="540" y2="140" stroke="#C6C8C2" stroke-width="1" />
        <rect x="332" y="66" width="26" height="16" rx="0" fill="#F8D028" stroke="#0A0A0A" stroke-width="1" />
        <text x="345" y="78" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0A0A0A" font-family="Jost, sans-serif">PK</text>
        <text x="368" y="78" font-size="12" font-weight="600" fill="#0A0A0A" font-family="JetBrains Mono, monospace">id_krs</text>
        <rect x="332" y="92" width="26" height="16" rx="0" fill="#0A0A0A" />
        <text x="345" y="104" text-anchor="middle" font-size="9.5" font-weight="600" fill="#FFFFFF" font-family="Jost, sans-serif">FK</text>
        <text x="368" y="104" font-size="12" font-weight="500" fill="#0A0A0A" font-family="JetBrains Mono, monospace">nim</text>
        <rect x="332" y="118" width="26" height="16" rx="0" fill="#0A0A0A" />
        <text x="345" y="130" text-anchor="middle" font-size="9.5" font-weight="600" fill="#FFFFFF" font-family="Jost, sans-serif">FK</text>
        <text x="368" y="130" font-size="12" font-weight="500" fill="#0A0A0A" font-family="JetBrains Mono, monospace">kode_mk</text>
        <text x="334" y="164" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">tahun_ajar</text>
        <text x="334" y="190" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">nilai_angka</text>
        <text x="334" y="216" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">nilai_huruf</text>

        <!-- Entity 3: mata_kuliah (Master) -->
        <rect x="608" y="20" width="232" height="232" rx="0" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1" />
        <rect x="608" y="20" width="232" height="38" rx="0" fill="#0A0A0A" />
        <circle cx="626" cy="39" r="4.5" fill="#F8D028" />
        <text x="640" y="43" font-size="13" font-weight="600" fill="#FFFFFF" font-family="JetBrains Mono, monospace">mata_kuliah</text>
        <line x1="608" y1="88" x2="840" y2="88" stroke="#C6C8C2" stroke-width="1" />
        <rect x="620" y="66" width="26" height="16" rx="0" fill="#F8D028" />
        <text x="633" y="78" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0A0A0A" font-family="Jost, sans-serif">PK</text>
        <text x="656" y="78" font-size="12" font-weight="600" fill="#0A0A0A" font-family="JetBrains Mono, monospace">kode_mk</text>
        <text x="622" y="112" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">nama_mk</text>
        <text x="622" y="138" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">sks</text>
        <text x="622" y="164" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">semester</text>
        <text x="622" y="190" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">dosen_pengampu</text>
        <text x="622" y="216" font-size="12" fill="#0A0A0A" font-family="JetBrains Mono, monospace">biaya_lab</text>
        <text x="826" y="78" text-anchor="end" font-size="10.5" fill="#636560" font-family="JetBrains Mono, monospace">VARCHAR(10)</text>
        <text x="826" y="216" text-anchor="end" font-size="10.5" fill="#636560" font-family="JetBrains Mono, monospace">INT</text>
      </svg>
    `;

    els.dictGrid.innerHTML = Object.values(DB)
      .map((tbl, idx) => {
        const rows = tbl.columns
          .map((c) => {
            const keyCell =
              c.key === "PK"
                ? '<span class="sn-key-badge sn-key-pk">PK</span>'
                : c.key === "FK"
                ? '<span class="sn-key-badge sn-key-fk">FK</span>'
                : "-";
            return `<tr>
              <td><code>${escapeHtml(c.name)}</code></td>
              <td><code>${escapeHtml(c.type)}</code></td>
              <td>${keyCell}</td>
              <td>${escapeHtml(c.desc)}</td>
            </tr>`;
          })
          .join("");

        return `<article class="sn-dict-block">
          <div class="sn-dict-head">
            <div class="sn-dict-title-wrap">
              <span class="sn-dict-num">${padIndex(idx + 1)}</span>
              <h3>${escapeHtml(tbl.label)}</h3>
            </div>
            <div class="sn-action-row">
              <span class="sn-dict-meta">${tbl.rows.length} record · PK: ${escapeHtml(tbl.pk)}</span>
              <button type="button" class="sn-btn" data-dict-preview="${tbl.label}">Pratinjau SQL</button>
            </div>
          </div>
          <div class="table-scroll">
            <table class="sn-ledger">
              <thead>
                <tr>
                  <th scope="col">Kolom</th>
                  <th scope="col">Tipe Data</th>
                  <th scope="col">Kunci</th>
                  <th scope="col">Deskripsi</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </article>`;
      })
      .join("");

    els.dictGrid.querySelectorAll("[data-dict-preview]").forEach((btn) => {
      btn.addEventListener("click", () => {
        previewTableInSQL(btn.getAttribute("data-dict-preview"));
      });
    });
  }

  // 7. Tabs & Event Wiring
  function initEvents() {
    document.querySelectorAll(".sn-disc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.getAttribute("data-view"));
      });
    });

    document.querySelectorAll(".sn-stage-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderNormStage(btn.getAttribute("data-stage"));
      });
    });

    els.btnRun.addEventListener("click", () => {
      if (state.activeView !== "sql") {
        switchView("sql");
      }
      runCurrentSQL();
    });

    els.btnFormat.addEventListener("click", formatSQL);

    els.btnClear.addEventListener("click", () => {
      state.activePreset = PRESETS[0].id;
      els.sqlTextarea.value = PRESETS[0].sql;
      renderPresets();
      if (state.activeView !== "sql") {
        switchView("sql");
      }
      runCurrentSQL();
    });

    els.btnRestorePreset.addEventListener("click", () => {
      state.activePreset = PRESETS[0].id;
      els.sqlTextarea.value = PRESETS[0].sql;
      renderPresets();
      runCurrentSQL();
    });

    els.btnTest3nfSql.addEventListener("click", () => {
      state.activePreset = PRESETS[0].id;
      els.sqlTextarea.value = PRESETS[0].sql;
      renderPresets();
      switchView("sql");
      runCurrentSQL();
    });

    els.btnExport.addEventListener("click", exportCSV);

    els.btnToggleChart.addEventListener("click", () => {
      state.showChart = !state.showChart;
      els.btnToggleChart.classList.toggle("is-active", state.showChart);
      els.btnToggleChart.setAttribute("aria-pressed", String(state.showChart));
      const labelSpan = els.btnToggleChart.querySelector("span");
      if (labelSpan) {
        labelSpan.textContent = state.showChart ? "Sembunyikan Grafik" : "Grafik Agregasi";
      }
      renderResultChart(state.lastResult);
    });

    els.sqlTextarea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        if (state.activeView !== "sql") {
          switchView("sql");
        }
        runCurrentSQL();
      }
    });
  }

  function init() {
    const totalTables = Object.keys(DB).length;
    const totalRows = Object.values(DB).reduce((acc, t) => acc + t.rows.length, 0);
    const totalFks = Object.values(DB).reduce((acc, t) => acc + Object.keys(t.fks).length, 0);

    els.kpiTables.textContent = `${totalTables} Tabel`;
    els.kpiRows.textContent = `${totalRows} record terstruktur`;
    els.kpiFks.textContent = `${totalFks} FK`;

    renderDatasetTape();
    renderSchemaExplorer();
    renderPresets();
    renderNormStage("1nf");
    renderERD();
    initEvents();

    els.sqlTextarea.value = PRESETS[0].sql;
    runCurrentSQL();
  }

  init();
})();
