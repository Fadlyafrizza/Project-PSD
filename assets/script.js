
const DATA = {"desa": {"dokter": {"2025": [{"kab": "KABUPATEN KUNINGAN", "tersedia": 207, "tidak": 154, "total": 361, "pct_tidak": 42.7}, {"kab": "KABUPATEN CIANJUR", "tersedia": 226, "tidak": 128, "total": 354, "pct_tidak": 36.2}, {"kab": "KABUPATEN TASIKMALAYA", "tersedia": 231, "tidak": 120, "total": 351, "pct_tidak": 34.2}, {"kab": "KABUPATEN GARUT", "tersedia": 292, "tidak": 129, "total": 421, "pct_tidak": 30.6}, {"kab": "KABUPATEN CIAMIS", "tersedia": 182, "tidak": 76, "total": 258, "pct_tidak": 29.5}, {"kab": "KABUPATEN MAJALENGKA", "tersedia": 241, "tidak": 89, "total": 330, "pct_tidak": 27.0}, {"kab": "KABUPATEN PURWAKARTA", "tersedia": 138, "tidak": 45, "total": 183, "pct_tidak": 24.6}, {"kab": "KABUPATEN SUKABUMI", "tersedia": 304, "tidak": 77, "total": 381, "pct_tidak": 20.2}, {"kab": "KABUPATEN CIREBON", "tersedia": 334, "tidak": 78, "total": 412, "pct_tidak": 18.9}, {"kab": "KABUPATEN KARAWANG", "tersedia": 255, "tidak": 42, "total": 297, "pct_tidak": 14.1}, {"kab": "KABUPATEN SUBANG", "tersedia": 214, "tidak": 31, "total": 245, "pct_tidak": 12.7}, {"kab": "KABUPATEN SUMEDANG", "tersedia": 236, "tidak": 34, "total": 270, "pct_tidak": 12.6}, {"kab": "KOTA BANJAR", "tersedia": 14, "tidak": 2, "total": 16, "pct_tidak": 12.5}, {"kab": "KABUPATEN INDRAMAYU", "tersedia": 272, "tidak": 37, "total": 309, "pct_tidak": 12.0}, {"kab": "KABUPATEN BANDUNG BARAT", "tersedia": 147, "tidak": 18, "total": 165, "pct_tidak": 10.9}, {"kab": "KABUPATEN BANDUNG", "tersedia": 241, "tidak": 29, "total": 270, "pct_tidak": 10.7}, {"kab": "KABUPATEN BEKASI", "tersedia": 161, "tidak": 18, "total": 179, "pct_tidak": 10.1}, {"kab": "KABUPATEN PANGANDARAN", "tersedia": 84, "tidak": 9, "total": 93, "pct_tidak": 9.7}, {"kab": "KABUPATEN BOGOR", "tersedia": 391, "tidak": 25, "total": 416, "pct_tidak": 6.0}], "2026": [{"kab": "KABUPATEN KUNINGAN", "tersedia": 217, "tidak": 144, "total": 361, "pct_tidak": 39.9}, {"kab": "KABUPATEN TASIKMALAYA", "tersedia": 225, "tidak": 126, "total": 351, "pct_tidak": 35.9}, {"kab": "KABUPATEN GARUT", "tersedia": 282, "tidak": 139, "total": 421, "pct_tidak": 33.0}, {"kab": "KABUPATEN CIANJUR", "tersedia": 239, "tidak": 115, "total": 354, "pct_tidak": 32.5}, {"kab": "KABUPATEN MAJALENGKA", "tersedia": 246, "tidak": 84, "total": 330, "pct_tidak": 25.5}, {"kab": "KABUPATEN CIAMIS", "tersedia": 196, "tidak": 62, "total": 258, "pct_tidak": 24.0}, {"kab": "KABUPATEN PURWAKARTA", "tersedia": 140, "tidak": 43, "total": 183, "pct_tidak": 23.5}, {"kab": "KABUPATEN PANGANDARAN", "tersedia": 73, "tidak": 20, "total": 93, "pct_tidak": 21.5}, {"kab": "KABUPATEN SUKABUMI", "tersedia": 300, "tidak": 81, "total": 381, "pct_tidak": 21.3}, {"kab": "KABUPATEN CIREBON", "tersedia": 339, "tidak": 73, "total": 412, "pct_tidak": 17.7}, {"kab": "KABUPATEN KARAWANG", "tersedia": 248, "tidak": 49, "total": 297, "pct_tidak": 16.5}, {"kab": "KABUPATEN SUBANG", "tersedia": 207, "tidak": 38, "total": 245, "pct_tidak": 15.5}, {"kab": "KABUPATEN SUMEDANG", "tersedia": 236, "tidak": 34, "total": 270, "pct_tidak": 12.6}, {"kab": "KABUPATEN BANDUNG BARAT", "tersedia": 146, "tidak": 19, "total": 165, "pct_tidak": 11.5}, {"kab": "KABUPATEN INDRAMAYU", "tersedia": 274, "tidak": 35, "total": 309, "pct_tidak": 11.3}, {"kab": "KABUPATEN BANDUNG", "tersedia": 246, "tidak": 24, "total": 270, "pct_tidak": 8.9}, {"kab": "KABUPATEN BEKASI", "tersedia": 165, "tidak": 14, "total": 179, "pct_tidak": 7.8}, {"kab": "KABUPATEN BOGOR", "tersedia": 393, "tidak": 23, "total": 416, "pct_tidak": 5.5}, {"kab": "KOTA BANJAR", "tersedia": 16, "tidak": 0, "total": 16, "pct_tidak": 0.0}]}, "bidan": {"2025": [{"kab": "KABUPATEN BANDUNG BARAT", "tersedia": 164, "tidak": 1, "total": 165, "pct_tidak": 0.6}, {"kab": "KABUPATEN PURWAKARTA", "tersedia": 182, "tidak": 1, "total": 183, "pct_tidak": 0.5}, {"kab": "KABUPATEN BANDUNG", "tersedia": 269, "tidak": 1, "total": 270, "pct_tidak": 0.4}, {"kab": "KABUPATEN INDRAMAYU", "tersedia": 308, "tidak": 1, "total": 309, "pct_tidak": 0.3}, {"kab": "KABUPATEN KARAWANG", "tersedia": 296, "tidak": 1, "total": 297, "pct_tidak": 0.3}, {"kab": "KABUPATEN BEKASI", "tersedia": 179, "tidak": 0, "total": 179, "pct_tidak": 0.0}, {"kab": "KABUPATEN BOGOR", "tersedia": 416, "tidak": 0, "total": 416, "pct_tidak": 0.0}, {"kab": "KABUPATEN CIAMIS", "tersedia": 258, "tidak": 0, "total": 258, "pct_tidak": 0.0}, {"kab": "KABUPATEN CIANJUR", "tersedia": 354, "tidak": 0, "total": 354, "pct_tidak": 0.0}, {"kab": "KABUPATEN CIREBON", "tersedia": 412, "tidak": 0, "total": 412, "pct_tidak": 0.0}, {"kab": "KABUPATEN GARUT", "tersedia": 421, "tidak": 0, "total": 421, "pct_tidak": 0.0}, {"kab": "KABUPATEN KUNINGAN", "tersedia": 361, "tidak": 0, "total": 361, "pct_tidak": 0.0}, {"kab": "KABUPATEN MAJALENGKA", "tersedia": 330, "tidak": 0, "total": 330, "pct_tidak": 0.0}, {"kab": "KABUPATEN PANGANDARAN", "tersedia": 93, "tidak": 0, "total": 93, "pct_tidak": 0.0}, {"kab": "KABUPATEN SUBANG", "tersedia": 245, "tidak": 0, "total": 245, "pct_tidak": 0.0}, {"kab": "KABUPATEN SUKABUMI", "tersedia": 381, "tidak": 0, "total": 381, "pct_tidak": 0.0}, {"kab": "KABUPATEN SUMEDANG", "tersedia": 270, "tidak": 0, "total": 270, "pct_tidak": 0.0}, {"kab": "KABUPATEN TASIKMALAYA", "tersedia": 351, "tidak": 0, "total": 351, "pct_tidak": 0.0}, {"kab": "KOTA BANJAR", "tersedia": 16, "tidak": 0, "total": 16, "pct_tidak": 0.0}], "2026": [{"kab": "KOTA BANJAR", "tersedia": 15, "tidak": 1, "total": 16, "pct_tidak": 6.2}, {"kab": "KABUPATEN PANGANDARAN", "tersedia": 92, "tidak": 1, "total": 93, "pct_tidak": 1.1}, {"kab": "KABUPATEN BANDUNG BARAT", "tersedia": 164, "tidak": 1, "total": 165, "pct_tidak": 0.6}, {"kab": "KABUPATEN BEKASI", "tersedia": 178, "tidak": 1, "total": 179, "pct_tidak": 0.6}, {"kab": "KABUPATEN INDRAMAYU", "tersedia": 307, "tidak": 2, "total": 309, "pct_tidak": 0.6}, {"kab": "KABUPATEN PURWAKARTA", "tersedia": 182, "tidak": 1, "total": 183, "pct_tidak": 0.5}, {"kab": "KABUPATEN SUBANG", "tersedia": 244, "tidak": 1, "total": 245, "pct_tidak": 0.4}, {"kab": "KABUPATEN KARAWANG", "tersedia": 296, "tidak": 1, "total": 297, "pct_tidak": 0.3}, {"kab": "KABUPATEN MAJALENGKA", "tersedia": 329, "tidak": 1, "total": 330, "pct_tidak": 0.3}, {"kab": "KABUPATEN SUKABUMI", "tersedia": 380, "tidak": 1, "total": 381, "pct_tidak": 0.3}, {"kab": "KABUPATEN BANDUNG", "tersedia": 270, "tidak": 0, "total": 270, "pct_tidak": 0.0}, {"kab": "KABUPATEN BOGOR", "tersedia": 416, "tidak": 0, "total": 416, "pct_tidak": 0.0}, {"kab": "KABUPATEN CIAMIS", "tersedia": 258, "tidak": 0, "total": 258, "pct_tidak": 0.0}, {"kab": "KABUPATEN CIANJUR", "tersedia": 354, "tidak": 0, "total": 354, "pct_tidak": 0.0}, {"kab": "KABUPATEN CIREBON", "tersedia": 412, "tidak": 0, "total": 412, "pct_tidak": 0.0}, {"kab": "KABUPATEN GARUT", "tersedia": 421, "tidak": 0, "total": 421, "pct_tidak": 0.0}, {"kab": "KABUPATEN KUNINGAN", "tersedia": 361, "tidak": 0, "total": 361, "pct_tidak": 0.0}, {"kab": "KABUPATEN SUMEDANG", "tersedia": 270, "tidak": 0, "total": 270, "pct_tidak": 0.0}, {"kab": "KABUPATEN TASIKMALAYA", "tersedia": 351, "tidak": 0, "total": 351, "pct_tidak": 0.0}]}, "nakes_lain": {"2025": [{"kab": "KABUPATEN BANDUNG BARAT", "tersedia": 128, "tidak": 37, "total": 165, "pct_tidak": 22.4}, {"kab": "KABUPATEN KUNINGAN", "tersedia": 288, "tidak": 73, "total": 361, "pct_tidak": 20.2}, {"kab": "KABUPATEN CIANJUR", "tersedia": 285, "tidak": 69, "total": 354, "pct_tidak": 19.5}, {"kab": "KABUPATEN MAJALENGKA", "tersedia": 267, "tidak": 63, "total": 330, "pct_tidak": 19.1}, {"kab": "KABUPATEN GARUT", "tersedia": 345, "tidak": 76, "total": 421, "pct_tidak": 18.1}, {"kab": "KABUPATEN BEKASI", "tersedia": 150, "tidak": 29, "total": 179, "pct_tidak": 16.2}, {"kab": "KABUPATEN BANDUNG", "tersedia": 231, "tidak": 39, "total": 270, "pct_tidak": 14.4}, {"kab": "KABUPATEN CIREBON", "tersedia": 354, "tidak": 58, "total": 412, "pct_tidak": 14.1}, {"kab": "KABUPATEN SUBANG", "tersedia": 212, "tidak": 33, "total": 245, "pct_tidak": 13.5}, {"kab": "KABUPATEN SUKABUMI", "tersedia": 330, "tidak": 51, "total": 381, "pct_tidak": 13.4}, {"kab": "KABUPATEN TASIKMALAYA", "tersedia": 304, "tidak": 47, "total": 351, "pct_tidak": 13.4}, {"kab": "KABUPATEN INDRAMAYU", "tersedia": 270, "tidak": 39, "total": 309, "pct_tidak": 12.6}, {"kab": "KABUPATEN KARAWANG", "tersedia": 260, "tidak": 37, "total": 297, "pct_tidak": 12.5}, {"kab": "KOTA BANJAR", "tersedia": 14, "tidak": 2, "total": 16, "pct_tidak": 12.5}, {"kab": "KABUPATEN SUMEDANG", "tersedia": 241, "tidak": 29, "total": 270, "pct_tidak": 10.7}, {"kab": "KABUPATEN BOGOR", "tersedia": 372, "tidak": 44, "total": 416, "pct_tidak": 10.6}, {"kab": "KABUPATEN PURWAKARTA", "tersedia": 165, "tidak": 18, "total": 183, "pct_tidak": 9.8}, {"kab": "KABUPATEN CIAMIS", "tersedia": 238, "tidak": 20, "total": 258, "pct_tidak": 7.8}, {"kab": "KABUPATEN PANGANDARAN", "tersedia": 86, "tidak": 7, "total": 93, "pct_tidak": 7.5}], "2026": [{"kab": "KABUPATEN BANDUNG BARAT", "tersedia": 128, "tidak": 37, "total": 165, "pct_tidak": 22.4}, {"kab": "KABUPATEN KUNINGAN", "tersedia": 283, "tidak": 78, "total": 361, "pct_tidak": 21.6}, {"kab": "KABUPATEN CIANJUR", "tersedia": 287, "tidak": 67, "total": 354, "pct_tidak": 18.9}, {"kab": "KABUPATEN GARUT", "tersedia": 346, "tidak": 75, "total": 421, "pct_tidak": 17.8}, {"kab": "KABUPATEN MAJALENGKA", "tersedia": 275, "tidak": 55, "total": 330, "pct_tidak": 16.7}, {"kab": "KABUPATEN SUKABUMI", "tersedia": 323, "tidak": 58, "total": 381, "pct_tidak": 15.2}, {"kab": "KABUPATEN SUBANG", "tersedia": 208, "tidak": 37, "total": 245, "pct_tidak": 15.1}, {"kab": "KABUPATEN TASIKMALAYA", "tersedia": 300, "tidak": 51, "total": 351, "pct_tidak": 14.5}, {"kab": "KABUPATEN PANGANDARAN", "tersedia": 81, "tidak": 12, "total": 93, "pct_tidak": 12.9}, {"kab": "KABUPATEN BANDUNG", "tersedia": 236, "tidak": 34, "total": 270, "pct_tidak": 12.6}, {"kab": "KABUPATEN CIREBON", "tersedia": 360, "tidak": 52, "total": 412, "pct_tidak": 12.6}, {"kab": "KABUPATEN BEKASI", "tersedia": 157, "tidak": 22, "total": 179, "pct_tidak": 12.3}, {"kab": "KABUPATEN KARAWANG", "tersedia": 261, "tidak": 36, "total": 297, "pct_tidak": 12.1}, {"kab": "KABUPATEN BOGOR", "tersedia": 378, "tidak": 38, "total": 416, "pct_tidak": 9.1}, {"kab": "KABUPATEN INDRAMAYU", "tersedia": 281, "tidak": 28, "total": 309, "pct_tidak": 9.1}, {"kab": "KABUPATEN PURWAKARTA", "tersedia": 167, "tidak": 16, "total": 183, "pct_tidak": 8.7}, {"kab": "KABUPATEN CIAMIS", "tersedia": 236, "tidak": 22, "total": 258, "pct_tidak": 8.5}, {"kab": "KABUPATEN SUMEDANG", "tersedia": 250, "tidak": 20, "total": 270, "pct_tidak": 7.4}, {"kab": "KOTA BANJAR", "tersedia": 15, "tidak": 1, "total": 16, "pct_tidak": 6.2}]}}, "pkm_trend": {"ATLM": {"2020": 832, "2021": 1214, "2022": 1223, "2023": 1398, "2024": 1541, "2025": 1913}, "BIDAN": {"2020": 14067, "2021": 16953, "2022": 17334, "2023": 16774, "2024": 17814, "2025": 17307}, "DOKTER": {"2020": 2295, "2021": 2903, "2022": 2938, "2023": 2922, "2024": 3203, "2025": 3534}, "DOKTER GIGI": {"2020": 879, "2021": 982, "2022": 946, "2023": 985, "2024": 1078, "2025": 1189}, "FARMASI": {"2020": 2340, "2021": 1844, "2022": 2133, "2023": 2077, "2024": 2313, "2025": 2274}, "GIZI": {"2020": 988, "2021": 1132, "2022": 1272, "2023": 1183, "2024": 1241, "2025": 1204}, "KESLING": {"2020": 1044, "2021": 1076, "2022": 1166, "2023": 1102, "2024": 1148, "2025": 1114}, "KESMAS": {"2020": 1214, "2021": 1612, "2022": 1782, "2023": 1788, "2024": 2028, "2025": 2047}, "PERAWAT": {"2020": 9059, "2021": 12066, "2022": 11605, "2023": 11032, "2024": 11683, "2025": 11411}}, "pkm_2025": [{"kab": "KABUPATEN BANDUNG", "total": 1787, "dokter": 216}, {"kab": "KABUPATEN BANDUNG BARAT", "total": 1157, "dokter": 115}, {"kab": "KABUPATEN BEKASI", "total": 1617, "dokter": 150}, {"kab": "KABUPATEN BOGOR", "total": 2743, "dokter": 277}, {"kab": "KABUPATEN CIAMIS", "total": 1561, "dokter": 116}, {"kab": "KABUPATEN CIANJUR", "total": 2154, "dokter": 108}, {"kab": "KABUPATEN CIREBON", "total": 2925, "dokter": 201}, {"kab": "KABUPATEN GARUT", "total": 3190, "dokter": 156}, {"kab": "KABUPATEN INDRAMAYU", "total": 1925, "dokter": 118}, {"kab": "KABUPATEN KARAWANG", "total": 1852, "dokter": 169}, {"kab": "KABUPATEN KUNINGAN", "total": 1494, "dokter": 88}, {"kab": "KABUPATEN MAJALENGKA", "total": 1612, "dokter": 89}, {"kab": "KABUPATEN PANGANDARAN", "total": 1078, "dokter": 48}, {"kab": "KABUPATEN PURWAKARTA", "total": 971, "dokter": 87}, {"kab": "KABUPATEN SUBANG", "total": 1817, "dokter": 116}, {"kab": "KABUPATEN SUKABUMI", "total": 2412, "dokter": 182}, {"kab": "KABUPATEN SUMEDANG", "total": 1653, "dokter": 122}, {"kab": "KABUPATEN TASIKMALAYA", "total": 2347, "dokter": 42}, {"kab": "KOTA BANDUNG", "total": 1666, "dokter": 229}, {"kab": "KOTA BANJAR", "total": 366, "dokter": 25}, {"kab": "KOTA BEKASI", "total": 1315, "dokter": 188}, {"kab": "KOTA BOGOR", "total": 811, "dokter": 120}, {"kab": "KOTA CIMAHI", "total": 379, "dokter": 75}, {"kab": "KOTA CIREBON", "total": 648, "dokter": 92}, {"kab": "KOTA DEPOK", "total": 1153, "dokter": 239}, {"kab": "KOTA SUKABUMI", "total": 345, "dokter": 67}, {"kab": "KOTA TASIKMALAYA", "total": 1015, "dokter": 99}], "nakesmas_trend": {"2016": 1200, "2017": 1296, "2018": 1542, "2019": 2099, "2020": 2083, "2021": 2217, "2022": 2937, "2023": 3018, "2024": 3636, "2025": 3912}, "faskes_kab": {"Subang (2024)": [{"jenis": "Rumah Sakit", "jumlah": 10}, {"jenis": "Rumah Sakit Khusus", "jumlah": 1}, {"jenis": "Klinik Pratama", "jumlah": 122}, {"jenis": "Rumah Bersalin", "jumlah": 0}, {"jenis": "Puskesmas", "jumlah": 40}, {"jenis": "Puskesmas Pembantu", "jumlah": 52}, {"jenis": "Posyandu", "jumlah": 1928}, {"jenis": "Klinik Utama", "jumlah": 7}, {"jenis": "Polindes", "jumlah": 111}], "Sukabumi (2024)": [{"jenis": "Rumah Sakit Umum", "jumlah": 9}, {"jenis": "Rumah Sakit Khusus", "jumlah": 0}, {"jenis": "Puskesmas Rawat Inap", "jumlah": 10}, {"jenis": "Puskesmas Non Rawat Inap", "jumlah": 48}, {"jenis": "Puskesmas Keliling", "jumlah": 54}, {"jenis": "Puskesmas Pembantu", "jumlah": 170}, {"jenis": "Apotek", "jumlah": 206}, {"jenis": "Toko Obat", "jumlah": 18}, {"jenis": "Klinik Pratama", "jumlah": 100}, {"jenis": "Klinik Utama", "jumlah": 9}, {"jenis": "Unit Transfusi Darah", "jumlah": 2}, {"jenis": "Laboratorium Kesehatan", "jumlah": 3}]}, "faskes_kec": {"Bandung Wetan": {"total": 135, "years": [2019, 2022, 2023, 2024, 2025], "kelurahan": {"CITARUM": 75, "TAMAN SARI": 43, "CIHAPIT": 17}}, "Cibeunying Kidul": {"total": 290, "years": [2019, 2020, 2021, 2022, 2023, 2024, 2025], "kelurahan": {"CIKUTRA": 128, "PASIRLAYUNG": 75, "PADASUKA": 64, "CICADAS": 20, "SUKAMAJU": 3}}, "Cicendo": {"total": 203, "years": [2019, 2020, 2021, 2022, 2023, 2024, 2025], "kelurahan": {"PASIRKALIKI": 47, "SUKARAJA": 41, "PAMOYANAN": 33, "PAJAJARAN": 31, "HUSEIN SASTRANEGARA": 28, "ARJUNA": 23}}}};

(function () {
  'use strict';

  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canAnimate = hasGsap && !reduceMotion;
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var C = {
    ink: '#161411', ink2: '#2C2823', muted: '#655E54', soft: '#A9A094',
    paper: '#F3EEE4', paperDeep: '#E8E1D3', paperLight: '#FAF7F0',
    barGray: '#CFC6B8', barGrayDark: '#B7AE9F',
    accent: '#E2471D', accentDeep: '#B3300C', accentBright: '#FF7045', accentSoft: '#F6CFC2',
    dark: '#14120F', onDark: '#F3EEE4', onDarkMuted: '#B8AFA2', lineDark: 'rgba(243,238,228,.17)'
  };

  function shortKab(name) {
    return name
      .replace(/^KABUPATEN\s+/, 'Kab. ')
      .replace(/^KOTA\s+/, 'Kota ')
      .replace(/\b([A-Z])([A-Z]+)\b/g, function (m, a, b) { return a + b.toLowerCase(); });
  }
  function titleCase(s) {
    return String(s).toLowerCase().replace(/(^|[\s\-])([a-z])/g, function (m, p, c) { return p + c.toUpperCase(); });
  }
  function fmtDec(v, dec) {
    var n = Number(v);
    if (typeof dec !== 'number') dec = 1;
    return isNaN(n) ? String(v) : n.toFixed(dec).replace('.', ',');
  }
  function escAttr(s) {
    return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function trackRefresh() {
    if (!hasGsap) return;
    window.setTimeout(function () { ScrollTrigger.refresh(); }, 80);
  }
  function clearChartTriggers(container) {
    if (!hasGsap) return;
    ScrollTrigger.getAll().forEach(function (st) {
      if (st.trigger === container) st.kill();
    });
  }

  function animateBars(container, immediate) {
    clearChartTriggers(container);
    if (!canAnimate) return;
    var bars = $$('.bar', container);
    if (!bars.length) return;
    var runNow = immediate || inViewNow(container);
    var common = { scaleX: 1, duration: 0.85, ease: 'power3.out', stagger: 0.032, transformOrigin: 'left center' };
    if (!runNow) common.scrollTrigger = { trigger: container, start: 'top 86%', once: true };
    gsap.fromTo(bars, { scaleX: 0 }, common);
  }

  function animateTrend(container, immediate) {
    clearChartTriggers(container);
    if (!canAnimate) return;
    var runNow = immediate || inViewNow(container);
    var common = { trigger: container, start: 'top 82%', once: true };
    var lines = $$('.line-series', container);
    lines.forEach(function (line, idx) {
      var len = 0;
      try { len = line.getTotalLength(); } catch (err) { len = 0; }
      if (!len) return;
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      var vars = {
        strokeDashoffset: 0,
        duration: runNow ? 0.8 : 1.05,
        ease: runNow ? 'power2.out' : 'power2.inOut',
        delay: idx * (runNow ? 0.03 : 0.055),
        overwrite: true
      };
      if (!runNow) vars.scrollTrigger = common;
      gsap.to(line, vars);
    });
    var dots = $$('.line-dot', container);
    if (dots.length) {
      var dotVars = { scale: 1, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'back.out(2)', delay: immediate ? 0.12 : 0.3, clearProps: 'opacity' };
      if (!runNow) dotVars.scrollTrigger = common;
      gsap.fromTo(dots, { scale: 0, opacity: 0 }, dotVars);
    }
  }

  function animateScatter(container, immediate) {
    clearChartTriggers(container);
    if (!canAnimate) return;
    var common = { trigger: container, start: 'top 84%', once: true };
    var dots = $$('.scatter-dot', container);
    var labels = $$('.scatter-label', container);
    /* Toggle yang diklik saat grafik sudah terlihat langsung dianimasikan
       (tanpa menunggu ScrollTrigger); fromTo eksplisit: nilai akhir opacity/scale
       tidak dibaca dari style, dan clearProps mengembalikan kontrol opacity ke CSS. */
    var runNow = immediate || inViewNow(container);
    var trigger = runNow ? null : common;
    if (dots.length) {
      gsap.fromTo(dots, { scale: 0, opacity: 0 }, {
        scale: 1, opacity: 1, duration: 0.5, stagger: 0.026, ease: 'back.out(1.8)',
        clearProps: 'opacity', scrollTrigger: trigger
      });
    }
    if (labels.length) {
      gsap.fromTo(labels, { opacity: 0 }, {
        opacity: 1, duration: 0.4, stagger: 0.05, delay: 0.25, clearProps: 'opacity',
        scrollTrigger: trigger
      });
    }
    var zones = $$('.scatter-zone', container);
    if (zones.length) {
      gsap.fromTo(zones, { opacity: 0 }, {
        opacity: 1, duration: 0.65, clearProps: 'opacity',
        scrollTrigger: trigger
      });
    }
  }

  /* ------------------------------------------------------------------------
     GRAFIK 1 — LAYANAN DESA (batang horizontal)
     ------------------------------------------------------------------------ */
  var desaType = 'dokter';
  var desaYear = '2026';
  var DESA_LABELS = { dokter: 'layanan dokter', bidan: 'layanan bidan', nakes_lain: 'nakes lainnya' };

  function renderDesaChart(immediate) {
    var container = $('#chart-desa');
    if (!container) return;
    var rows = DATA.desa[desaType][desaYear];
    var totalDesa = rows.reduce(function (a, b) { return a + b.total; }, 0);
    var totalTidak = rows.reduce(function (a, b) { return a + b.tidak; }, 0);
    var avgNum = totalTidak / totalDesa * 100;
    var avgPct = fmtDec(avgNum, 1);
    var label = DESA_LABELS[desaType];

    var narrative = $('#desa-narrative');
    if (narrative) {
      narrative.innerHTML = 'Pada tahun <strong>' + desaYear + '</strong>, dari <strong>' + totalDesa.toLocaleString('id-ID') +
        '</strong> desa yang tercatat di 19 kabupaten, terdapat <strong>' + totalTidak.toLocaleString('id-ID') + ' desa (' + avgPct +
        '%)</strong> tanpa ' + label + '. Batang oranye menandai wilayah dengan kesenjangan di atas 30%.';
    }
    var figure = $('#desa-figure');
    if (figure) figure.textContent = totalTidak.toLocaleString('id-ID');
    var figureLabel = $('#desa-figure-label');
    if (figureLabel) figureLabel.textContent = 'tanpa ' + label + ' · ' + desaYear;
    var summary = $('#desa-summary-stat');
    if (summary) summary.textContent = 'Total Tanpa Layanan: ' + totalTidak.toLocaleString('id-ID') + ' / ' + totalDesa.toLocaleString('id-ID') + ' desa (' + avgPct + '%)';

    var W = Math.max(280, Math.round(container.clientWidth || 720));
    var narrow = W < 560;
    var rowH = narrow ? 36 : 27;
    var padL = narrow ? 102 : Math.min(178, Math.max(150, W * 0.22));
    var padR = narrow ? 98 : Math.min(170, Math.max(132, W * 0.2));
    var padT = 24;
    var padB = 30;
    var H = padT + rows.length * rowH + padB;
    var maxVal = Math.max(45, Math.max.apply(null, rows.map(function (r) { return r.pct_tidak; }))) * 1.05;
    var plotW = W - padL - padR;
    var barH = narrow ? 15 : 17;
    var nameSize = narrow ? 10.6 : 12;
    var labelSize = narrow ? 10.2 : 11.4;

    var avgX = padL + (avgNum / maxVal) * plotW;
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="presentation" aria-hidden="true" focusable="false" style="max-width:' + W + 'px;font-family:var(--font-sans);">';
    svg += '<line x1="' + avgX.toFixed(1) + '" y1="' + (padT - 8) + '" x2="' + avgX.toFixed(1) + '" y2="' + (H - padB + 8) + '" stroke="' + C.muted + '" stroke-width="1.1" stroke-dasharray="4 3"/>';
    svg += '<text x="' + (avgX + 5).toFixed(1) + '" y="' + (H - 9) + '" font-size="' + (narrow ? 9.8 : 10.8) + '" font-weight="600" fill="' + C.muted + '">Rata-rata: ' + avgPct + '%</text>';

    rows.forEach(function (r, i) {
      var y = padT + i * rowH;
      var cy = y + rowH / 2;
      var bw = Math.max(2, (r.pct_tidak / maxVal) * plotW);
      var urgent = r.pct_tidak >= 30;
      var fill = urgent ? C.accent : C.barGray;
      var txtColor = urgent ? C.accentDeep : C.muted;
      var shortName = shortKab(r.kab);
      var pctNum = fmtDec(r.pct_tidak, 1);
      var pctTxt = pctNum + '% (' + r.tidak + '/' + r.total + ')';
      var tip = '<strong>' + escHtml(shortName) + ' (' + desaYear + ')</strong><br/>Tanpa ' + label + ': <b>' + r.tidak + '</b> dari ' + r.total + ' desa (' + pctNum + '%)<br/>Tersedia: ' + r.tersedia + ' desa';
      svg += '<g class="tip-target bar-row" tabindex="0" role="img" aria-label="' + escAttr(shortName + ', ' + desaYear + ': ' + pctTxt + ' desa tanpa ' + label) + '" data-tip="' + escAttr(tip) + '">';
      svg += '<rect x="0" y="' + y + '" width="' + W + '" height="' + rowH + '" fill="transparent"/>';
      svg += '<text x="' + (padL - 10) + '" y="' + (cy + 4).toFixed(1) + '" text-anchor="end" font-size="' + nameSize + '" font-weight="' + (urgent ? '700' : '500') + '" fill="' + (urgent ? C.ink : C.ink2) + '">' + escHtml(shortName) + '</text>';
      svg += '<rect class="bar" x="' + padL + '" y="' + (cy - barH / 2).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + barH + '" fill="' + fill + '"/>';
      /* Halo warna kertas: garis acuan 30% tidak memotong angka label. */
      svg += '<text x="' + (padL + bw + 6).toFixed(1) + '" y="' + (cy + 4).toFixed(1) + '" font-size="' + labelSize + '" font-family="var(--font-mono)" font-weight="' + (urgent ? '600' : '400') + '" fill="' + txtColor + '" paint-order="stroke" stroke="' + C.paperLight + '" stroke-width="5" stroke-linejoin="round">' + pctTxt + '</text>';
      svg += '</g>';
    });
    svg += '</svg>';
    container.innerHTML = svg;
    container.setAttribute('aria-label', 'Grafik batang: pada ' + desaYear + ', ' + totalTidak.toLocaleString('id-ID') + ' dari ' + totalDesa.toLocaleString('id-ID') + ' desa tanpa ' + label + ' (' + avgPct + '%). ' + rows.length + ' kabupaten diurutkan dari persentase tertinggi.');
    animateBars(container, immediate);
  }
  
  var trendMode = 'pkm';

  function renderTrendChart(immediate) {
    var container = $('#chart-trend');
    if (!container) return;
    var narrative = $('#trend-narrative');
    var W = Math.max(280, Math.round(container.clientWidth || 900));
    var narrow = W < 620;
    var H = narrow ? 320 : 430;
    var padL = narrow ? 42 : 64;
    var padR = narrow ? 110 : 178;
    var padT = narrow ? 20 : 26;
    var padB = narrow ? 34 : 42;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var axisSize = narrow ? 9.6 : 11;
    var labelSize = narrow ? 10.2 : 11.8;
    var svg;
    var aria;

    if (trendMode === 'pkm') {
      if (narrative) {
        narrative.innerHTML = 'Antara 2020–2025, jumlah dokter Puskesmas tumbuh dari <strong>2.295</strong> menjadi <strong>3.534 orang (+54,0%)</strong>. Namun jumlah ini tetap jauh di bawah <strong>Bidan (17.307)</strong> dan <strong>Perawat (11.411)</strong>.';
      }
      var years = ['2020', '2021', '2022', '2023', '2024', '2025'];
      var maxY = 19500;
      var styles = {
        BIDAN: { color: C.onDark, w: 2.8, label: 'Bidan' },
        PERAWAT: { color: '#A79E91', w: 2.3, label: 'Perawat' },
        DOKTER: { color: C.accentBright, w: 3.2, label: 'Dokter Umum' }
      };
      var xPos = function (idx) { return padL + (idx / (years.length - 1)) * plotW; };
      var yPos = function (val) { return padT + plotH - (val / maxY) * plotH; };

      svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="presentation" aria-hidden="true" focusable="false" style="max-width:' + W + 'px;font-family:var(--font-sans);">';
      [0, 5000, 10000, 15000].forEach(function (val) {
        var y = yPos(val);
        svg += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="rgba(243,238,228,.12)" stroke-dasharray="3 4"/>';
        svg += '<text x="' + (padL - 9) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="' + axisSize + '" fill="' + C.onDarkMuted + '" font-family="var(--font-mono)">' + val.toLocaleString('id-ID') + '</text>';
      });

      Object.keys(DATA.pkm_trend).forEach(function (cat) {
        if (styles[cat]) return;
        var pts = years.map(function (yr, i) { return xPos(i).toFixed(1) + ',' + yPos(DATA.pkm_trend[cat][yr]).toFixed(1); }).join(' ');
        svg += '<polyline class="line-series" fill="none" stroke="rgba(243,238,228,.17)" stroke-width="1.2" points="' + pts + '"/>';
      });

      ['BIDAN', 'PERAWAT', 'DOKTER'].forEach(function (cat) {
        var st = styles[cat];
        var pts = years.map(function (yr, i) { return xPos(i).toFixed(1) + ',' + yPos(DATA.pkm_trend[cat][yr]).toFixed(1); }).join(' ');
        svg += '<polyline class="line-series" fill="none" stroke="' + st.color + '" stroke-width="' + st.w + '" stroke-linecap="round" stroke-linejoin="round" points="' + pts + '"/>';
        years.forEach(function (yr, i) {
          var v = DATA.pkm_trend[cat][yr];
          var tip = '<strong>' + st.label + ' (' + yr + ')</strong><br/>Total se-Jabar: <b>' + v.toLocaleString('id-ID') + '</b> orang';
          svg += '<circle class="line-dot tip-target" cx="' + xPos(i).toFixed(1) + '" cy="' + yPos(v).toFixed(1) + '" r="' + (narrow ? 3.6 : 4.6) + '" fill="' + st.color + '" stroke="' + C.dark + '" stroke-width="1.8" tabindex="0" role="img" aria-label="' + escAttr(st.label + ' ' + yr + ': ' + v.toLocaleString('id-ID') + ' orang') + '" data-tip="' + escAttr(tip) + '"/>';
        });
        var lastV = DATA.pkm_trend[cat]['2025'];
        svg += '<text x="' + (xPos(years.length - 1) + 10).toFixed(1) + '" y="' + (yPos(lastV) + 4).toFixed(1) + '" font-size="' + labelSize + '" font-weight="700" fill="' + st.color + '">' + st.label + ': ' + lastV.toLocaleString('id-ID') + '</text>';
      });

      var noteX = (xPos(years.length - 1) + 10).toFixed(1);
      var noteY = yPos(1500) + 4;
      if (narrow) {
        svg += '<text x="' + noteX + '" y="' + (noteY - 5).toFixed(1) + '" font-size="9.4" fill="' + C.onDarkMuted + '">6 kategori lain</text>';
        svg += '<text x="' + noteX + '" y="' + (noteY + 7).toFixed(1) + '" font-size="9.4" fill="' + C.onDarkMuted + '">(1.114–2.047)</text>';
      } else {
        svg += '<text x="' + noteX + '" y="' + noteY.toFixed(1) + '" font-size="10.5" fill="' + C.onDarkMuted + '">6 kategori lain (1.114–2.047)</text>';
      }
      years.forEach(function (yr, i) {
        svg += '<text x="' + xPos(i).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="' + (narrow ? 10.2 : 12) + '" fill="' + C.onDark + '" font-weight="600">' + yr + '</text>';
      });
      svg += '</svg>';
      aria = 'Grafik garis tren tenaga kesehatan Puskesmas 2020–2025: Bidan 17.307, Perawat 11.411, Dokter Umum 3.534, dan enam kategori lain antara 1.114 hingga 2.047 orang pada 2025.';
    } else {
      if (narrative) {
        narrative.innerHTML = 'Tenaga Kesehatan Masyarakat (Nakesmas) di 27 Kab/Kota meningkat konsisten lebih dari <strong>3 kali lipat</strong> dalam satu dekade: dari <strong>1.200 orang (2016)</strong> menjadi <strong>3.912 orang (2025)</strong>.';
      }
      var nYears = Object.keys(DATA.nakesmas_trend).sort();
      var nMax = 4400;
      var nx = function (idx) { return padL + (idx / (nYears.length - 1)) * plotW; };
      var ny = function (val) { return padT + plotH - (val / nMax) * plotH; };
      svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="presentation" aria-hidden="true" focusable="false" style="max-width:' + W + 'px;font-family:var(--font-sans);">';
      [0, 1000, 2000, 3000, 4000].forEach(function (val) {
        var y = ny(val);
        svg += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="rgba(243,238,228,.12)" stroke-dasharray="3 4"/>';
        svg += '<text x="' + (padL - 9) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="' + axisSize + '" fill="' + C.onDarkMuted + '" font-family="var(--font-mono)">' + val.toLocaleString('id-ID') + '</text>';
      });
      var nPts = nYears.map(function (yr, i) { return nx(i).toFixed(1) + ',' + ny(DATA.nakesmas_trend[yr]).toFixed(1); }).join(' ');
      svg += '<polyline class="line-series" fill="none" stroke="' + C.accentBright + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + nPts + '"/>';
      var yearSize = narrow ? 8.6 : 11.5;
      nYears.forEach(function (yr, i) {
        var v = DATA.nakesmas_trend[yr];
        var tip = '<strong>Nakesmas (' + yr + ')</strong><br/>Total se-Jabar: <b>' + v.toLocaleString('id-ID') + '</b> orang';
        svg += '<circle class="line-dot tip-target" cx="' + nx(i).toFixed(1) + '" cy="' + ny(v).toFixed(1) + '" r="' + (narrow ? 3.5 : 4.6) + '" fill="' + C.accentBright + '" stroke="' + C.dark + '" stroke-width="1.8" tabindex="0" role="img" aria-label="' + escAttr('Nakesmas ' + yr + ': ' + v.toLocaleString('id-ID') + ' orang') + '" data-tip="' + escAttr(tip) + '"/>';
        svg += '<text x="' + nx(i).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="' + yearSize + '" fill="' + C.onDark + '" font-weight="600">' + yr + '</text>';
      });
      var lastN = DATA.nakesmas_trend[nYears[nYears.length - 1]];
      svg += '<text x="' + (nx(nYears.length - 1) + 10).toFixed(1) + '" y="' + (ny(lastN) + 4).toFixed(1) + '" font-size="' + labelSize + '" font-weight="700" fill="' + C.accentBright + '">Nakesmas: ' + lastN.toLocaleString('id-ID') + '</text>';
      svg += '</svg>';
      aria = 'Grafik garis tren Tenaga Kesehatan Masyarakat 2016–2025: meningkat dari 1.200 orang menjadi 3.912 orang.';
    }

    container.innerHTML = svg;
    container.setAttribute('aria-label', aria);
    animateTrend(container, immediate);
  }

  /* ------------------------------------------------------------------------
     GRAFIK 3 — SCATTER PARADOKS
     ------------------------------------------------------------------------ */
  function renderScatter(immediate) {
    var container = $('#chart-scatter');
    if (!container) return;
    var pkmMap = {};
    DATA.pkm_2025.forEach(function (d) { pkmMap[d.kab] = d; });
    var points = DATA.desa.dokter['2026'].map(function (d) {
      var p = pkmMap[d.kab] || {};
      return {
        kab: d.kab, pct_tidak: d.pct_tidak, tidak: d.tidak, total_desa: d.total,
        total_nakes: p.total || 0, dokter: p.dokter || 0
      };
    });

    var W = Math.max(270, Math.round(container.clientWidth || 520));
    var narrow = W < 420;
    var H = narrow ? 328 : 430;
    var padL = narrow ? 40 : 48;
    var padR = 16;
    var padT = 24;
    var padB = narrow ? 46 : 50;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var minX = 700, maxX = 3400, maxY = 45;
    var xPos = function (v) { return padL + ((v - minX) / (maxX - minX)) * plotW; };
    var yPos = function (v) { return padT + plotH - (v / maxY) * plotH; };
    var axisSize = narrow ? 9.2 : 10.4;

    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="presentation" aria-hidden="true" focusable="false" style="max-width:' + W + 'px;font-family:var(--font-sans);">';
    [0, 10, 20, 30, 40].forEach(function (y) {
      svg += '<line x1="' + padL + '" y1="' + yPos(y).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yPos(y).toFixed(1) + '" stroke="' + (y === 30 ? C.accent : 'rgba(22,20,17,.11)') + '" stroke-opacity="' + (y === 30 ? '.6' : '1') + '" stroke-dasharray="' + (y === 30 ? '4 3' : '2 3') + '"/>';
      svg += '<text x="' + (padL - 8) + '" y="' + (yPos(y) + 4).toFixed(1) + '" text-anchor="end" font-size="' + axisSize + '" fill="' + C.muted + '" font-family="var(--font-mono)">' + y + '%</text>';
    });
    [1000, 1500, 2000, 2500, 3000].forEach(function (x) {
      svg += '<text x="' + xPos(x).toFixed(1) + '" y="' + (H - 25) + '" text-anchor="middle" font-size="' + axisSize + '" fill="' + C.muted + '" font-family="var(--font-mono)">' + x.toLocaleString('id-ID') + '</text>';
    });
    svg += '<text x="' + (padL + plotW / 2).toFixed(1) + '" y="' + (H - 5) + '" text-anchor="middle" font-size="' + (narrow ? 9.4 : 10.6) + '" fill="' + C.muted + '">Total Nakes Puskesmas (2025)</text>';

    svg += '<g class="scatter-zone">';
    svg += '<rect x="' + xPos(2050).toFixed(1) + '" y="' + yPos(43).toFixed(1) + '" width="' + (xPos(3300) - xPos(2050)).toFixed(1) + '" height="' + (yPos(30.5) - yPos(43)).toFixed(1) + '" rx="3" fill="rgba(226,71,29,.07)" stroke="' + C.accent + '" stroke-opacity=".6" stroke-dasharray="3 3"/>';
    if (narrow) {
      svg += '<text x="' + xPos(2120).toFixed(1) + '" y="' + (yPos(43) + 14).toFixed(1) + '" font-size="8.8" font-weight="700" fill="' + C.accentDeep + '">ZONA PARADOKS</text>';
      svg += '<text x="' + xPos(2120).toFixed(1) + '" y="' + (yPos(43) + 25).toFixed(1) + '" font-size="8.4" font-weight="600" fill="' + C.accentDeep + '">(&gt;30% tanpa dokter)</text>';
    } else {
      svg += '<text x="' + xPos(2120).toFixed(1) + '" y="' + yPos(40.2).toFixed(1) + '" font-size="10" font-weight="700" fill="' + C.accentDeep + '">ZONA PARADOKS (&gt;30% tanpa dokter)</text>';
    }
    svg += '</g>';

    points.forEach(function (p) {
      var focus = p.pct_tidak >= 30;
      var r = Math.max(narrow ? 3.8 : 5, Math.sqrt(p.dokter) * (narrow ? 0.52 : 0.7));
      var short = shortKab(p.kab);
      var pctS = fmtDec(p.pct_tidak, 1);
      var tip = '<strong>' + escHtml(short) + '</strong><br/>Desa tanpa dokter: <b>' + pctS + '%</b> (' + p.tidak + '/' + p.total_desa + ')<br/>Total Nakes PKM: <b>' + p.total_nakes.toLocaleString('id-ID') + '</b><br/>Dokter PKM: <b>' + p.dokter + ' orang</b>';
      svg += '<circle class="scatter-dot tip-target" cx="' + xPos(p.total_nakes).toFixed(1) + '" cy="' + yPos(p.pct_tidak).toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + (focus ? C.accent : C.soft) + '" fill-opacity="' + (focus ? '.92' : '.82') + '" stroke="' + (focus ? C.accentDeep : '#6E665C') + '" stroke-width="1.1" tabindex="0" role="img" aria-label="' + escAttr(short + ': ' + pctS + '% desa tanpa dokter, ' + p.total_nakes.toLocaleString('id-ID') + ' total nakes Puskesmas, ' + p.dokter + ' dokter') + '" data-tip="' + escAttr(tip) + '"/>';
      if (['KABUPATEN TASIKMALAYA', 'KABUPATEN KUNINGAN', 'KABUPATEN GARUT', 'KABUPATEN BOGOR'].indexOf(p.kab) !== -1) {
        var lx = xPos(p.total_nakes), ly = yPos(p.pct_tidak), anchor = 'start', dx = 8, dy = -8;
        if (p.kab === 'KABUPATEN GARUT') { anchor = 'end'; dx = -8; dy = 18; }
        if (p.kab === 'KABUPATEN BOGOR') { anchor = 'end'; dx = -7; dy = -8; }
        /* Layar sempit: label dipindah ke kiri/luar zona agar tidak menabrak
           kotak "ZONA PARADOKS" dan tepi kanan grafik. */
        if (narrow) {
          if (p.kab === 'KABUPATEN KUNINGAN') { anchor = 'end'; dx = -8; dy = 10; }
          else if (p.kab === 'KABUPATEN TASIKMALAYA') { anchor = 'end'; dx = -9; dy = 3; }
          else if (p.kab === 'KABUPATEN GARUT') { anchor = 'end'; dx = -9; dy = -9; }
        }
        svg += '<text class="scatter-label" x="' + (lx + dx).toFixed(1) + '" y="' + (ly + dy).toFixed(1) + '" text-anchor="' + anchor + '" font-size="' + (narrow ? 9.3 : 10.6) + '" font-weight="700" fill="' + (focus ? C.accentDeep : C.ink2) + '">' + escHtml(short) + '</text>';
      }
    });
    svg += '</svg>';
    container.innerHTML = svg;
    container.setAttribute('aria-label', 'Diagram sebar 19 kabupaten: sumbu horizontal total nakes Puskesmas 2025, sumbu vertikal persentase desa tanpa dokter 2026. Empat kabupaten berada di zona paradoks di atas 30%: Kuningan 39,9%, Tasikmalaya 35,9%, Garut 33,0%, dan Cianjur 32,5%.');
    animateScatter(container, immediate);
  }

  /* ------------------------------------------------------------------------
     TABEL PERINGKAT DOKTER PUSKESMAS 2025
     ------------------------------------------------------------------------ */
  function renderPkmTable(query) {
    var tbody = $('#pkm-rank-tbody');
    if (!tbody) return;
    var q = (query || '').trim().toLowerCase();
    var all = DATA.pkm_2025.slice().sort(function (a, b) { return b.dokter - a.dokter; });
    var rows = all.filter(function (r) { return r.kab.toLowerCase().indexOf(q) !== -1; });

    tbody.innerHTML = rows.length ? rows.map(function (r) {
      var ratio = fmtDec(r.dokter / r.total * 100, 1);
      var low = r.dokter <= 48;
      return '<tr' + (low ? ' class="is-low"' : '') + '>' +
        '<td>' + escHtml(shortKab(r.kab)) + '</td>' +
        '<td class="num dokter">' + r.dokter + '</td>' +
        '<td class="num">' + r.total.toLocaleString('id-ID') + '</td>' +
        '<td class="num" style="color:var(--muted)">' + ratio + '%</td>' +
        '</tr>';
    }).join('') : '<tr><td colspan="4" class="dataset-empty">Wilayah tidak ditemukan. Coba kata kunci lain.</td></tr>';

    var count = $('#rank-count');
    if (count) count.textContent = q ? rows.length + ' dari ' + all.length + ' wilayah' : all.length + ' wilayah';
  }

  /* ------------------------------------------------------------------------
     GRAFIK 4 — FASKES MIKRO (Subang/Sukabumi vs 3 Kecamatan Bandung)
     ------------------------------------------------------------------------ */
  var faskesMode = 'kab';

  function renderFaskesChart(immediate) {
    var container = $('#chart-faskes');
    if (!container) return;
    var narrativeEl = $('#faskes-narrative');
    var sourceEl = $('#faskes-source');
    var narrative, source, items, tipUnit;

    if (faskesMode === 'kab') {
      narrative = 'Perbandingan infrastruktur kesehatan tingkat kabupaten tahun <strong>2024</strong>: <strong>Kab. Subang</strong> bertumpu pada jaringan Posyandu (1.928 unit) dan Polindes (111), sedangkan <strong>Kab. Sukabumi</strong> mencatat 206 Apotek, 170 Pustu, dan 100 Klinik Pratama.';
      source = 'Sumber: Dataset Jumlah Faskes Kab. Subang & Kab. Sukabumi (2024). Posyandu Subang (1.928 unit) tidak diplot agar skala grafik terbaca; nilai nol tidak ditampilkan.';
      var sukabumi = DATA.faskes_kab['Sukabumi (2024)'].filter(function (d) { return d.jumlah > 0; }).map(function (d) {
        return { city: 'Sukabumi', jenis: d.jenis, val: d.jumlah, color: C.ink2 };
      });
      var subang = DATA.faskes_kab['Subang (2024)'].filter(function (d) { return d.jumlah > 0 && d.jenis !== 'Posyandu'; }).map(function (d) {
        return { city: 'Subang', jenis: d.jenis, val: d.jumlah, color: C.accent };
      });
      items = sukabumi.concat(subang).sort(function (a, b) { return b.val - a.val; });
      tipUnit = 'unit faskes';
    } else {
      narrative = 'Di level mikro perkotaan (Kota Bandung), sebaran titik fasilitas kesehatan sangat terkonsentrasi pada kelurahan tertentu — seperti <strong>Kel. Cikutra (128 catatan)</strong> di Cibeunying Kidul dan <strong>Kel. Citarum (75 catatan)</strong> di Bandung Wetan.';
      source = 'Sumber: Dataset Faskes Kec. Bandung Wetan, Cibeunying Kidul, Cicendo (Kota Bandung). Angka = jumlah catatan faskes per kelurahan.';
      var raw = [];
      Object.keys(DATA.faskes_kec).forEach(function (kec) {
        var kel = DATA.faskes_kec[kec].kelurahan;
        Object.keys(kel).forEach(function (name) { raw.push({ city: kec, jenis: titleCase(name), val: kel[name] }); });
      });
      items = raw.sort(function (a, b) { return b.val - a.val; }).map(function (it) {
        var color = it.val >= 75 ? C.accent : (it.val >= 40 ? C.ink2 : C.soft);
        return { city: it.city, jenis: it.jenis, val: it.val, color: color };
      });
      tipUnit = 'catatan faskes';
    }

    if (narrativeEl) narrativeEl.innerHTML = narrative;
    if (sourceEl) sourceEl.textContent = source;

    var W = Math.max(280, Math.round(container.clientWidth || 680));
    var narrow = W < 600;
    var longest = 0;
    items.forEach(function (it) { longest = Math.max(longest, (it.city + ' · ' + it.jenis).length); });
    var padL = narrow ? 130 : Math.min(300, Math.max(188, longest * 6.25 + 16));
    var padR = narrow ? 46 : Math.min(80, Math.max(58, W * 0.075));
    var rowH = narrow ? 38 : 27;
    var padT = narrow ? 14 : 16;
    var padB = 16;
    var H = padT + items.length * rowH + padB;
    var maxV = Math.max.apply(null, items.map(function (i) { return i.val; })) * 1.1;
    var plotW = W - padL - padR;
    var barH = narrow ? 13 : 16;
    var nameSize = narrow ? 10.4 : 11.6;

    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="presentation" aria-hidden="true" focusable="false" style="max-width:' + W + 'px;font-family:var(--font-sans);">';
    items.forEach(function (it, idx) {
      var y = padT + idx * rowH;
      var cy = y + rowH / 2;
      var bw = Math.max(3, (it.val / maxV) * plotW);
      var tip = '<strong>' + escHtml(it.city + ' · ' + it.jenis) + '</strong><br/><b>' + it.val.toLocaleString('id-ID') + '</b> ' + tipUnit;
      svg += '<g class="tip-target bar-row" tabindex="0" role="img" aria-label="' + escAttr(it.city + ', ' + it.jenis + ': ' + it.val + ' ' + tipUnit) + '" data-tip="' + escAttr(tip) + '">';
      svg += '<rect x="0" y="' + y + '" width="' + W + '" height="' + rowH + '" fill="transparent"/>';
      if (narrow) {
        svg += '<text x="' + (padL - 9) + '" y="' + (cy - 2).toFixed(1) + '" text-anchor="end" font-size="' + nameSize + '" font-weight="700" fill="' + C.ink + '">' + escHtml(it.city) + '</text>';
        svg += '<text x="' + (padL - 9) + '" y="' + (cy + 10).toFixed(1) + '" text-anchor="end" font-size="' + (nameSize - 0.3) + '" fill="' + C.muted + '">' + escHtml(it.jenis) + '</text>';
      } else {
        svg += '<text x="' + (padL - 10) + '" y="' + (cy + 4).toFixed(1) + '" text-anchor="end" font-size="' + nameSize + '" fill="' + C.ink2 + '"><tspan font-weight="700" fill="' + C.ink + '">' + escHtml(it.city) + '</tspan><tspan fill="' + C.muted + '"> · ' + escHtml(it.jenis) + '</tspan></text>';
      }
      svg += '<rect class="bar" x="' + padL + '" y="' + (cy - barH / 2).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + barH + '" fill="' + it.color + '"/>';
      svg += '<text x="' + (padL + bw + 7).toFixed(1) + '" y="' + (cy + 4).toFixed(1) + '" font-size="' + (narrow ? 10.6 : 11.5) + '" font-family="var(--font-mono)" fill="' + C.ink2 + '">' + it.val.toLocaleString('id-ID') + '</text>';
      svg += '</g>';
    });
    svg += '</svg>';
    container.innerHTML = svg;
    container.setAttribute('aria-label', faskesMode === 'kab'
      ? 'Grafik batang perbandingan jumlah fasilitas kesehatan Kab. Sukabumi dan Kab. Subang 2024, tidak termasuk Posyandu Subang.'
      : 'Grafik batang jumlah catatan fasilitas kesehatan per kelurahan di Bandung Wetan, Cibeunying Kidul, dan Cicendo.');
    animateBars(container, immediate);
    trackRefresh();
  }


  /* ------------------------------------------------------------------------
     KATALOG DATASET (10 dataset)
     ------------------------------------------------------------------------ */
  var DATASETS_META = [
    { name: 'Layanan Dokter di Desa Jabar', cat: 'desa', scope: '19 Kabupaten', years: '2025–2026', rows: '76', note: 'Label ADA/TIDAK ADA (2025) disamakan dengan TERSEDIA/TIDAK TERSEDIA (2026).' },
    { name: 'Layanan Bidan di Desa Jabar', cat: 'desa', scope: '19 Kabupaten', years: '2025–2026', rows: '76', note: 'Cakupan nyaris penuh (5.300 dari 5.311 desa tersedia pada 2026).' },
    { name: 'Layanan Nakes Lainnya di Desa', cat: 'desa', scope: '19 Kabupaten', years: '2025–2026', rows: '76', note: '739 desa masih belum memiliki layanan nakes selain dokter & bidan (2026).' },
    { name: 'Tenaga Kesehatan Puskesmas Jabar', cat: 'nakes', scope: '27 Kab/Kota', years: '2020–2025', rows: '1.458', note: '9 kategori profesi (Dokter, Dokter Gigi, Perawat, Bidan, Farmasi, Kesmas, Kesling, Gizi, ATLM).' },
    { name: 'Tenaga Kesehatan Masyarakat (Nakesmas)', cat: 'nakes', scope: '27 Kab/Kota', years: '2016–2025', rows: '270', note: 'Tren 10 tahun; tumbuh dari 1.200 (2016) menjadi 3.912 orang (2025).' },
    { name: 'Jumlah Faskes Kab. Subang', cat: 'faskes', scope: 'Kab. Subang', years: '2023–2024', rows: '18', note: 'Didominasi Posyandu (1.928), Klinik Pratama (122), dan Polindes (111).' },
    { name: 'Jumlah Faskes Kab. Sukabumi', cat: 'faskes', scope: 'Kab. Sukabumi', years: '2024', rows: '12', note: 'Detail jenis faskes: Apotek (206), Pustu (170), Klinik Pratama (100), RSU (9).' },
    { name: 'Faskes Kec. Bandung Wetan', cat: 'faskes', scope: '3 Kelurahan', years: '2019, 2022–2025', rows: '135', note: 'Titik faskes per kelurahan (Citarum 75, Taman Sari 43, Cihapit 17).' },
    { name: 'Faskes Kec. Cibeunying Kidul', cat: 'faskes', scope: '5 Kelurahan', years: '2019–2025', rows: '290', note: 'Cikutra (128), Pasirlayung (75), Padasuka (64), Cicadas (20), Sukamaju (3).' },
    { name: 'Faskes Kec. Cicendo', cat: 'faskes', scope: '6 Kelurahan', years: '2019–2025', rows: '203', note: 'Pasirkaliki (47), Sukaraja (41), Pamoyanan (33), Pajajaran (31), Husein (28), Arjuna (23).' }
  ];

  function renderDatasetTable(filter) {
    var tbody = $('#dataset-tbody');
    if (!tbody) return;
    var rows = filter === 'all' ? DATASETS_META : DATASETS_META.filter(function (d) { return d.cat === filter; });
    tbody.innerHTML = rows.map(function (d) {
      var no = ('0' + (DATASETS_META.indexOf(d) + 1)).slice(-2);
      return '<tr>' +
        '<td data-label="Nama Dataset"><span class="data-row-no">Dataset ' + no + '</span><strong>' + escHtml(d.name) + '</strong></td>' +
        '<td data-label="Cakupan Wilayah">' + escHtml(d.scope) + '</td>' +
        '<td data-label="Tahun" class="mono">' + escHtml(d.years) + '</td>' +
        '<td data-label="Baris" class="mono">' + escHtml(d.rows) + '</td>' +
        '<td data-label="Catatan Pembersihan">' + escHtml(d.note) + '</td>' +
      '</tr>';
    }).join('');
  }

  /* ------------------------------------------------------------------------
     METODE CRISP-DM (6 tahap, konten asli dipertahankan)
     ------------------------------------------------------------------------ */
  var CRISP_STAGES = [
    {
      num: '01',
      title: 'Business Understanding',
      badge: 'Revisi Ruang Lingkup',
      desc: 'Menetapkan audiens utama (perencana kesehatan daerah & peneliti) serta mendefinisikan "kesenjangan akses" bukan hanya dari jumlah faskes, melainkan ketimpangan distribusi dokter per desa dan per Puskesmas.',
      revisions: [
        'Menyesuaikan framing agar relevan untuk pembaca laporan & pengambil kebijakan.',
        'Menegaskan batas etis: peta dipakai untuk prioritas telaah, bukan stigma wilayah.'
      ],
      outputs: [
        'Dokumen definisi masalah & 4 pertanyaan narasi data.',
        'Identifikasi audiens utama (Dinkes & Pemerintah Daerah).'
      ]
    },
    {
      num: '02',
      title: 'Data Understanding',
      badge: '10 Dataset Terkumpul',
      desc: 'Menginventarisasi 10 dataset Open Data Jabar dari tingkat Provinsi (27 Kab/Kota), Kabupaten (Subang, Sukabumi), hingga Kelurahan (3 Kecamatan Kota Bandung) dengan rentang tahun 2016–2026.',
      revisions: [
        'Pembaruan tahun data hingga 2025–2026 (sebelumnya direncanakan s.d. 2021).',
        'Audit kualitas data: menemukan perubahan label ADA/TIDAK ADA menjadi TERSEDIA/TIDAK TERSEDIA.'
      ],
      outputs: [
        'Katalog 10 dataset beserta metadata & unit analisis.',
        'Temuan awal paradoks jumlah nakes vs ketersediaan dokter.'
      ]
    },
    {
      num: '03',
      title: 'Data Preparation',
      badge: 'Selesai (*_bersih.xlsx)',
      desc: 'Membersihkan seluruh 10 dataset pada masing-masing folder (`dataset.ipynb`) sehingga menghasilkan file `*_bersih.xlsx` yang siap dianalisis tanpa missing values.',
      revisions: [
        'Standardisasi kategori layanan desa untuk penggabungan lintas tahun 2025–2026.',
        'Agregasi multi-tahun nakes Puskesmas (2020–2025) dan Nakesmas (2016–2025).'
      ],
      outputs: [
        '10 file Excel bersih (*_bersih.xlsx).',
        'Dataset gabungan Kab/Kota (Layanan Desa 2026 × Nakes Puskesmas 2025).'
      ]
    },
    {
      num: '04',
      title: 'Exploratory Analysis & Modeling',
      badge: 'Deep Dive Aktif',
      desc: 'Menggali korelasi antar-indikator sebelum masuk ke pemodelan clustering K-Means/Hierarkis, guna memastikan variabel pembentuk indeks benar-benar membedakan profil wilayah.',
      revisions: [
        'Menambahkan analisis rasio dokter terhadap total nakes sebagai pembeda klaster.',
        'Mengidentifikasi 4 kabupaten prioritas (>30% desa tanpa dokter).'
      ],
      outputs: [
        'Pemetaan Zona Paradoks (Tasikmalaya, Garut, Kuningan, Cianjur).',
        'Kandidat fitur Kelompok A untuk clustering.'
      ]
    },
    {
      num: '05',
      title: 'Evaluation',
      badge: 'Validasi Konsistensi',
      desc: 'Memverifikasi konsistensi temuan antar tahun (2025 vs 2026) dan antar sumber (data desa vs data Puskesmas) untuk memastikan insight tidak bias oleh satu tahun pengamatan saja.',
      revisions: [
        'Perbandingan Year-over-Year (2025→2026): desa tanpa dokter hanya turun 18 desa.',
        'Cross-check peringkat jumlah dokter Puskesmas vs persentase desa tanpa dokter.'
      ],
      outputs: [
        'Verifikasi konsistensi klaster prioritas.',
        'Catatan keterbatasan cakupan (19 Kab pada data desa vs 27 Kab/Kota pada Puskesmas).'
      ]
    },
    {
      num: '06',
      title: 'Deployment & Data Storytelling',
      badge: 'Fokus Tugas 3 (Pertemuan 9)',
      desc: 'Menerjemahkan temuan teknis dari Jupyter Notebook ke dalam laporan kreatif & website portofolio interaktif yang berjalan 100% offline dengan prinsip Data-Ink Ratio dan 4 Pilar Narasi.',
      revisions: [
        'Penambahan fase Storytelling sesuai materi Pertemuan 9.',
        'Pengembangan web portofolio offline (index.html) tanpa ketergantungan internet/CDN.'
      ],
      outputs: [
        'Notebook analisis (main.ipynb).',
        'Website interaktif offline (index.html) siap presentasi.'
      ]
    }
  ];

  var crispIndex = 0;

  function crispInline(text) {
    return escHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function renderCrispSteps(activeIdx) {
    var stepsEl = $('#crisp-steps');
    if (!stepsEl) return;
    stepsEl.innerHTML = CRISP_STAGES.map(function (item, i) {
      var on = i === activeIdx;
      return '<button class="crisp-btn' + (on ? ' is-active' : '') + '" type="button" role="tab" id="crisp-tab-' + i + '" aria-selected="' + (on ? 'true' : 'false') + '" aria-controls="crisp-detail" data-crisp="' + i + '" tabindex="' + (on ? '0' : '-1') + '">' +
        '<span class="crisp-num">' + escHtml(item.num) + '</span>' +
        '<span class="crisp-title">' + escHtml(item.title) + '</span>' +
      '</button>';
    }).join('');
  }

  function renderCrisp(idx, focusTab) {
    idx = Math.max(0, Math.min(CRISP_STAGES.length - 1, parseInt(idx, 10) || 0));
    crispIndex = idx;
    var s = CRISP_STAGES[idx];
    var stepsEl = $('#crisp-steps');
    var detailEl = $('#crisp-detail');
    if (stepsEl && stepsEl.querySelectorAll('.crisp-btn').length !== CRISP_STAGES.length) renderCrispSteps(idx);
    if (stepsEl) {
      $$('.crisp-btn', stepsEl).forEach(function (btn, i) {
        var on = i === idx;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
        btn.setAttribute('tabindex', on ? '0' : '-1');
      });
    }
    if (detailEl) {
      detailEl.setAttribute('aria-labelledby', 'crisp-tab-' + idx);
      detailEl.innerHTML =
        '<div class="crisp-detail-head">' +
          '<h3>' + escHtml(s.num) + '. ' + escHtml(s.title) + '</h3>' +
          '<span class="badge">' + escHtml(s.badge) + '</span>' +
        '</div>' +
        '<p class="crisp-desc">' + crispInline(s.desc) + '</p>' +
        '<div class="crisp-cols">' +
          '<div class="crisp-box">' +
            '<h4>Poin Revisi dari Tugas 2</h4>' +
            '<ul>' + s.revisions.map(function (r) { return '<li>' + crispInline(r) + '</li>'; }).join('') + '</ul>' +
          '</div>' +
          '<div class="crisp-box">' +
            '<h4>Luaran Tahap Ini</h4>' +
            '<ul>' + s.outputs.map(function (o) { return '<li>' + crispInline(o) + '</li>'; }).join('') + '</ul>' +
          '</div>' +
        '</div>';
    }
    if (focusTab && stepsEl) {
      var activeBtn = $('#crisp-tab-' + idx);
      if (activeBtn) activeBtn.focus();
    }
    trackRefresh();
  }

  function initCrisp() {
    var stepsEl = $('#crisp-steps');
    if (!stepsEl) return;
    renderCrispSteps(crispIndex);
    renderCrisp(crispIndex, false);

    stepsEl.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.crisp-btn') : null;
      if (!btn || !stepsEl.contains(btn)) return;
      renderCrisp(btn.getAttribute('data-crisp'), false);
    });

    stepsEl.addEventListener('keydown', function (e) {
      var btn = e.target.closest ? e.target.closest('.crisp-btn') : null;
      if (!btn) return;
      var key = e.key;
      var n = CRISP_STAGES.length;
      var next = null;
      if (key === 'ArrowDown' || key === 'ArrowRight') next = (crispIndex + 1) % n;
      else if (key === 'ArrowUp' || key === 'ArrowLeft') next = (crispIndex - 1 + n) % n;
      else if (key === 'Home') next = 0;
      else if (key === 'End') next = n - 1;
      if (next === null) return;
      e.preventDefault();
      renderCrisp(next, true);
    });
  }

  /* ------------------------------------------------------------------------
     TOOLTIP GRAFIK
     ------------------------------------------------------------------------ */
  var tipEl = null;
  var tipTarget = null;
  var tipWrap = null;
  var tipMode = 'hover';
  var isTouchDevice = !!(window.matchMedia && window.matchMedia('(hover: none)').matches);

  function positionTip(t) {
    if (!tipEl) return;
    var r = t.getBoundingClientRect();
    var vw = window.innerWidth || document.documentElement.clientWidth;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var tw = tipEl.offsetWidth;
    var th = tipEl.offsetHeight;
    var left = r.left + r.width / 2 - tw / 2;
    left = Math.max(10, Math.min(vw - tw - 10, left));
    var top = r.top - th - 12;
    if (top < 10) top = Math.min(vh - th - 10, r.bottom + 12);
    tipEl.style.left = Math.round(left) + 'px';
    tipEl.style.top = Math.round(Math.max(10, top)) + 'px';
  }

  function showTip(t, mode) {
    if (!tipEl || !t) return;
    if (tipTarget === t) { tipMode = mode || tipMode; positionTip(t); return; }
    hideTip();
    tipTarget = t;
    tipMode = mode || 'hover';
    tipWrap = t.closest ? t.closest('.chart-wrap') : null;
    if (tipWrap) tipWrap.classList.add('is-hovering');
    tipEl.innerHTML = t.getAttribute('data-tip') || '';
    tipEl.classList.add('is-visible');
    positionTip(t);
  }

  function hideTip() {
    if (tipWrap) tipWrap.classList.remove('is-hovering');
    tipWrap = null;
    tipTarget = null;
    if (tipEl) tipEl.classList.remove('is-visible');
  }

  function tipFromEvent(e) {
    var node = e.target;
    if (node && node.closest) return node.closest('[data-tip]');
    return null;
  }

  function initTooltip() {
    tipEl = $('#tooltip');
    if (!tipEl) return;
    document.addEventListener('pointerover', function (e) {
      var t = tipFromEvent(e);
      if (t) showTip(t, 'hover');
    });
    document.addEventListener('pointerout', function (e) {
      if (!tipTarget || isTouchDevice) return;
      var to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-tip]') : null;
      if (to !== tipTarget) hideTip();
    });
    document.addEventListener('focusin', function (e) {
      var t = tipFromEvent(e);
      if (t) showTip(t, 'focus');
    });
    document.addEventListener('focusout', function (e) {
      if (!tipTarget) return;
      var to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest('[data-tip]') : null;
      if (to !== tipTarget) hideTip();
    });
    document.addEventListener('click', function (e) {
      var t = tipFromEvent(e);
      if (t) showTip(t, isTouchDevice ? 'tap' : 'hover');
      else if (isTouchDevice && tipTarget) hideTip();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && tipTarget) hideTip();
    });
    window.addEventListener('scroll', function () {
      if (!tipTarget) return;
      // Tooltip yang dipicu fokus keyboard tetap menempel pada titiknya saat halaman bergulir.
      if (tipMode === 'focus') positionTip(tipTarget);
      else hideTip();
    }, { passive: true });
    window.addEventListener('resize', function () { if (tipTarget) hideTip(); });
  }

  /* ------------------------------------------------------------------------
     TIMELINE / NAVIGASI BABAK
     ------------------------------------------------------------------------ */
  function initTimeline() {
    var timelineEl = $('#timeline');
    if (!timelineEl) return;
    var items = $$('.tl-item', timelineEl);
    if (!items.length) return;
    var track = $('#timeline-track');
    var currentEl = $('#timeline-current');
    var sections = items.map(function (btn) { return document.getElementById(btn.getAttribute('data-target')); });
    var active = -1;
    var mobileMq = window.matchMedia ? window.matchMedia('(max-width: 980px)') : { matches: false };

    function setProgress(p) {
      p = Math.max(0, Math.min(1, p || 0));
      timelineEl.style.setProperty('--progress', p.toFixed(4));
    }

    function centerItem(item) {
      if (!track || !item) return;
      var max = track.scrollWidth - track.clientWidth;
      if (max <= 0) return;
      var target = item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2;
      target = Math.max(0, Math.min(max, target));
      if (typeof track.scrollTo === 'function') {
        track.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' });
      } else {
        track.scrollLeft = target;
      }
    }

    function setActive(idx) {
      if (idx < 0 || idx >= items.length) return;
      if (idx === active && items[idx].classList.contains('is-active')) return;
      active = idx;
      items.forEach(function (btn, i) {
        var on = i === idx;
        btn.classList.toggle('is-active', on);
        if (on) btn.setAttribute('aria-current', 'step');
        else btn.removeAttribute('aria-current');
      });
      if (currentEl) currentEl.textContent = ('0' + (idx + 1)).slice(-2);
      if (mobileMq.matches) centerItem(items[idx]);
    }

    function activeFromGeometry() {
      var line = (window.innerHeight || 800) * 0.45;
      var idx = 0;
      for (var i = 0; i < sections.length; i++) {
        var sec = sections[i];
        if (!sec) continue;
        if (sec.getBoundingClientRect().top <= line) idx = i;
      }
      return idx;
    }

    items.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-target'));
        if (!target) return;
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    });

    if (hasGsap) {
      sections.forEach(function (sec, i) {
        if (!sec) return;
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: function (self) { if (self.isActive) setActive(i); }
        });
      });
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: function (self) { setProgress(self.progress); },
        onRefresh: function (self) { setProgress(self.progress); }
      });
      var doc = document.documentElement;
      var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(window.pageYOffset / maxScroll);
      setActive(activeFromGeometry());
    } else {
      var ticking = false;
      var onScroll = function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          ticking = false;
          var d = document.documentElement;
          var max = Math.max(1, d.scrollHeight - window.innerHeight);
          setProgress(window.pageYOffset / max);
          setActive(activeFromGeometry());
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    }

    var lastMobile = mobileMq.matches;
    window.addEventListener('resize', function () {
      var nowMobile = mobileMq.matches;
      if (nowMobile !== lastMobile) {
        lastMobile = nowMobile;
        if (nowMobile && active >= 0) centerItem(items[active]);
      }
    });
    if (mobileMq.matches && active >= 0) centerItem(items[active]);
  }

  /* ------------------------------------------------------------------------
     ANIMASI & MOTION (hanya bila GSAP tersedia & bukan reduced-motion)
     ------------------------------------------------------------------------ */
  function inViewNow(el) {
    var r = el.getBoundingClientRect();
    return r.top < (window.innerHeight || 800) * 0.9;
  }

  function initMotion() {
    if (!canAnimate) return;

    /* 1. Hero entrance */
    var heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if ($('.hero__topline')) {
      heroTl.from('.hero__topline > span', { y: 14, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.05);
    }
    if ($('.hero__kicker')) {
      heroTl.from('.hero__kicker', { y: 16, opacity: 0, duration: 0.75 }, 0.12);
    }
    if ($$('.hero__line-inner').length) {
      heroTl.from('.hero__line-inner', { yPercent: 112, duration: 1.05, stagger: 0.1, ease: 'power4.out' }, 0.18);
    }
    if ($('.hero__lead')) {
      heroTl.from('.hero__lead', { y: 22, opacity: 0, duration: 0.8 }, 0.62);
    }
    if ($$('.hero__aside > *').length) {
      heroTl.from('.hero__aside > *', { y: 16, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.72);
    }
    if ($$('.kpi__item').length) {
      heroTl.from('.kpi__item', { y: 26, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.86);
    }

    /* 2. Counters */
    $$('[data-count]').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      if (isNaN(target)) return;
      var dec = parseInt(el.getAttribute('data-decimals') || '0', 10) || 0;
      var finalText = el.getAttribute('data-final') || el.textContent;
      el.setAttribute('data-final', finalText);
      var fmt = function (v) {
        return Number(v).toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      };
      var isHero = !!el.closest('#hero');
      var obj = { v: 0 };
      var vars = {
        v: target,
        duration: isHero ? 1.5 : 1.45,
        ease: 'power2.out',
        delay: isHero ? 0.55 : 0,
        onUpdate: function () { el.textContent = fmt(obj.v); },
        onComplete: function () { el.textContent = finalText; }
      };
      if (!isHero && !inViewNow(el)) {
        el.textContent = fmt(0);
        vars.scrollTrigger = { trigger: el, start: 'top 88%', once: true };
      } else {
        el.textContent = fmt(0);
      }
      gsap.to(obj, vars);
    });

    /* 3. Blok [data-reveal] */
    $$('[data-reveal]').forEach(function (el) {
      if (inViewNow(el)) {
        gsap.from(el, { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.08 });
      } else {
        gsap.from(el, {
          y: 26, opacity: 0, duration: 0.82, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
      }
    });

    /* 4. Judul bab: baris naik dari balik mask */
    $$('.chapter-title').forEach(function (title) {
      var lines = $$('.line-inner', title);
      if (!lines.length) return;
      var vars = { yPercent: 112, duration: 1.0, stagger: 0.09, ease: 'power4.out' };
      if (!inViewNow(title)) {
        vars.scrollTrigger = { trigger: title, start: 'top 84%', once: true };
      } else {
        vars.delay = 0.12;
      }
      gsap.from(lines, vars);
    });

    /* 5. Stagger kartu anggota */
    $$('[data-stagger]').forEach(function (group) {
      var kids = $$('.member', group);
      if (!kids.length) return;
      var vars = { y: 36, opacity: 0, duration: 0.85, stagger: 0.085, ease: 'power3.out' };
      if (!inViewNow(group)) {
        vars.scrollTrigger = { trigger: group, start: 'top 84%', once: true };
      } else {
        vars.delay = 0.15;
      }
      gsap.from(kids, vars);
    });

    /* 6. Parallax nama raksasa di hero */
    if ($('.hero__ghost')) {
      gsap.to('.hero__ghost', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
      });
    }
  }

  /* ------------------------------------------------------------------------
     BINDING KONTROL INTERAKTIF
     ------------------------------------------------------------------------ */
  function bindToggle(attr, onChange) {
    $$('[' + attr + ']').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = (btn.closest && btn.closest('.controls, .filter-bar, .faskes__head')) || btn.parentNode;
        $$('[' + attr + ']', group).forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        onChange(btn.getAttribute(attr), btn);
      });
    });
  }

  function bindControls() {
    bindToggle('data-cat', function (cat) {
      renderDatasetTable(cat || 'all');
      trackRefresh();
    });

    bindToggle('data-desa-type', function (val) {
      if (!val || val === desaType) return;
      desaType = val;
      renderDesaChart(false);
    });

    bindToggle('data-desa-year', function (val) {
      if (!val || val === desaYear) return;
      desaYear = val;
      renderDesaChart(false);
    });

    bindToggle('data-trend-mode', function (val) {
      var mode = val === 'nakesmas' ? 'nakesmas' : 'pkm';
      if (mode === trendMode) return;
      trendMode = mode;
      renderTrendChart(false);
    });

    bindToggle('data-faskes-mode', function (val) {
      var mode = val === 'kec' ? 'kec' : 'kab';
      if (mode === faskesMode) return;
      faskesMode = mode;
      renderFaskesChart(false);
    });

    var search = $('#kab-search');
    if (search) {
      var apply = function () { renderPkmTable(search.value); };
      search.addEventListener('input', apply);
      search.addEventListener('search', apply);
      search.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && search.value) {
          search.value = '';
          apply();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     RESIZE: render ulang grafik bila lebar kolom berubah cukup jauh
     ------------------------------------------------------------------------ */
  var chartWidths = { desa: 0, trend: 0, scatter: 0, faskes: 0 };
  var CHART_DEFS = [
    { key: 'desa', sel: '#chart-desa', render: renderDesaChart },
    { key: 'trend', sel: '#chart-trend', render: renderTrendChart },
    { key: 'scatter', sel: '#chart-scatter', render: renderScatter },
    { key: 'faskes', sel: '#chart-faskes', render: renderFaskesChart }
  ];

  function measureCharts() {
    CHART_DEFS.forEach(function (def) {
      var el = $(def.sel);
      if (el) chartWidths[def.key] = el.clientWidth;
    });
  }

  function bindResize() {
    var timer = null;
    window.addEventListener('resize', function () {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        var any = false;
        CHART_DEFS.forEach(function (def) {
          var el = $(def.sel);
          if (!el) return;
          var w = el.clientWidth;
          if (Math.abs(w - chartWidths[def.key]) >= 24) {
            chartWidths[def.key] = w;
            any = true;
            def.render(true);
          }
        });
        if (any && hasGsap) ScrollTrigger.refresh();
        hideTip();
      }, 180);
    });
  }

  /* ------------------------------------------------------------------------
     INISIALISASI
     ------------------------------------------------------------------------ */
  function initApp() {
    initTooltip();
    bindControls();
    initCrisp();
    renderDatasetTable('all');
    renderPkmTable('');
    renderDesaChart(false);
    renderTrendChart(false);
    renderScatter(false);
    renderFaskesChart(false);
    measureCharts();
    initTimeline();
    initMotion();
    bindResize();

    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () {
        if (hasGsap) ScrollTrigger.refresh();
      });
    }
    window.addEventListener('load', function () {
      if (hasGsap) ScrollTrigger.refresh();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
