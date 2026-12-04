// Liste des auteurs chargés depuis l'API.

import { useEffect, useState } from "react";
import { Link } from "react-router";
import EtatRequete from "../components/EtatRequete";

export default function Auteurs() {
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    let annule = false;
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => {
        if (!r.ok) throw new Error(`Statut ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!annule) {
          setAuteurs(data);
          setChargement(false);
        }
      })
      .catch((e) => {
        if (!annule) {
          setErreur(e.message);
          setChargement(false);
        }
      });
    return () => {
      annule = true;
    };
  }, []);

  return (
    <section className="accueil">
      <h1>Auteurs</h1>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ul className="liste-auteurs">
          {auteurs.map((a) => (
            <li key={a.id}>
              <Link to={`/auteurs/${a.id}`}>{a.name}</Link>
            </li>
          ))}
        </ul>
      </EtatRequete>
    </section>
  );
}
