// Mini Project - Pertemuan 23-24-25: Komponen anak, menerima data lewat props (sudah lengkap dari Pertemuan 17-18)

function MahasiswaCard({ mahasiswa, canEdit, onEdit, onDelete }) {
  const { _id, nama, nim } = mahasiswa;
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>
      {canEdit && <div className="card-actions">
        <button type="button" onClick={() => onEdit(_id, mahasiswa)}>Edit</button>
        <button type="button" onClick={() => onDelete(_id, nama)}>Hapus</button>
      </div>}
    </div>
  );
}

export default MahasiswaCard;
