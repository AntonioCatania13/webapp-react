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
  function handleChange(e) {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    })
}
console.log(formData)
  return (
    <section className="container">
      <h1>Creazione di un nuovo gioco</h1>
      {loading && <Loader />}
      {error && <Alert message={error} />}

      <form>
        <div className="mb-3">
            <label htmlFor="name" className="form-label">
                Nome del gioco
            </label>
            <input 
            id="name"
            name="name"
            type="text"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            />
        </div>

        <div className="mb-3">
            <label htmlFor="playersMin" className="form-label">
               Giocatori minimi
            </label>
            <input 
            id="playersMin"
            name="playersMin"
            type="number"
            className="form-control"
            value={formData.playersMin}
            onChange={handleChange}
            />
        </div>

        <div className="mb-3">
            <label htmlFor="playersMax" className="form-label">
                Giocatori massimi
            </label>
            <input 
            id="playersMax"
            name="playersMax"
            type="number"
            className="form-control"
            value={formData.playersMax}
            onChange={handleChange}
            />
        </div>

        <div className="mb-3">
            <label htmlFor="ageMin" className="form-label">
                Età minima
            </label>
            <input 
            id="ageMin"
            name="ageMin"
            type="number"
            className="form-control"
            value={formData.ageMin}
            onChange={handleChange}
            />
        </div>

        <div className="mb-3">
            <label htmlFor="time" className="form-label">
                Tempo medio di una partita
            </label>
            <input 
            id="time"
            name="time"
            type="number"
            className="form-control"
            value={formData.time}
            onChange={handleChange}
            />
        </div>
        
        <div className="mb-3">
            <label htmlFor="difficulty" className="form-label">
                Difficoltà del gioco
            </label>
            <input 
            id="difficulty"
            name="difficulty"
            type="number"
            min={1}
            max={5}
            className="form-control"
            value={formData.difficulty}
            onChange={handleChange}
            />
        </div>

        <div className="mb-3">
            <label htmlFor="description" className="form-label">
                Descrizione del gioco
            </label>
            <textarea 
            id="description"
            name="description"
            rows={4}
            className="form-control"
            value={formData.description}
            onChange={handleChange}
            />
        </div>

        <div className="mb-3">
            <label htmlFor="image" className="form-label">
                Immagine 
            </label>
            <input 
            id="image"
            name="image"
            type="url"
            className="form-control"
            value={formData.image}
            onChange={handleChange}
            />
        </div>
        <div className="mb-3">
            <label htmlFor="categoryId" className="form-label">
                Categoria
            </label>
            <select 
            id="categoryId"
            name="categoryId"
            className="form-select"
            value={formData.categoryId}
            onChange={handleChange}
            >
            <option value="" disabled>Scegli una categoria</option>
            {categories.map((category) => (
                <option key={category.id} value={category.id}>
                    {category.name}
                </option>
            ))}
            </select>
        </div>
      </form>
    </section>
  );
}
