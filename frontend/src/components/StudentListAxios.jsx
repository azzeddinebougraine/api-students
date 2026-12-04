import { useEffect, useState } from "react";
import axios from "axios";

function StudentListAxios() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const endpoint = "http://localhost:3000/api/students"

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(endpoint);
        setStudents(response.data);
      } catch (error) {
        console.error("Erreur lors de l'appel API :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);
  if (loading) return <p>Chargement des données...</p>;
  return (
    <div>
      
      <h1>Liste des étudiants (axios)</h1>
      {students.map((student) => (
        <div key={student.id}>
          <p>Id: {student.id}</p>
          <p>Name: {student.name}</p>
          <p>Age: {student.age}</p>
          <p>{'------------------------------'}</p>
        </div>
      ))}
    </div>
  );
}
export default StudentListAxios;
