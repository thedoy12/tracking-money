"use client";
import { useState } from "react";

export default function TransactionForm() {
  const [type, setType] = useState("income");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [receipt, setReceipt] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Tambah ${type}: Rp${amount}, Catatan: ${note}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-96">
      <select value={type} onChange={(e) => setType(e.target.value)} className="border p-2 rounded">
        <option value="income">Pemasukan</option>
        <option value="expense">Pengeluaran</option>
      </select>
      <input
        type="number"
        placeholder="Jumlah"
        className="border p-2 rounded"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        type="text"
        placeholder="Catatan"
        className="border p-2 rounded"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setReceipt(e.target.files ? e.target.files[0] : null)}
      />
      <button type="submit" className="bg-blue-500 text-white py-2 rounded">
        Simpan
      </button>
    </form>
  );
}
