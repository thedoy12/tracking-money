"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-[80vh] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/sampul.png')" }}
      >
        {/* Overlay biar teks tetap terbaca */}
        <div className="absolute inset-0 bg-black/40"></div>

        <main className="relative flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto pt-2 py-5 px-8 z-10">
          {/* Kiri */}
          <div className="flex-1 text-center md:text-left space-y-6 text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Selamat Datang di{" "}
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Tracking Money
                </span>

            </h1>
            <p className="text-lg text-gray-200">
              Catat pemasukan dan pengeluaranmu dengan mudah, cepat, dan lebih seru 🚀
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <Link
                href="/login"
                className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
              >
                🔑 Login
              </Link>
              <Link
                href="/register"
                className="px-6 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
              >
                📝 Register
              </Link>
            </div>
          </div>

          {/* Kanan (Animasi Grafik tetap jalan) */}
          <div className="flex-1 flex justify-center mt-10 md:mt-0">
            <div className="flex items-end gap-7 ml-10 w-full max-w-lg h-72 relative">
              {[80, 140, 200, 100, 250].map((height, i) => (
                <motion.div
                  key={i}
                  className="relative w-12 bg-gradient-to-t from-blue-500 to-indigo-500 rounded-t-xl flex justify-center"
                  initial={{ height: 30 }}
                  animate={{ height }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: i * 0.3,
                  }}
                >
                  {/* Tambah emoji */}
                  {i === 0 && (
                    <motion.span
                      className="absolute bottom-full text-5xl"
                      animate={{ y: [-10, -40, -10] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      💡
                    </motion.span>
                  )}
                  {i === 2 && (
                    <motion.span
                      className="absolute bottom-full text-5xl"
                      animate={{ y: [-10, -50, -10] }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      💰
                    </motion.span>
                  )}
                  {i === 4 && (
                    <motion.span
                      className="absolute bottom-full text-5xl"
                      animate={{ y: [-10, -60, -10] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      🚀
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </section>

      {/* Section Kelebihan (tidak diubah) */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">
            Kenapa pilih                 
                <span className="bg-gradient-to-r ml-1 from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    Tracking Money
                </span>

          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-semibold text-xl mb-2">Cepat & Mudah</h3>
              <p className="text-gray-600 text-sm">
                Input pemasukan dan pengeluaran hanya dengan beberapa klik.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="font-semibold text-xl mb-2">Visual Interaktif</h3>
              <p className="text-gray-600 text-sm">
                Grafik animasi yang bikin laporan lebih seru dan mudah dipahami.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="font-semibold text-xl mb-2">Aman</h3>
              <p className="text-gray-600 text-sm">
                Data keuanganmu tersimpan dengan enkripsi modern.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="font-semibold text-xl mb-2">Akses Dimana Saja</h3>
              <p className="text-gray-600 text-sm">
                Bisa digunakan di laptop, tablet, maupun smartphone.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
