# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Hiring manager dan technical recruiter yang menilai Syahreza Fisti Ferdian untuk peran backend atau full-stack. Mereka biasanya datang dari link di CV atau LinkedIn, membaca cepat (30–60 detik), dan ingin tahu tiga hal: siapa dia, apa yang sudah dia bangun di production, dan bagaimana menghubunginya atau membuka CV-nya.
- **Secondary:** Sesama engineer yang membaca case study project.

## Product Purpose

`syahreza.my.id` adalah portfolio pribadi Syahreza, Software Engineer di Tangerang, Banten (saat ini di PT Lautan Air Indonesia). Berhasil jika evaluator memahami posisinya dalam satu layar pertama, bisa memeriksa case study project, dan membuka CV atau mengirim pesan dengan 1–2 klik.

## Positioning

**Full-stack engineer.** Sistem ERP dan WMS untuk manufaktur, REST API, data modeling (PostgreSQL, MySQL, MongoDB), serta real-time (MQTT, Redis, WebSocket). Frontend adalah kemampuan pendukung.

Catatan fakta karier: pengalaman profesional penuh waktu dimulai 04/2026 di PT Lautan Air Indonesia; sebelumnya magang (02/2025) dan peran lain yang tertulis di halaman Experience. Jangan menulis klaim seperti "professional since 2023" tanpa penjelasan. [ISI: koreksi sesuai kenyataan]

## Design Direction

- **Kepribadian:** tenang, presisi, tidak berusaha mengesankan. Seperti dokumen teknis yang ditulis engineer senior, bukan template developer portfolio. [ISI: ubah jika kurang pas]
- **Hierarki lewat tipografi dan ruang kosong,** bukan lewat kotak, garis, dan dekorasi.
- **Hero:** satu pesan (siapa + nilai), satu CTA utama (lihat project), satu CTA kedua (CV). Tidak ada elemen yang mengulang isi section di bawahnya.
- **Mono hanya untuk konten teknis** (kode, nama stack, tanggal teknis). Bukan untuk label dekoratif.
- **Warna:** gelap, aksen tunggal yang hemat. Warna aksen boleh diganti jika terasa klise. [ISI: ya/tidak]
- **Gerak:** hanya untuk memperjelas (reveal saat scroll, transisi halaman). Tanpa animasi tiruan seperti kursor berkedip.
- **Teks:** ukuran terkecil 11px untuk teks fungsional, lebar baris maksimal 65–75 karakter, `text-wrap: balance` untuk heading dan `pretty` untuk paragraf.

## Anti-references (hindari)

- Hero SaaS dengan label kecil huruf kapital di atas headline.
- Label kecil huruf kapital berjarak lebar di atas setiap heading section (`01 / ABOUT`, dst.).
- Kursor berkedip dan simulasi terminal sebagai dekorasi.
- Penomoran dekoratif (`F-01`, `FIG.01`, `SF-01`) dan crop-marks yang diulang di setiap blok.
- Semua konten dibungkus kotak berbingkai tipis dengan ritme seragam.
- Blok kode yang menduplikasi bio, tech stack, atau spec table yang ada di bawahnya.
- Estetika "hacker", neon, glassmorphism, dan gradient berlebihan.

## Referensi yang disukai

- [ISI: 2–3 situs portfolio atau dokumentasi teknis yang terasa "benar" bagi Anda, plus satu kalimat tentang apa yang Anda suka dari masing-masing]

## Capabilities and Constraints (yang harus dipertahankan)

- **Fungsi:** routing section (`/about`, `/experience`, `/projects`, `/contact`) dan detail project (`/projects/:slug`) dari `src/routes.ts` dan `projects.json`; URL mengikuti scroll; preview dan download CV; form kontak EmailJS; prerender statis (`npm run build`).
- **Konten:** riwayat project, timeline experience, skills, dan bagian personal di About.
- **Satu sumber data:** detail pribadi, lokasi, perusahaan, dan sosial ada di `src/site.ts`.
- **Visual bebas diubah.** Warna, tipografi, layout, dan dekorasi saat ini adalah titik awal, bukan kewajiban. Jangan pertahankan sesuatu hanya karena sudah ada.
- **Aksesibilitas:** WCAG AA, termasuk kontras batas kontrol interaktif, fokus keyboard terlihat, `prefers-reduced-motion` dihormati, tap target ≥ 44px di mobile.

## Brand Commitments

- **Identitas:** Syahreza Fisti Ferdian (`syahreza.my.id`, `me@syahreza.my.id`).
- **Suara:** langsung, teknis, sederhana, faktual. Tidak ada hype.
- **Detail yang tetap:** nama perusahaan dan tanggal peran yang asli, pendidikan Universitas Brawijaya, minat pribadi (Seiko otomatis vintage, IEM, sejarah/sains, Soft Rock).

## Evidence on Hand

- Foto: `src/assets/profile.webp`; CV: `public/Syahreza_Fisti_Ferdian_CV.pdf`
- Project dan case study: `projects.json`; skills: `skills.json`; experience: `experience.tsx`; sosial: `src/site.ts`
- Project di PT Lautan Air Indonesia bersifat NDA: tidak ada repository, gambar asli, nilai ambang, kapasitas, merek sensor, atau alamat sistem.
- Jangan mengarang testimoni, kutipan klien, benchmark, atau metrik.

## Product Principles

1. **Bukti nyata di atas klaim generik.** Setiap kemampuan terhubung ke peran, stack, atau case study.
2. **Satu hal per tempat.** Informasi tidak diulang antara hero, About, dan section lain.
3. **Evaluasi tanpa hambatan.** CV, project, dan kontak maksimal 1–2 klik dari halaman mana pun.
4. **Kelengkapan yang jujur.** Riwayat lengkap dipertahankan tanpa membesar-besarkan.