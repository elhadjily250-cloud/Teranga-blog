// Liste des articles chargés depuis l'API, avec recherche.

import { useState, useEffect } from 'react';
import {useOutletContext} from 'react-router';
import EtatRequete from '../components/EtatRequete.jsx';
import BarreRecherche from '../components/BarreRecherche.jsx';
import ListeArticles from '../components/ListeArticles.jsx';

const URL_ARTICLES = 'https://jsonplaceholder.typicode.com/posts';

export default function Articles() {
  const { favoris, estFavori, toggleFavori } = useOutletContext();
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    let annule = false;
    setChargement(true);
    setErreur(null);
    fetch(URL_ARTICLES)
      .then((response) => {
        if (!response.ok) throw new Error('Erreur HTTP ' + response.status);
        return response.json();
      })
      .then((data) => {
        if (!annule) {
          setArticles(data);
          setChargement(false);
        }
      })
      .catch((error) => {
        if (!annule) {
          setErreur(error.message);
          setChargement(false);
        }
      });

    return () => {
      annule = true;
    };
  }, []);

  const filtres = articles.filter((a) =>
    a.title.toLowerCase().includes(recherche.toLowerCase())
);

  return (
    <section className="accueil">
      <h1>Articles</h1>
      <p>Articles en favoris : {favoris.length}</p>
      <BarreRecherche
        valeur={recherche}
        onChangement={(valeur) => setRecherche(valeur)}/>
      <EtatRequete chargement={chargement} erreur={erreur}>
        <ListeArticles
          articles={filtres}
          favoris={favoris}
          estFavori={estFavori}
          onToggleFavori={toggleFavori}/>
      </EtatRequete>
    </section>
  );
}
