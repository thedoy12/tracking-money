"use client";
import ChartPie from "@/components/ChartPie";
import ChartLine from "@/components/ChartLine";
import { useState } from "react";

export default function DashboardPage() {
  const [filter, setFilter] = useState("This Month");

  const transactions = [
    { id: 1, name: "Belanja", type: "Pengeluaran", amount: 150000 },
    { id: 2, name: "Gaji", type: "Pemasukan", amount: 5000000 },
    { id: 3, name: "Makan", type: "Pengeluaran", amount: 50000 },
    // bisa tambah dummy data atau ambil dari API
  ];

  const totalIncome = transactions
    .filter((t) => t.type === "Pemasukan")
    .reduce((a, b) => a + b.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Pengeluaran")
    .reduce((a, b) => a + b.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-gray-500">Total Pemasukan</h3>
          <p className="text-xl font-bold text-green-500">Rp {totalIncome.toLocaleString()}</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-gray-500">Total Pengeluaran</h3>
          <p className="text-xl font-bold text-red-500">Rp {totalExpense.toLocaleString()}</p>
        </div>
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-gray-500">Saldo Saat Ini</h3>
          <p className="text-xl font-bold text-blue-500">Rp {balance.toLocaleString()}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="p-4 bg-white shadow rounded">
          <h2 className="font-semibold mb-4">Grafik Pengeluaran & Pemasukan</h2>
          <ChartLine />
        </div>
        <div className="p-4 bg-white shadow rounded">
          <h2 className="font-semibold mb-4">Distribusi Pengeluaran</h2>
          <ChartPie />
        </div>
      </div>

      {/* Filter & Add Transaction */}
    <div className="bg-white shadow rounded-xl p-6 mb-6">
  <h2 className="text-xl font-semibold mb-4">Transaksi Terbaru</h2>
  <div className="space-y-3">
    {transactions.map((t) => (
      <div
        key={t.id}
        className={`flex justify-between items-center p-4 rounded-lg transition-shadow hover:shadow-lg ${
          t.type === "Pemasukan" ? "bg-green-50" : "bg-red-50"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className={`text-2xl ${t.type === "Pemasukan" ? "text-green-500" : "text-red-500"}`}>
            {t.type === "Pemasukan" ? "💰" : "💸"}
          </span>
          <div>
            <p className="font-medium">{t.name}</p>
            <p className="text-sm text-gray-500">20 Sep 2025</p> {/* bisa diganti sesuai data */}
          </div>
        </div>
        <p className={`font-bold ${t.type === "Pemasukan" ? "text-green-600" : "text-red-600"}`}>
          {t.type === "Pemasukan" ? "+" : "-"} Rp {t.amount.toLocaleString()}
        </p>
      </div>
    ))}
  </div>
</div>

    </div>
  );
}
