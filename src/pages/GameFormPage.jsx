import { useState, useEffect } from "react";
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";

const initialFormData = {
  name: "",
  playersMin: "",
  playersMax: "",
  ageMin: "",
  time: "",
  description: "",
  image: "",
  difficulty: "",
  categoryId: "",
};

export default function GameFormPage() {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        //indirizzo di chiamata
        const response = await fetch(`${backendApi}categories`);
        //verifica se tutto apposto
        if (!response.ok) {
          throw new Error("Errore nel caricare le categorie");
        }
        const data = await response.json(); //conversione formato dati
        //stato variabile
        setCategories(data);
      } catch (err) {
        //gestione errori
        setError(err.message);
      } finally {
        //fine chiamata
        setLoading(false);
      }
    }
    fetchCategories();
  }, []); //[]una volta sola
  console.log(categories)
  return (
    <section className="container">
      {loading && <Loader />}
      {error && <Alert message={error} />}
      <h1>creazione gioco</h1>
    </section>
  );
}
