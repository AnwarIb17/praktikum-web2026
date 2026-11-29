import Link from "next/link";
import { redirect } from "next/navigation";

import { getSessionUser } from "@/lib/session";

export const instant = false;

export default async function ProfilePage() {
  const userData = await getSessionUser();
  if (!userData) redirect("/login");

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="mb-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
          PROFIL PENGGUNA TERPROTEKSI
        </span>
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Profil Mahasiswa</h1>

        <dl className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50 px-5 text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="font-semibold text-slate-600">Nama Lengkap</dt>
            <dd className="text-right text-slate-800">{userData.name}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="font-semibold text-slate-600">NIM</dt>
            <dd className="text-right text-slate-800">{userData.nim || "-"}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="font-semibold text-slate-600">Email</dt>
            <dd className="text-right text-slate-800">{userData.email}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="font-semibold text-slate-600">Hak Akses</dt>
            <dd className="text-right text-slate-800">{userData.role}</dd>
          </div>
        </dl>

        <div className="mt-6">
          <Link
            href="/dashboard"
            className="inline-block rounded-lg bg-slate-800 px-5 py-2.5 font-semibold text-white hover:bg-slate-900"
          >
            &larr; Kembali ke Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
