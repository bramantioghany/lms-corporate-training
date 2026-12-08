# lms-react-styling-1

Versi **React JS** dari landing page **SkillHub | Corporate Training**. Project ini melanjutkan [lms-corporate-training](https://github.com/bramantioghany/lms-corporate-training) (HTML, CSS, dan JavaScript statis) dengan menerapkan konsep **components**, **props**, dan **styling** di React.

- Project sebelumnya: https://github.com/bramantioghany/lms-corporate-training
- Demo versi sebelumnya: https://bramantioghany.github.io/lms-corporate-training/
- Demo versi React: _(isi dengan link GitHub Pages setelah deploy)_

## Yang Ditambahkan dari Project Sebelumnya

| Aspek | lms-corporate-training | lms-react-styling-1 |
|---|---|---|
| Struktur UI | Satu file HTML | Dipecah menjadi component yang bisa dipakai ulang |
| Data kursus | Ditulis berulang di HTML | Disimpan di `src/data/courses.js`, ditampilkan dengan `map()` |
| Variasi tampilan | Salin-tempel markup | Satu component, data berbeda lewat **props** |
| Styling | Tailwind CSS (build manual) | Tailwind CSS v4 lewat plugin Vite, warna brand di `@theme` |
| Build | File statis | Vite + React, dideploy ke GitHub Pages |

## Fitur

- Navbar dengan tautan navigasi
- Hero section dengan tombol aksi
- Daftar *Required Courses* (kartu kursus dari data)
- Section About dengan kartu fitur
- Footer
- Tampilan responsif

## Konsep React yang Diterapkan

**Components:** `Navbar`, `Hero`, `Button`, `CourseList`, `CourseCard`, `FeatureCard`, `Footer`

**Props:** data dikirim dari `App.jsx` ke component anak, misalnya:

```jsx
<CourseList title="Required Courses" courses={courses} />
<CourseCard icon="💬" title="Effective Communication" duration="2 jam 30 menit" />
```

**Styling:** Tailwind CSS dengan class utility, ditambah class kustom `.card` dan `.btn-primary` serta warna `brand-*` di `src/index.css`.

## Tech Stack

- React
- Vite
- Tailwind CSS v4
- gh-pages (deploy)

## Struktur Folder

```
lms-react/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── CourseCard.jsx
│   │   ├── CourseList.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   └── Navbar.jsx
│   ├── data/
│   │   └── courses.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Cara Menjalankan

```bash
cd lms-react
npm install
npm run dev
```

Buka alamat yang tampil di terminal, sesuai nilai `base` di `vite.config.js` (contoh: `http://localhost:5173/lms-corporate-training/`).

## Build dan Deploy

```bash
npm run build     # hasil build di folder dist
npm run deploy    # kirim dist ke branch gh-pages
```

Pastikan `base` di `vite.config.js` sama dengan nama repository.

## Rencana Pengembangan

- Halaman Dashboard dengan React Router
- Filter kursus dengan `useState`

## Author

Bramantio Ghany