function SubjectList() {
  const subjects = ["Toán", "Lý", "Hóa", "Anh"];

  return (
    <ul>
      {subjects.map((sub, index) => (
        <li key={index}>{sub}</li>
      ))}
    </ul>
  );
}

export default SubjectList;
