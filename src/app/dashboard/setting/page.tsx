"use client";
import { useState } from "react";

export default function SettingPage() {
  const [username, setUsername] = useState("Andika");
  const [email, setEmail] = useState("andika@example.com");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Profil diperbarui: ${username}`);
  };

  const handleEmailUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Email diperbarui: ${email}`);
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Password baru dan konfirmasi tidak cocok!");
      return;
    }
    alert("Password berhasil diperbarui!");
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const inputClass =
    "peer border border-gray-300 p-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-purple-400 transition";

  const labelClass =
    "absolute left-3 top-3 text-gray-400 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-sm peer-focus:text-purple-500 transition-all";

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Pengaturan Akun</h1>

      {/* Update Profil */}
      <div className="bg-white shadow rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Update Profil</h2>
        <form onSubmit={handleProfileUpdate} className="flex flex-col gap-4 relative">
          <div className="relative">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={inputClass}
            />
            <label className={labelClass}>Username</label>
          </div>
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
            Simpan Profil
          </button>
        </form>
      </div>

      {/* Update Email */}
      <div className="bg-white shadow rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Update Email</h2>
        <form onSubmit={handleEmailUpdate} className="flex flex-col gap-4 relative">
          <div className="relative">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
            <label className={labelClass}>Email</label>
          </div>
          <button className="bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
            Simpan Email
          </button>
        </form>
      </div>

      {/* Update Password */}
      <div className="bg-white shadow rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Ganti Password</h2>
        <form onSubmit={handlePasswordUpdate} className="flex flex-col gap-4 relative">
          <div className="relative">
            <input
              type="password"
              placeholder="Password Lama"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className={inputClass}
            />
            <label className={labelClass}>Password Lama</label>
          </div>
          <div className="relative">
            <input
              type="password"
              placeholder="Password Baru"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={inputClass}
            />
            <label className={labelClass}>Password Baru</label>
          </div>
          <div className="relative">
            <input
              type="password"
              placeholder="Konfirmasi Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputClass}
            />
            <label className={labelClass}>Konfirmasi Password</label>
          </div>
          <button className="bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
            Simpan Password
          </button>
        </form>
      </div>
    </div>
  );
}
