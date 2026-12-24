"""
Impor daftar mata kuliah FKI UMS (scripts/data/mata-kuliah-fki-ums.csv) -> lib/matkul-fki.ts

Aturan:
1. Mata kuliah umum (MKU) yang sama di beberapa prodi digabung jadi satu (prodi "Umum (MKU)").
2. Baris "Mata Kuliah Pilihan 1/2/..." dibuang (cuma slot di jadwal); matkul pilihan tetap masuk.
3. "Praktikum X" digabung ke matkul induk X (satu buku, teori + praktikum).
4. Kode resmi dipakai kalau ada; kalau kosong dibuat kode Camat (mis. TI407, MKU101, TIP001).
   SKS dibaca dari kode resmi SI/AI (digit ke-5 setelah huruf); tidak diketahui = 0.

Jalankan: python3 scripts/impor-matkul.py
"""

import csv
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
SUMBER = AKAR / "scripts/data/mata-kuliah-fki-ums.csv"
TUJUAN = AKAR / "lib/matkul-fki.ts"

PRODI = [
    ("Teknik Informatika", "TI", "ti"),
    ("Sistem Informasi", "SI", "si"),
    ("Kecerdasan Buatan", "AI", "ai"),
    ("Ilmu Komunikasi", "Ilkom", "ikom"),
]
SINGKAT = {n: s for n, s, _ in PRODI}
AKHIRAN = {n: a for n, _, a in PRODI}
KODE_PRODI = {"Teknik Informatika": "TI", "Sistem Informasi": "SI", "Kecerdasan Buatan": "AI", "Ilmu Komunikasi": "KOM"}
# semester "Pilihan" disimpan di semester tempat slot pilihan berada
SEMESTER_PILIHAN = {"Teknik Informatika": 7, "Sistem Informasi": 6, "Kecerdasan Buatan": 7, "Ilmu Komunikasi": 7}
MKU_PRODI = "Umum (MKU)"

# nama berbeda untuk matkul yang sama -> nama baku
ALIAS = {
    "Bahasa Inggris untuk Akademik": "English for Academic Purpose",
    "Persiapan Tes Standar": "Standardized Test Preparation",
    "Ibadah, Akhlak, dan Muamalah": "Ibadah dan Muamalah",
    "Islam, Sains, dan Teknologi": "Islam dan IPTEKS",
    "Life Skill": "Keterampilan Berkehidupan",
    "Lifeskill": "Keterampilan Berkehidupan",
    "Pemrograman Berorientasi Obyek": "Pemrograman Berorientasi Objek",
    "Praktikum Pemrograman Berorientasi Obyek": "Praktikum Pemrograman Berorientasi Objek",
    "Matematika Diskret": "Matematika Diskrit",
    "Interaksi Manusia Komputer": "Interaksi Manusia dan Komputer",
    "Pemrograman WEB": "Pemrograman Web",
    "Praktikum Pemrograman WEB": "Praktikum Pemrograman Web",
    "Aljabar Linier dan Matriks": "Aljabar Linear dan Matriks",
}
MKU = [
    "Agama",
    "Pancasila",
    "Kewarganegaraan",
    "Bahasa Indonesia",
    "English for Academic Purpose",
    "Standardized Test Preparation",
    "Kemuhammadiyahan",
    "Ibadah dan Muamalah",
    "Islam dan IPTEKS",
    "Kepemimpinan dan Komunikasi Interpersonal",
    "Keterampilan Berkehidupan",
    "Informatika Sosial",
]
# praktikum yang namanya tidak sama persis dengan matkul induknya
INDUK_PRAKTIKUM = {
    "Praktikum Agentic AI": "Agen Kecerdasan Buatan",
    "Praktikum Internet of Things": "Internet of Things (IoT)",
}

# urutan aturan penting: yang lebih spesifik dulu
IKON = [
    ("chart", ["kecerdasan bisnis"]),
    ("brain", ["kecerdasan", "machine learning", "pembelajaran mesin", "pembelajaran mendalam", "generative ai",
               "visi komputer", "sistem pakar", "bahasa alami", "bahasa natural", "pengolahan citra", "gim cerdas",
               "web intelligence", "sistem cerdas", "sistem rekomendasi", "agentic"]),
    ("network", ["jaringan", "komunikasi data", "cloud", "internet of things", "keamanan", "kriptologi", "blockchain"]),
    ("database", ["basis data", "data warehousing", "big data", "sains data", "data mining"]),
    ("tree", ["struktur data", "algoritma"]),
    ("cpu", ["sistem operasi", "sistem digital", "arsitektur", "infrastruktur", "teknologi informasi",
             "sistem informasi", "sistem enterprise", "komputasi"]),
    ("math", ["kalkulus", "aljabar", "matematika", "logika", "numerik", "automata", "statistik", "probabilitas"]),
    ("code", ["pemrograman", "perangkat lunak", "cms", "capstone", "mobile", "game", "proyek kecerdasan"]),
    ("camera", ["fotografi", "sinematografi", "film", "produksi", "penyiaran", "radio", "reportase"]),
    ("cursor", ["interaksi", "desain", "animasi", "multimedia", "grafik", "virtual", "visual"]),
    ("chat", ["komunikasi", "public relations", "public speaking", "jurnalistik", "kampanye", "branding", "dakwah",
              "persuasif", "media", "narasi", "budaya", "event", "krisis", "penyiaran"]),
    ("chart", ["bisnis", "manajemen", "analisis", "audit", "kualitas", "penelitian", "metode", "transformasi",
               "keputusan", "technopreneurship", "pelanggan", "konsumen", "audiens", "statistik"]),
]
WARNA = ["teal", "amber", "rose", "blue", "violet", "coral"]


def ikon(nama: str, mku: bool) -> str:
    if mku:
        return "book"
    n = nama.lower()
    for i, kata in IKON:
        if any(k in n for k in kata):
            return i
    return "book"


def slugify(s: str) -> str:
    s = s.lower().replace("&", " dan ")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def sks_dari(kode: str) -> int:
    m = re.fullmatch(r"(SIF|AIF)(\d{7})", kode)
    return int(m.group(2)[4]) if m else 0


def daftar_prodi(prodi: list[str]) -> str:
    urut = [n for n, _, _ in PRODI]
    s = [SINGKAT[p] for p in sorted(set(prodi), key=urut.index)]
    return s[0] if len(s) == 1 else ", ".join(s[:-1]) + (", dan " if len(s) > 2 else " dan ") + s[-1]


def main():
    baris = list(csv.DictReader(SUMBER.open(encoding="utf-8")))
    for b in baris:
        b["nama"] = ALIAS.get(b["nama_matkul"].strip(), b["nama_matkul"].strip())
        b["kode"] = b["kode"].strip()
        b["pilihan"] = b["semester"] == "Pilihan"
        b["sem"] = SEMESTER_PILIHAN[b["prodi"]] if b["pilihan"] else int(b["semester"])
    baris = [b for b in baris if not re.match(r"^Mata Kuliah Pilihan", b["nama"])]

    # pisahkan praktikum, nanti ditempel ke induknya
    praktikum = [b for b in baris if b["nama"].startswith("Praktikum ")]
    teori = [b for b in baris if not b["nama"].startswith("Praktikum ")]

    # nama yang muncul di >1 prodi (non-MKU) butuh akhiran prodi di slug
    prodi_per_nama = defaultdict(set)
    for b in teori:
        prodi_per_nama[b["nama"]].add(b["prodi"])

    matkul: dict[str, dict] = {}
    kurikulum = []
    urut_prodi_sem = Counter()

    def tambah(b):
        nama = b["nama"]
        if nama in MKU:
            slug = slugify(nama)
        elif len(prodi_per_nama[nama]) > 1:
            slug = f"{slugify(nama)}-{AKHIRAN[b['prodi']]}"
        else:
            slug = slugify(nama)
        kurikulum.append({"prodi": b["prodi"], "semester": "Pilihan" if b["pilihan"] else b["sem"], "slug": slug})
        if slug in matkul:
            m = matkul[slug]
            m["_prodi"].append(b["prodi"])
            m["_sem"].append(b["sem"])
            if not m["sks"]:
                m["sks"] = sks_dari(b["kode"])
            return slug
        matkul[slug] = {
            "slug": slug,
            "_kodeResmi": b["kode"] if nama not in MKU else "",
            "nama": nama,
            "_prodi": [b["prodi"]],
            "_sem": [b["sem"]],
            "_pilihan": b["pilihan"],
            "_mku": nama in MKU,
            "_praktikum": False,
            "sks": sks_dari(b["kode"]),
        }
        return slug

    for b in teori:
        tambah(b)

    for p in praktikum:
        induk = INDUK_PRAKTIKUM.get(p["nama"], p["nama"].removeprefix("Praktikum "))
        cocok = [s for s, m in matkul.items() if m["nama"] == induk and p["prodi"] in m["_prodi"]]
        if not cocok:
            print("! praktikum tanpa induk, dibiarkan terpisah:", p["prodi"], p["nama"])
            tambah(p)
            continue
        m = matkul[cocok[0]]
        m["_praktikum"] = True
        if m["sks"] and sks_dari(p["kode"]):
            m["sks"] += sks_dari(p["kode"])
        kurikulum.append({"prodi": p["prodi"], "semester": "Pilihan" if p["pilihan"] else p["sem"], "slug": cocok[0],
                          "praktikum": True})

    hasil = []
    for m in matkul.values():
        if m["_mku"]:
            m["prodi"] = MKU_PRODI
            # semester paling umum; kalau seri ambil yang paling awal
            hit = Counter(m["_sem"])
            m["semester"] = sorted(hit, key=lambda s: (-hit[s], s))[0]
            m["deskripsi"] = f"Mata kuliah umum, diambil di prodi {daftar_prodi(m['_prodi'])}."
        else:
            m["prodi"] = m["_prodi"][0]
            m["semester"] = m["_sem"][0]
            if m["_pilihan"]:
                m["deskripsi"] = f"Mata kuliah pilihan {m['prodi']}."
            else:
                m["deskripsi"] = f"Mata kuliah wajib semester {m['semester']}, {m['prodi']}."
        if m["_praktikum"]:
            m["deskripsi"] += " Teori dan praktikum."
        hasil.append(m)

    urutan_prodi = {MKU_PRODI: -1, **{n: i for i, (n, _, _) in enumerate(PRODI)}}
    hasil.sort(key=lambda m: (urutan_prodi[m["prodi"]], m["_pilihan"], m["semester"]))

    # kode: resmi kalau ada, selain itu kode Camat yang unik
    dipakai = set()
    for m in hasil:
        if m["_kodeResmi"]:
            kode = m["_kodeResmi"]
        else:
            if m["_mku"]:
                awal = f"MKU{m['semester']}"
            elif m["_pilihan"]:
                awal = f"{KODE_PRODI[m['prodi']]}P"
            else:
                awal = f"{KODE_PRODI[m['prodi']]}{m['semester']}"
            key = awal
            urut_prodi_sem[key] += 1
            kode = f"{awal}{urut_prodi_sem[key]:02d}" if not m["_pilihan"] else f"{awal}{urut_prodi_sem[key]:03d}"
        assert kode not in dipakai, kode
        dipakai.add(kode)
        m["kode"] = kode

    keluar = []
    for i, m in enumerate(hasil):
        keluar.append({
            "slug": m["slug"],
            "kode": m["kode"],
            "nama": m["nama"],
            "semester": m["semester"],
            "sks": m["sks"],
            "dosen": "",
            "prodi": m["prodi"],
            "deskripsi": m["deskripsi"],
            "warna": WARNA[i % len(WARNA)],
            "ikon": ikon(m["nama"], m["_mku"]),
        })

    def js(x):
        return json.dumps(x, ensure_ascii=False, indent=2)

    TUJUAN.write_text(
        "// FILE HASIL GENERATE dari scripts/data/mata-kuliah-fki-ums.csv. Jangan diedit manual:\n"
        "// ubah CSV atau scripts/impor-matkul.py, lalu jalankan `python3 scripts/impor-matkul.py`.\n"
        'import type { MataKuliah } from "./data";\n\n'
        f"export const PRODI = {js([{'nama': n, 'singkat': s} for n, s, _ in PRODI])} as const;\n\n"
        f'export const PRODI_MKU = "{MKU_PRODI}";\n\n'
        f"export const MATKUL_FKI: MataKuliah[] = {js(keluar)};\n\n"
        "/** Susunan kurikulum asli per prodi (MKU yang digabung tetap tercatat di semester masing-masing prodi). */\n"
        "export const KURIKULUM: {\n"
        "  prodi: string;\n"
        '  semester: number | "Pilihan";\n'
        "  slug: string;\n"
        "  praktikum?: boolean;\n"
        f"}}[] = {js(kurikulum)};\n",
        encoding="utf-8",
    )
    c = Counter(m["prodi"] for m in keluar)
    print(f"{len(keluar)} matkul -> {TUJUAN.relative_to(AKAR)}", dict(c))
    print("baris kurikulum:", len(kurikulum), "| sks diketahui:", sum(1 for m in keluar if m["sks"]),
          "| digabung praktikum:", sum(1 for m in hasil if m["_praktikum"]))
    print("ikon:", dict(Counter(m["ikon"] for m in keluar)))


if __name__ == "__main__":
    main()
