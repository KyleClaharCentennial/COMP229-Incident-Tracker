function StudentTable({ students, onDelete, onEdit }) { 
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th><th>Email</th><th>Program</th><th>Year</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s._id}>
            <td>{s.name}</td>
            <td>{s.email}</td>
            <td>{s.program}</td>
            <td>{s.year}</td>
            <td>
              <button onClick={() => onEdit(s)}>Edit</button>
              <button onClick={() => onDelete(s._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;