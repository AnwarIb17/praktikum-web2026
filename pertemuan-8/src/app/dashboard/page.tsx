import Link from "next/link";
import { redirect } from "next/navigation";

import { logoutAction } from "@/actions/auth";
import { getSessionUser } from "@/lib/session";

export const instant = false;

export default async function DashboardPage() {
  const userData = await getSessionUser();
  if (!userData) redirect("/login");

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-6">
          <div>
            <span className="mb-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              HALAMAN TERPROTEKSI (MYSQL LARAGON SESSION)
            </span>
            <h1 className="text-2xl font-bold text-slate-800">
              Selamat Datang, {userData.name}
            </h1>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Keluar (Logout)
            </button>
          </form>
        </div>

        <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          <h2 className="mb-3 text-base font-bold text-slate-800">Informasi Sesi Aktif:</h2>
          <p>
            <strong>ID Pengguna (MySQL):</strong> #{userData.id}
          </p>
          <p>
            <strong>NIM:</strong> {userData.nim || "-"}
          </p>
          <p>
            <strong>Nama Lengkap:</strong> {userData.name}
          </p>
          <p>
            <strong>Email Terdaftar:</strong> {userData.email}
          </p>
          <p>
            <strong>Hak Akses:</strong> {userData.role}
          </p>
          <p>
            <strong>Waktu Login:</strong>{" "}
            {new Date(userData.loginAt).toLocaleString("id-ID")}
          </p>
        </div>

        <div className="mt-6">
          <Link
            href="/dashboard/profile"
            className="inline-block rounded-lg bg-slate-800 px-5 py-2.5 font-semibold text-white hover:bg-slate-900"
          >
            Lihat Halaman Profil
          </Link>
        </div>
      </div>
    </main>
  );
}
