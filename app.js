/* SQL Query Sandbox & 1NF->3NF Relational Normalization Workbench */
(function () {
  "use strict";

  // 1. Preloaded 3NF Relational Dataset (University & Retail-Canteen Case Study)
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
        { name: "nilai_angka", type: "INT", key: "", desc: "Skor numerik 0–100" },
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
      label: "Rata-rata IPK per Prodi (GROUP BY)",
      sql: `SELECT prodi, COUNT(*) AS jumlah_mhs, AVG(ipk) AS rata_ipk, MAX(ipk) AS ipk_tertinggi
FROM mahasiswa
GROUP BY prodi
ORDER BY rata_ipk DESC;`
    },
    {
      id: "agg-mk",
      label: "Performa & Biaya Lab per Mata Kuliah",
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
      label: "Mahasiswa + Total SKS Diambil",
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
      throw new Error(`Karakter tidak dikenali di sekitar '${ch}'`);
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
      throw new Error("Query harus diawali dengan klausa SELECT.");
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
    pos++; // skip FROM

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

    // Parse JOINs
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
      if (!isKw(tokens[pos], "JOIN")) throw new Error("Expected JOIN keyword.");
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

    // Parse WHERE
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

    // Parse GROUP BY
    let groupByCols = [];
    if (pos < tokens.length && isKw(tokens[pos], "GROUP")) {
      pos++;
      if (!isKw(tokens[pos], "BY")) throw new Error("Expected BY after GROUP.");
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

    // Parse ORDER BY
    let orderBy = [];
    if (pos < tokens.length && isKw(tokens[pos], "ORDER")) {
      pos++;
      if (!isKw(tokens[pos], "BY")) throw new Error("Expected BY after ORDER.");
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

    // Parse LIMIT
    let limit = null;
    if (pos < tokens.length && isKw(tokens[pos], "LIMIT")) {
      pos++;
      if (pos >= tokens.length || tokens[pos].type !== "NUMBER" || tokens[pos].value < 0) {
        throw new Error("Nilai LIMIT harus berupa angka bulat non-negatif.");
      }
      limit = Math.floor(tokens[pos++].value);
    }

    if (pos < tokens.length) {
      throw new Error(`Token tidak terduga: '${tokens[pos].value}'`);
    }

    // Parse Select items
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
      } else if (len >= 2 && part[len - 1].type === "IDENT" && part[len - 2].value !== "(" && part[len - 2].value !== ")") {
        // Check implicit alias only when previous token is ')'
        if (part[len - 2].value === ")") {
          alias = part[len - 1].value;
          exprTokens = part.slice(0, len - 1);
        }
      }

      // Check aggregate: FUNC ( arg )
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
        // Prefer non-null match across joined keys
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

      // IS NULL / IS NOT NULL
      if (isKw(tokens[idx], "IS")) {
        idx++;
        let negate = false;
        if (isKw(tokens[idx], "NOT")) {
          negate = true;
          idx++;
        }
        if (!isKw(tokens[idx], "NULL")) throw new Error("Expected NULL after IS.");
        idx++;
        const isNull = leftVal === null || leftVal === undefined;
        return negate ? !isNull : isNull;
      }

      const opTok = tokens[idx++];
      if (!opTok) throw new Error(`Operator perbandingan hilang setelah '${leftTok.value}'.`);
      const op = isKw(opTok, "LIKE") ? "LIKE" : opTok.value;
      if (!["=", "!=", "<>", ">", "<", ">=", "<=", "LIKE"].includes(op)) {
        throw new Error(`Operator tidak didukung pada WHERE: '${opTok.value}'`);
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
      throw new Error(`Ekspresi WHERE tidak valid di sekitar '${tokens[idx].value}'`);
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

    // Build initial rows
    let workingRows = DB[ast.baseTable].rows.map((raw) => ({
      tables: [{ alias: ast.baseAlias, table: ast.baseTable }],
      qualified: makeQualifiedRow(ast.baseAlias, ast.baseTable, raw)
    }));

    // Execute JOINs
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

    // WHERE filter
    if (ast.whereTokens) {
      workingRows = workingRows.filter((r) => evaluateWhere(ast.whereTokens, r));
    }

    const hasAgg = ast.selectItems.some((item) => item.kind === "AGG");
    let projectedRows = [];
    let columns = [];

    if (hasAgg || ast.groupByCols.length > 0) {
      // Grouping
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
        throw new Error("SELECT * tidak dapat digabung dengan GROUP BY / fungsi agregasi.");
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
      // Flat projection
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

    // ORDER BY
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

    // LIMIT
    if (ast.limit !== null) {
      projectedRows = projectedRows.slice(0, ast.limit);
    }

    const elapsedMs = (performance.now() - start).toFixed(2);
    return { columns, rows: projectedRows, elapsedMs };
  }

  // 3. Normalization Walkthrough Data (0NF -> 1NF -> 2NF -> 3NF)
  const NORM_STAGES = {
    "0nf": {
      title: "0NF — Unnormalized Form (Flat Spreadsheet KRS)",
      bannerClass: "is-warn",
      summary: "Satu tabel besar menyimpan seluruh data mahasiswa, daftar mata kuliah berulang (repeating groups), nama dosen, dan nilai dalam satu sel gabungan.",
      dependencies: [
        "Tidak ada Primary Key tunggal yang atomik.",
        "Kolom kode_mk & nilai berisi daftar nilai dipisah koma (non-atomic).",
        "Data dosen & biaya lab terduplikasi pada setiap baris mahasiswa."
      ],
      anomalies: [
        "Insert Anomaly: Mata kuliah baru tidak dapat didaftarkan sebelum ada mahasiswa yang mengambilnya.",
        "Update Anomaly: Perubahan nama dosen mengharuskan update puluhan baris sekaligus.",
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
      title: "1NF — First Normal Form (Atomic Values & Composite Key)",
      bannerClass: "is-warn",
      summary: "Setiap sel hanya menyimpan tepat 1 nilai atomik (repeating groups dipecah menjadi baris terpisah) dan ditentukan Composite Primary Key (nim, kode_mk).",
      dependencies: [
        "PK Gabungan: (nim, kode_mk) -> seluruh atribut lain.",
        "Partial Dependency masih ada: nama & prodi hanya bergantung pada nim.",
        "Partial Dependency masih ada: nama_mk, sks, dosen hanya bergantung pada kode_mk."
      ],
      anomalies: [
        "Redundansi Tinggi: Nama mahasiswa & IPK tetap diulang di setiap MK yang diambil.",
        "Update Anomaly: Jika Raka pindah kota atau IPK berubah, seluruh baris KRS miliknya harus diubah."
      ],
      tables: [
        {
          name: "krs_1nf",
          badge: "PK: (nim, kode_mk)",
          headers: ["nim [PK]", "kode_mk [PK]", "nama", "prodi_ketua", "nama_mk", "sks", "nilai_angka"],
          rows: [
            ["A12.2023.07001", "SI201", "Raka Pratama", "SI - Dr. Aris", "Sistem Basis Data", "4", "92"],
            ["A12.2023.07001", "SI204", "Raka Pratama", "SI - Dr. Aris", "Analisis Proses Bisnis", "3", "86"],
            ["A12.2023.07002", "SI201", "Nadia Kusuma", "SI - Dr. Aris", "Sistem Basis Data", "4", "95"],
            ["A12.2023.07003", "TI202", "Dimas Wijaya", "TI - Dr. Budi", "Algoritma & Struktur Data", "4", "88"]
          ]
        }
      ]
    },
    "2nf": {
      title: "2NF — Second Normal Form (Partial Dependency Removed)",
      bannerClass: "",
      summary: "Atribut non-key yang hanya bergantung pada sebagian Composite Key dipisah ke tabel master masing-masing (mahasiswa & mata_kuliah).",
      dependencies: [
        "mahasiswa: nim -> nama, prodi, kaprodi, ipk",
        "mata_kuliah: kode_mk -> nama_mk, sks, dosen_pengampu",
        "krs_nilai: (id_krs / nim, kode_mk) -> tahun_ajar, nilai_angka, nilai_huruf"
      ],
      anomalies: [
        "Sisa Transitive Dependency: nilai_huruf dapat diturunkan dari nilai_angka, atau prodi -> kaprodi pada tabel mahasiswa."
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
      title: "3NF — Third Normal Form (Transitive Dependency Eliminated)",
      bannerClass: "is-ok",
      summary: "Seluruh atribut non-key bergantung penuh dan langsung hanya pada Primary Key masing-masing tabel — siap dipakai pada sistem informasi produksi.",
      dependencies: [
        "mahasiswa (nim PK): setiap kolom bergantung langsung pada nim.",
        "mata_kuliah (kode_mk PK): sks, semester, dosen_pengampu, biaya_lab bergantung pada kode_mk.",
        "krs_nilai (id_krs PK, nim FK, kode_mk FK): menyimpan fakta transaksi akademik murni."
      ],
      anomalies: [
        "0 Insert Anomaly: MK baru atau mahasiswa baru dapat ditambah secara independen.",
        "0 Update Anomaly: Perubahan nama dosen atau IPK cukup 1 kali pada 1 baris.",
        "0 Delete Anomaly: Menghapus transaksi KRS tidak menghilangkan master mahasiswa/MK."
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

  // 4. UI State & Rendering
  const state = {
    lastResult: null,
    showChart: false,
    activePreset: PRESETS[0].id,
    activeNormStage: "0nf"
  };

  const els = {
    schemaCards: document.getElementById("schema-cards"),
    presetChips: document.getElementById("preset-chips"),
    sqlTextarea: document.getElementById("sql-textarea"),
    btnRun: document.getElementById("btn-run-sql"),
    btnFormat: document.getElementById("btn-format-sql"),
    btnClear: document.getElementById("btn-clear-sql"),
    btnExport: document.getElementById("btn-export-csv"),
    btnToggleChart: document.getElementById("btn-toggle-chart"),
    errBanner: document.getElementById("sql-error-banner"),
    statusText: document.getElementById("query-status-text"),
    kpiExecTime: document.getElementById("kpi-exec-time"),
    kpiResultCount: document.getElementById("kpi-result-count"),
    thead: document.getElementById("result-thead"),
    tbody: document.getElementById("result-tbody"),
    chartWrap: document.getElementById("result-chart-wrap"),
    chartTitle: document.getElementById("chart-title"),
    chartSubtitle: document.getElementById("chart-subtitle"),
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

  function renderSchemaExplorer() {
    els.schemaCards.innerHTML = Object.values(DB)
      .map((tbl) => {
        const colsHtml = tbl.columns
          .map((c) => {
            const badge =
              c.key === "PK"
                ? '<span class="key-badge key-pk">PK</span>'
                : c.key === "FK"
                ? '<span class="key-badge key-fk">FK</span>'
                : "";
            return `<li class="schema-col-item" data-insert="${tbl.label}.${c.name}" title="Sisipkan ${tbl.label}.${c.name}">
              <span class="col-name-wrap">${badge}<span class="col-name">${escapeHtml(c.name)}</span></span>
              <span class="col-type">${escapeHtml(c.type)}</span>
            </li>`;
          })
          .join("");
        return `<div class="schema-table-card">
          <div class="schema-table-head" data-preview="${tbl.label}" title="Klik untuk SELECT * FROM ${tbl.label}">
            <span class="schema-table-name">${escapeHtml(tbl.label)}</span>
            <span class="schema-row-count">${tbl.rows.length} baris</span>
          </div>
          <ul class="schema-col-list">${colsHtml}</ul>
        </div>`;
      })
      .join("");

    els.schemaCards.querySelectorAll("[data-preview]").forEach((el) => {
      el.addEventListener("click", () => {
        const tbl = el.getAttribute("data-preview");
        els.sqlTextarea.value = `SELECT * FROM ${tbl};`;
        state.activePreset = null;
        renderPresets();
        runCurrentSQL();
      });
    });

    els.schemaCards.querySelectorAll("[data-insert]").forEach((el) => {
      el.addEventListener("click", () => {
        const snippet = el.getAttribute("data-insert");
        const ta = els.sqlTextarea;
        const start = ta.selectionStart || ta.value.length;
        const end = ta.selectionEnd || ta.value.length;
        ta.value = ta.value.slice(0, start) + snippet + ta.value.slice(end);
        ta.focus();
      });
    });
  }

  function renderPresets() {
    els.presetChips.innerHTML = PRESETS.map(
      (p) => `<button type="button" class="preset-chip ${state.activePreset === p.id ? "active" : ""}" data-preset="${p.id}">${escapeHtml(p.label)}</button>`
    ).join("");

    els.presetChips.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-preset");
        const preset = PRESETS.find((x) => x.id === id);
        if (!preset) return;
        state.activePreset = id;
        els.sqlTextarea.value = preset.sql;
        renderPresets();
        runCurrentSQL();
      });
    });
  }

  function renderResultTable(res) {
    els.thead.innerHTML = `<tr>${res.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr>`;
    if (res.rows.length === 0) {
      els.tbody.innerHTML = `<tr><td colspan="${Math.max(1, res.columns.length)}" class="cell-null">Tidak ada baris yang memenuhi kondisi query.</td></tr>`;
    } else {
      els.tbody.innerHTML = res.rows
        .map((row) => {
          const cells = res.columns
            .map((col) => {
              const v = row[col];
              if (v === null || v === undefined) return `<td class="cell-null">NULL</td>`;
              if (typeof v === "number") return `<td class="cell-num">${v}</td>`;
              return `<td>${escapeHtml(v)}</td>`;
            })
            .join("");
          return `<tr>${cells}</tr>`;
        })
        .join("");
    }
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
      els.chartSubtitle.textContent = "Query saat ini tidak memiliki kolom numerik untuk diplot.";
      els.svgChart.innerHTML = "";
      return;
    }

    const items = res.rows.slice(0, 10).map((r) => ({
      label: String(r[labelCol] ?? "-"),
      value: Number(r[numCol] ?? 0)
    }));
    const maxVal = Math.max(...items.map((x) => x.value), 1);
    const barHeight = 26;
    const gap = 10;
    const padLeft = 170;
    const padRight = 70;
    const width = 680;
    const chartW = width - padLeft - padRight;
    const height = items.length * (barHeight + gap) + 20;

    const barsSvg = items
      .map((item, idx) => {
        const y = 10 + idx * (barHeight + gap);
        const w = Math.max(4, (item.value / maxVal) * chartW);
        const shortLabel = item.label.length > 22 ? item.label.slice(0, 21) + "…" : item.label;
        return `<g>
          <text x="${padLeft - 10}" y="${y + 17}" text-anchor="end" font-size="12" fill="#12263A" font-family="Inter, sans-serif">${escapeHtml(shortLabel)}</text>
          <rect x="${padLeft}" y="${y + 2}" width="${w.toFixed(1)}" height="${barHeight - 4}" rx="3" fill="#16587B" />
          <text x="${padLeft + w + 8}" y="${y + 17}" font-size="12" font-weight="600" fill="#12263A" font-family="monospace">${item.value}</text>
        </g>`;
      })
      .join("");

    els.chartWrap.classList.remove("hidden");
    els.chartTitle.textContent = `Distribusi ${numCol} berdasarkan ${labelCol}`;
    els.chartSubtitle.textContent = `Menampilkan ${items.length} baris teratas`;
    els.svgChart.innerHTML = `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width: ${width}px; height: auto;" role="img" aria-label="Grafik hasil query">${barsSvg}</svg>`;
  }

  function runCurrentSQL() {
    const sql = els.sqlTextarea.value.trim();
    els.errBanner.classList.add("hidden");
    try {
      const res = executeSQL(sql);
      state.lastResult = res;
      els.kpiExecTime.textContent = `${res.elapsedMs} ms`;
      els.kpiResultCount.textContent = `${res.rows.length} baris · ${res.columns.length} kolom`;
      els.statusText.textContent = `Berhasil mengembalikan ${res.rows.length} baris dalam ${res.elapsedMs} ms.`;
      renderResultTable(res);
      renderResultChart(res);
    } catch (err) {
      els.errBanner.textContent = `SQL Error: ${err.message}`;
      els.errBanner.classList.remove("hidden");
      els.statusText.textContent = "Eksekusi gagal. Periksa sintaks SQL Anda.";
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

  // 5. Render Normalization Walkthrough
  function renderNormStage(stageKey) {
    state.activeNormStage = stageKey;
    document.querySelectorAll(".step-pill").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-stage") === stageKey);
    });
    const st = NORM_STAGES[stageKey];
    const tablesHtml = st.tables
      .map((t) => {
        const head = `<tr>${t.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>`;
        const body = t.rows
          .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="norm-table-card">
          <div class="norm-table-title">
            <span>${escapeHtml(t.name)}</span>
            <span class="badge-soft">${escapeHtml(t.badge)}</span>
          </div>
          <div class="table-scroll" style="border:0;border-radius:0;">
            <table class="data-table"><thead>${head}</thead><tbody>${body}</tbody></table>
          </div>
        </div>`;
      })
      .join("");

    els.normContent.innerHTML = `
      <div class="norm-banner ${st.bannerClass}">
        <h3>${escapeHtml(st.title)}</h3>
        <p>${escapeHtml(st.summary)}</p>
      </div>
      <div class="norm-meta-grid">
        <div class="norm-meta-box">
          <h4>Ketergantungan Fungsional (FD)</h4>
          <ul>${st.dependencies.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
        </div>
        <div class="norm-meta-box">
          <h4>Status Anomali &amp; Integritas</h4>
          <ul>${st.anomalies.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="norm-tables-grid">${tablesHtml}</div>
    `;
  }

  // 6. Render ERD & Data Dictionary
  function renderERD() {
    els.erdDiagram.innerHTML = `
      <svg viewBox="0 0 880 260" width="100%" style="max-width: 880px; height: auto;" role="img" aria-label="Entity Relationship Diagram 3NF">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#D99B06" />
          </marker>
        </defs>
        <!-- Lines -->
        <line x1="250" y1="125" x2="330" y2="125" stroke="#D99B06" stroke-width="2" marker-end="url(#arrow)" />
        <text x="275" y="114" font-size="12" font-weight="700" fill="#171717" font-family="monospace">1 : N</text>
        <line x1="630" y1="125" x2="550" y2="125" stroke="#D99B06" stroke-width="2" marker-end="url(#arrow)" />
        <text x="572" y="114" font-size="12" font-weight="700" fill="#171717" font-family="monospace">N : 1</text>

        <!-- Entity 1: mahasiswa -->
        <rect x="20" y="25" width="230" height="205" rx="10" fill="#FFFFFF" stroke="#171717" stroke-width="1.5" />
        <rect x="20" y="25" width="230" height="34" rx="10" fill="#171717" />
        <text x="34" y="47" font-size="13" font-weight="700" fill="#F2B91D" font-family="monospace">mahasiswa</text>
        <text x="34" y="80" font-size="12" font-weight="700" fill="#A67600" font-family="monospace">PK  nim</text>
        <text x="34" y="104" font-size="12" fill="#171717" font-family="monospace">    nama</text>
        <text x="34" y="128" font-size="12" fill="#171717" font-family="monospace">    prodi</text>
        <text x="34" y="152" font-size="12" fill="#171717" font-family="monospace">    angkatan</text>
        <text x="34" y="176" font-size="12" fill="#171717" font-family="monospace">    kota_asal</text>
        <text x="34" y="200" font-size="12" fill="#171717" font-family="monospace">    ipk</text>

        <!-- Entity 2: krs_nilai -->
        <rect x="330" y="25" width="220" height="205" rx="10" fill="#FFFFFF" stroke="#D99B06" stroke-width="2" />
        <rect x="330" y="25" width="220" height="34" rx="10" fill="#F2B91D" />
        <text x="344" y="47" font-size="13" font-weight="700" fill="#171717" font-family="monospace">krs_nilai</text>
        <text x="344" y="80" font-size="12" font-weight="700" fill="#171717" font-family="monospace">PK  id_krs</text>
        <text x="344" y="104" font-size="12" font-weight="700" fill="#A67600" font-family="monospace">FK  nim</text>
        <text x="344" y="128" font-size="12" font-weight="700" fill="#A67600" font-family="monospace">FK  kode_mk</text>
        <text x="344" y="152" font-size="12" fill="#171717" font-family="monospace">    tahun_ajar</text>
        <text x="344" y="176" font-size="12" fill="#171717" font-family="monospace">    nilai_angka</text>
        <text x="344" y="200" font-size="12" fill="#171717" font-family="monospace">    nilai_huruf</text>

        <!-- Entity 3: mata_kuliah -->
        <rect x="630" y="25" width="230" height="205" rx="10" fill="#FFFFFF" stroke="#171717" stroke-width="1.5" />
        <rect x="630" y="25" width="230" height="34" rx="10" fill="#171717" />
        <text x="644" y="47" font-size="13" font-weight="700" fill="#F2B91D" font-family="monospace">mata_kuliah</text>
        <text x="644" y="80" font-size="12" font-weight="700" fill="#A67600" font-family="monospace">PK  kode_mk</text>
        <text x="644" y="104" font-size="12" fill="#171717" font-family="monospace">    nama_mk</text>
        <text x="644" y="128" font-size="12" fill="#171717" font-family="monospace">    sks</text>
        <text x="644" y="152" font-size="12" fill="#171717" font-family="monospace">    semester</text>
        <text x="644" y="176" font-size="12" fill="#171717" font-family="monospace">    dosen_pengampu</text>
        <text x="644" y="200" font-size="12" fill="#171717" font-family="monospace">    biaya_lab</text>
      </svg>
    `;

    els.dictGrid.innerHTML = Object.values(DB)
      .map((tbl) => {
        const rows = tbl.columns
          .map(
            (c) => `<tr>
              <td><code>${escapeHtml(c.name)}</code></td>
              <td>${escapeHtml(c.type)}</td>
              <td>${escapeHtml(c.key || "-")}</td>
              <td>${escapeHtml(c.desc)}</td>
            </tr>`
          )
          .join("");
        return `<div class="dict-card">
          <h3>${escapeHtml(tbl.label)} (${tbl.rows.length} baris)</h3>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Kolom</th><th>Tipe</th><th>Key</th><th>Deskripsi</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>`;
      })
      .join("");
  }

  // 7. Tabs & Event Wiring
  function initTabs() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        document.querySelectorAll(".tab-btn").forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle("active", isMatch);
          b.setAttribute("aria-selected", String(isMatch));
        });
        document.querySelectorAll(".tab-panel").forEach((p) => {
          p.classList.toggle("active", p.id === `panel-${target}`);
        });
      });
    });

    document.querySelectorAll(".step-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderNormStage(btn.getAttribute("data-stage"));
      });
    });
  }

  function init() {
    const totalRows = Object.values(DB).reduce((acc, t) => acc + t.rows.length, 0);
    document.getElementById("kpi-tables").textContent = `${Object.keys(DB).length} Tabel`;
    document.getElementById("kpi-rows").textContent = `${totalRows} Baris`;

    renderSchemaExplorer();
    renderPresets();
    renderNormStage("0nf");
    renderERD();
    initTabs();

    els.sqlTextarea.value = PRESETS[0].sql;
    runCurrentSQL();

    els.btnRun.addEventListener("click", runCurrentSQL);
    els.btnFormat.addEventListener("click", formatSQL);
    els.btnClear.addEventListener("click", () => {
      state.activePreset = PRESETS[0].id;
      els.sqlTextarea.value = PRESETS[0].sql;
      renderPresets();
      runCurrentSQL();
    });
    els.btnExport.addEventListener("click", exportCSV);
    els.btnToggleChart.addEventListener("click", () => {
      state.showChart = !state.showChart;
      els.btnToggleChart.textContent = state.showChart ? "Sembunyikan Grafik" : "Grafik Agregasi";
      renderResultChart(state.lastResult);
    });
    els.sqlTextarea.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runCurrentSQL();
      }
    });
  }

  init();
})();
