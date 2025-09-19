"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function InputPage() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"Pemasukan" | "Pengeluaran">("Pemasukan");
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Transaksi: ${name} - ${type} - Rp ${amount} - File: ${file?.name ?? "Tidak ada"}`);
    // Reset form
    setName("");
    setAmount("");
    setType("Pemasukan");
    setFile(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 p-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Input Transaksi
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Nama Transaksi */}
          <div className="relative">
            <input
              type="text"
              placeholder="Nama Transaksi"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="peer border border-gray-300 p-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              required
            />
            <label className="absolute left-3 top-3 text-gray-400 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-purple-500 transition-all">
              Nama Transaksi
            </label>
          </div>

          {/* Jumlah */}
          <div className="relative">
            <input
              type="number"
              placeholder="Jumlah (Rp)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="peer border border-gray-300 p-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              required
            />
            <label className="absolute left-3 top-3 text-gray-400 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-purple-500 transition-all">
              Jumlah (Rp)
            </label>
          </div>

          {/* Tipe Transaksi */}
          <div className="flex justify-between gap-4">
            <button
              type="button"
              onClick={() => setType("Pemasukan")}
              className={`flex-1 py-2 rounded-xl font-semibold transition ${
                type === "Pemasukan"
                  ? "bg-green-500 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-green-100"
              }`}
            >
              Pemasukan 💰
            </button>
            <button
              type="button"
              onClick={() => setType("Pengeluaran")}
              className={`flex-1 py-2 rounded-xl font-semibold transition ${
                type === "Pengeluaran"
                  ? "bg-red-500 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-red-100"
              }`}
            >
              Pengeluaran 💸
            </button>
          </div>

          {/* Upload Struk */}
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Upload Struk (opsional)</label>
            <input
              type="file"
              onChange={handleFileChange}
              className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
              accept="image/*,application/pdf"
            />
            {file && (
              <p className="mt-1 text-sm text-gray-600">
                File terpilih: <span className="font-medium">{file.name}</span>
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Simpan Transaksi
          </button>
        </form>

        {/* Preview singkat */}
        {name && amount && (
          <div className="mt-6 p-4 rounded-xl bg-gray-50 shadow-inner">
            <p>
              Preview: <span className="font-semibold">{name}</span> -{" "}
              <span className={type === "Pemasukan" ? "text-green-500" : "text-red-500"}>{type}</span> - Rp {parseInt(amount).toLocaleString()}
            </p>
            {file && (
              <p className="text-sm text-gray-500 mt-1">File: {file.name}</p>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
