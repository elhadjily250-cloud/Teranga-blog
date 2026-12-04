// Articles mis en favori, partagés par le layout (useOutletContext).

import { useOutletContext } from "react-router";
import ListeArticles from "../components/ListeArticles";

export default function Favoris() {
  const { favoris, estFavori, toggleFavori } = useOutletContext();
  return (
    <section className="accueil">
      <h1>Mes favoris</h1>
      {favoris.length === 0 ? (
        <p className="discret">Aucun favori pour le moment.</p>
      ) : (
        <ListeArticles
          articles={favoris}
          favoris={favoris}
          estFavori={estFavori}
          onToggleFavori={toggleFavori}
        />
      )}
    </section>
  );
}

