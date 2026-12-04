// Carte d'un article.
// Props attendues : article (objet avec id, title, body), et plus tard estFavori, onBasculerFavori.

import { Link } from "react-router";

const LONGUEUR_EXTRAIT = 100;

function extrait(texte) {
  if (texte.length <= LONGUEUR_EXTRAIT) return texte;
  return texte.slice(0, LONGUEUR_EXTRAIT).trimEnd() + "...";
}

export default function ArticleCard({id, title, body, estFavori, onToggleFavori}) {
  return (
   <article className="article-card"> 
   <h2>
     <Link to={'/articles/' + id}>{title}</Link>
   </h2>
    <p>{extrait(body)}</p>
    <button type="button" onClick={onToggleFavori} aria-pressed={estFavori}>
      {estFavori ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
    </button>
   </article>
  )
    
}
