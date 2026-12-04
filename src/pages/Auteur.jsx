// Fiche d'un auteur (paramètre d'URL id) et ses articles.

import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router";
import EtatRequete from "../components/EtatRequete";
import ListeArticles from "../components/ListeArticles";

const API = "https://jsonplaceholder.typicode.com";

export default function Auteur() {
  const { id } = useParams();
  const { estFavori, toggleFavori } = useOutletContext();
  const [auteur, setAuteur] = useState(null);
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    let annule = false;
    setChargement(true);
    setErreur(null);
    Promise.all([
      fetch(`${API}/users/${id}`),
      fetch(`${API}/users/${id}/posts`),
    ])
      .then(async ([rAuteur, rArticles]) => {
        if (!rAuteur.ok || !rArticles.ok) throw new Error("Auteur introuvable");
        return [await rAuteur.json(), await rArticles.json()];
      })
      .then(([a, p]) => {
        if (!annule) {
          setAuteur(a);
          setArticles(p);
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
  }, [id]);

  return (
    <section className="accueil">
      <EtatRequete chargement={chargement} erreur={erreur}>
        {auteur && (
          <>
            <h1>{auteur.name}</h1>
            <p>
              {auteur.email} · {auteur.company?.name}
            </p>
            <h2>Articles de cet auteur</h2>
            <ListeArticles
              articles={articles}
              favoris={[]}
              estFavori={estFavori}
              onToggleFavori={toggleFavori}
            />
          </>
        )}
      </EtatRequete>
    </section>
  );
}
