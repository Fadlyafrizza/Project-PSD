"""Sinkronisasi data dari 10 file Excel bersih di Dataset/ ke assets/script.js."""

import json
import re
from pathlib import Path
import pandas as pd

BASE_DIR = Path(__file__).resolve().parent
SCRIPT_PATH = BASE_DIR / "assets" / "script.js"


def load_desa(rel_path: str, col: str) -> dict:
    df = pd.read_excel(BASE_DIR / rel_path)
    df["status"] = df[col].replace({
        "ADA": "Tersedia",
        "TERSEDIA": "Tersedia",
        "TIDAK ADA": "Tidak Tersedia",
        "TIDAK TERSEDIA": "Tidak Tersedia",
    })
    out = {}
    for yr in sorted(df["tahun"].unique()):
        p = df[df["tahun"] == yr].pivot(
            index="nama_kabupaten_kota", columns="status", values="jumlah_desa"
        ).fillna(0)
        rows = []
        for idx, r in p.iterrows():
            tersedia = int(r.get("Tersedia", 0))
            tidak = int(r.get("Tidak Tersedia", 0))
            total = tersedia + tidak
            rows.append({
                "kab": idx,
                "tersedia": tersedia,
                "tidak": tidak,
                "total": total,
                "pct_tidak": round(tidak / total * 100, 1) if total else 0,
            })
        out[str(int(yr))] = sorted(rows, key=lambda x: x["pct_tidak"], reverse=True)
    return out


def build_bundle() -> dict:
    dok = load_desa("Dataset/Dataset Jumlah Nakes Dokter Jabar/jumlah_desa_layanan_dokter_bersih.xlsx", "layanan_dokter")
    bid = load_desa("Dataset/Dataset Jumlah Nakes Bidan Jabar/jumlah_desa_layanan_bidan_bersih.xlsx", "layanan_bidan")
    nak = load_desa("Dataset/Dataset Jumlah Nakes Lainnya Jabar/jumlah_desa_layanan_nakes_bersih.xlsx", "layanan_nakes")

    pkm = pd.read_excel(BASE_DIR / "Dataset/Dataset Jumlah Nakes di Puskesmas Jabar/jumlah_tenaga_kesehatan_puskesmas_bersih.xlsx")
    pkm_trend = {
        cat: {str(int(k)): int(v) for k, v in grp.groupby("tahun")["jumlah"].sum().items()}
        for cat, grp in pkm.groupby("kategori")
    }
    pkm_2025_dok = pkm[(pkm["tahun"] == 2025) & (pkm["kategori"] == "DOKTER")].set_index("nama_kabupaten_kota")["jumlah"].to_dict()
    pkm_2025_tot = pkm[pkm["tahun"] == 2025].groupby("nama_kabupaten_kota")["jumlah"].sum().to_dict()
    pkm_2025_all = [
        {"kab": k, "total": int(pkm_2025_tot[k]), "dokter": int(pkm_2025_dok.get(k, 0))}
        for k in sorted(pkm_2025_tot.keys())
    ]

    nm = pd.read_excel(BASE_DIR / "Dataset/Dataset Jumlah Nakes Masyarakat berdasarkan KabKota/jumlah_nakesmas_bersih.xlsx")
    nm_trend = {str(int(k)): int(v) for k, v in nm.groupby("tahun")["jumlah_nakesmas"].sum().items()}

    sub = pd.read_excel(BASE_DIR / "Dataset/Dataset Jumlah Faskes Kab Subang/jumlah_fasilitas_kesehatan_subang_bersih.xlsx")
    sub_24 = [{"jenis": r["fasilitas_kesehatan"], "jumlah": int(r["jumlah"])} for _, r in sub[sub["tahun"] == 2024].iterrows()]

    suk = pd.read_excel(BASE_DIR / "Dataset/Dataset Jumlah Faskes Kab Sukabumi/jumlah_fasilitas_kesehatan_sukabumi_bersih.xlsx")
    suk_24 = [{"jenis": r["jenis_faskes"].title(), "jumlah": int(r["jumlah_faskes"])} for _, r in suk[suk["tahun"] == 2024].iterrows()]

    kec = {}
    kec_sources = [
        ("Bandung Wetan", "Dataset/Dataset Faskes Bandung Wetan/dataset_faskes_bandung_wetan_bersih.xlsx", "bps_desa_kelurahan"),
        ("Cibeunying Kidul", "Dataset/Dataset Faskes Cibeuying Kidul/dataset_faskes_bersih.xlsx", "bps_desa_kelurahan"),
        ("Cicendo", "Dataset/Dataset Faskes Cicendo/dataset_faskes_cicendo_bersih.xlsx", "bps_desa_kelurahan"),
    ]
    for lbl, rel_path, col in kec_sources:
        df = pd.read_excel(BASE_DIR / rel_path)
        kec[lbl] = {
            "total": int(len(df)),
            "years": [int(y) for y in sorted(df["tahun"].unique())],
            "kelurahan": {k: int(v) for k, v in df[col].value_counts().to_dict().items()},
        }

    return {
        "desa": {"dokter": dok, "bidan": bid, "nakes_lain": nak},
        "pkm_trend": pkm_trend,
        "pkm_2025": pkm_2025_all,
        "nakesmas_trend": nm_trend,
        "faskes_kab": {"Subang (2024)": sub_24, "Sukabumi (2024)": suk_24},
        "faskes_kec": kec,
    }


def main() -> None:
    bundle = build_bundle()
    data_json = json.dumps(bundle, ensure_ascii=False)

    js_text = SCRIPT_PATH.read_text(encoding="utf-8")
    pattern = re.compile(r"^const DATA = \{.*?\};", re.MULTILINE)
    if not pattern.search(js_text):
        raise RuntimeError("Baris 'const DATA = {...};' tidak ditemukan di assets/script.js")

    updated_js = pattern.sub(lambda _: f"const DATA = {data_json};", js_text, count=1)
    SCRIPT_PATH.write_text(updated_js, encoding="utf-8")


if __name__ == "__main__":
    main()
