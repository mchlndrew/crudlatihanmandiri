function ProdiList({ prodi, canEdit, onEdit, onDelete }) {
  if (prodi.length === 0) return <p className="empty">Belum ada program studi.</p>;

  return (
    <div className="mahasiswa-list">
      {prodi.map((item) => (
        <div className="card" key={item._id}>
          <h3>{item.nama}</h3>
          <p>Jenjang: {item.jenjang}</p>
          {canEdit && <div className="card-actions">
            <button type="button" onClick={() => onEdit(item)}>Edit</button>
            <button type="button" onClick={() => onDelete(item._id, item.nama)}>Hapus</button>
          </div>}
        </div>
      ))}
    </div>
  );
}

export default ProdiList;
