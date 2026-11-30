import { useEffect, useState } from "react";

function ProdiForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState({ nama: "", jenjang: "S1" });
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(editing ? { nama: editing.nama, jenjang: editing.jenjang } : { nama: "", jenjang: "S1" });
    setError("");
  }, [editing]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.nama.trim()) {
      setError("Nama program studi wajib diisi");
      return;
    }
    onSave({ nama: form.nama.trim(), jenjang: form.jenjang });
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit} noValidate>
      <h2>{editing ? "Edit Program Studi" : "Tambah Program Studi"}</h2>
      <div className="field">
        <input value={form.nama} placeholder="Nama program studi" onChange={(e) => setForm({ ...form, nama: e.target.value })} />
        {error && <span className="error">{error}</span>}
      </div>
      <select value={form.jenjang} onChange={(e) => setForm({ ...form, jenjang: e.target.value })}>
        <option value="D3">D3</option>
        <option value="S1">S1</option>
        <option value="S2">S2</option>
      </select>
      <div className="card-actions">
        <button type="submit">{editing ? "Simpan" : "Tambah"}</button>
        {editing && <button type="button" onClick={onCancel}>Batal</button>}
      </div>
    </form>
  );
}

export default ProdiForm;
