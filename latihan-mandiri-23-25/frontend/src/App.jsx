// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Component tree (sudah lengkap dari Pertemuan 17-22): App (state) -> PageHeader, LoginForm|MahasiswaForm, SearchBar, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap.
// TODO 3: lengkapi pengambilan data (GET) dan pengiriman data (POST) di bawah ini.

import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";
import ProdiForm from "./components/ProdiForm";
import ProdiList from "./components/ProdiList";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingMahasiswa, setEditingMahasiswa] = useState(null);

  async function loadMahasiswa() {
    setLoading(true);
    try {
      const res = await api.get("/mahasiswa?limit=100");
      setMahasiswa(res.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || `Gagal memuat data mahasiswa: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadMahasiswa(); }, []);

  async function handleTambah(mahasiswaBaru) {
    try {
      const res = await api.post("/mahasiswa", mahasiswaBaru);
      setMahasiswa((prev) => [...prev, res.data]);
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menambah data (pastikan Anda sudah login)");
    }
  }

  async function handleEdit(id, data) {
    try {
      const res = await api.put(`/mahasiswa/${id}`, data);
      setMahasiswa((prev) => prev.map((item) => item._id === id ? res.data : item));
      setEditingMahasiswa(null);
    } catch (err) {
      alert(err.response?.data?.message || "Gagal mengubah data mahasiswa");
    }
  }

  async function handleHapus(id, nama) {
    if (!window.confirm(`Hapus mahasiswa ${nama}?`)) return;
    try {
      await api.delete(`/mahasiswa/${id}`);
      setMahasiswa((prev) => prev.filter((item) => item._id !== id));
      if (editingMahasiswa?._id === id) setEditingMahasiswa(null);
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menghapus data mahasiswa");
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  const mahasiswaTersaring = mahasiswa.filter((m) =>
    m.nama.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            editing={editingMahasiswa}
            onTambah={handleTambah}
            onEdit={handleEdit}
            onCancel={() => setEditingMahasiswa(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          onEdit={isLoggedIn ? (_id, data) => setEditingMahasiswa(data) : undefined}
          onDelete={isLoggedIn ? handleHapus : undefined}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function ProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  async function loadProdi() {
    setLoading(true);
    try {
      const res = await api.get("/prodi");
      setProdi(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Gagal memuat program studi");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadProdi(); }, []);

  async function saveProdi(data) {
    try {
      if (editing) {
        const res = await api.put(`/prodi/${editing._id}`, data);
        setProdi((prev) => prev.map((item) => item._id === editing._id ? res.data : item));
      } else {
        const res = await api.post("/prodi", data);
        setProdi((prev) => [...prev, res.data]);
      }
      setEditing(null);
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menyimpan program studi");
    }
  }

  async function deleteProdi(id, nama) {
    if (!window.confirm(`Hapus program studi ${nama}?`)) return;
    try {
      await api.delete(`/prodi/${id}`);
      setProdi((prev) => prev.filter((item) => item._id !== id));
      if (editing?._id === id) setEditing(null);
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menghapus program studi");
    }
  }

  return (
    <>
      {!isLoggedIn && <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />}
      {isLoggedIn && <ProdiForm editing={editing} onSave={saveProdi} onCancel={() => setEditing(null)} />}
      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <ProdiList prodi={prodi} canEdit={isLoggedIn} onEdit={setEditing} onDelete={deleteProdi} />}
    </>
  );
}

function App() {
  return (
    <div className="app">
      <PageHeader />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        <Route path="/prodi" element={<ProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;
