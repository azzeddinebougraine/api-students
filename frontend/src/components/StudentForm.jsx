import { useState } from "react";
import axios from "axios";

export function StudentForm() {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    age: "",
  });

  const [error, setError] = useState(null); // Pour gérer les erreurs
  const [message, setMessage] = useState(null); // Pour afficher un message de succès

  const endpoint = "http://localhost:3000/api/students"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

    const handleSubmit = async (e) => {
    e.preventDefault();
    // Validation basique
    for (let key in formData) {
      if (!formData[key]) {
        alert(`Le champ ${key} est obligatoire.`);
        return;
      }
    }

    //console.log("Données du formulaire :", formData);
    try {
        // Requête POST avec Axios
        const response = await axios.post(endpoint, formData);
  
        setMessage("Données envoyées avec succès !");
        console.log("Réponse de l'API :", response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Erreur lors de l'envoi des données");
      }
  };

  return (
    <div>
        <h1>Formulaire des étudiants </h1>
        <form onSubmit={handleSubmit}>
            <label> Id: </label>
            <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
            />
            <br />
            <label> Name: </label>
            <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
            />
            <br />
            <label> Age: </label>
            <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
            />
            <br />
            <button type="submit">Envoyer</button>
        </form>
      

        {message && <p style={{ color: "green" }}>{message}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
    
  );
}
