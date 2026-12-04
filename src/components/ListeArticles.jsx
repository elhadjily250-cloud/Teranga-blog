// Affiche une liste de cartes d'articles.
// Props attendues : articles (tableau), favoris (tableau d'identifiants), onBasculerFavori (fonction).
import ArticleCard from './ArticleCard';

export default function ListeArticles({ articles, favoris = [], estFavori, onToggleFavori }) {
  if (articles.length === 0) {
    return <p className="discret">Aucun article à afficher.</p>;
  }

  const articleEstFavori = (article) =>
    typeof estFavori === "function"
      ? estFavori(article.id)
      : favoris.some((favori) =>
          typeof favori === "object" ? favori.id === article.id : favori === article.id
        );

  return (
    <div className="liste-articles">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          {...article}
          estFavori={articleEstFavori(article)}
          onToggleFavori={() => onToggleFavori(article)}
        />
      ))}
    </div>
  );
}
