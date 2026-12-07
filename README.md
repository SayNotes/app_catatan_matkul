This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## 🛠️ Tech Stack

### Environment & Framework
![Node.js](https://img.shields.io/badge/Node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)

### Frontend & Styling
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Phosphor Icons](https://img.shields.io/badge/Phosphor_Icons-000000?style=for-the-badge&logo=react&logoColor=61DAFB)

### Database, ORM & Auth
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase_Auth-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)

### Search & Deployment
![Typesense](https://img.shields.io/badge/Typesense-D63031?style=for-the-badge&logo=typesense&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## Database, Auth & Admin

- **Database**: Drizzle ORM + PostgreSQL. Isi `DATABASE_URL` (mis. Supabase) di `.env.local`; kalau kosong, otomatis pakai PGlite lokal di `.data/pglite`. Migrasi (`drizzle/`) dijalankan dan data contoh dari `lib/data.ts` di-seed otomatis saat DB pertama kali dibuka.
- **Ubah skema**: edit `lib/db/schema.ts` lalu `npm run db:generate`.
- **Admin**: daftarkan email yang tercantum di `ADMIN_EMAILS` (lihat `.env.example`) lewat `/daftar`; akun itu otomatis berperan admin. Panel di `/admin`.
- **Tes validasi**: `npm test`.

| Endpoint | Metode | Akses |
| --- | --- | --- |
| `/api/auth/daftar`, `/api/auth/masuk`, `/api/auth/keluar` | POST | publik |
| `/api/auth/saya` | GET | publik (null jika belum masuk) |
| `/api/semester` | GET / POST | publik / admin |
| `/api/semester/[nomor]` | PATCH / DELETE | admin |
| `/api/matkul` (`?semester=`) | GET / POST | publik / admin |
| `/api/matkul/[slug]` | GET / PATCH / DELETE | publik / admin / admin |
| `/api/catatan` (`?status=`) | GET / POST | publik (admin lihat semua) / login |
| `/api/catatan/[id]` | GET / PATCH / DELETE | publik* / admin / admin atau penulis |
| `/api/laporan` (`?status=`) | GET / POST | admin / login |
| `/api/laporan/[id]` | PATCH | admin |

\* catatan yang belum terverifikasi hanya bisa dibaca admin dan penulisnya.
