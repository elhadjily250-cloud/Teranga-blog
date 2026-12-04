// Mise en page partagée : barre de navigation (NavLink) + zone de page (Outlet).
// L'état des favoris sera remonté ici puis partagé avec useOutletContext.
// Le logo est fourni : public/logo-teranga-blog.png, servi à l'adresse /logo-teranga-blog.png.
// Affiche-le dans la barre de navigation (balise img avec un texte alternatif), avec un Link vers l'accueil.

import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

export default function LayoutPrincipal() {
  const [favoris, setFavoris] = useState([]);

  function toggleFavori(article) {
    setFavoris((actuels) =>
      actuels.some((a) => a.id === article.id)
        ? actuels.filter((a) => a.id !== article.id)
        : [...actuels, article]
    );
  }

  const estFavori = (id) => favoris.some((a) => a.id === id);

  return (
    <>
      <header className="navbar">
        <Link to="/" className="navbar-logo">
          <img src="/logo-teranga-blog.png" alt="Teranga Blog" />
        </Link>
        <nav>
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/auteurs">Auteurs</NavLink>
          <NavLink to="/favoris">Favoris ({favoris.length})</NavLink>
        </nav>
      </header>
      <main>
        <Outlet context={{ favoris, estFavori, toggleFavori }} />
      </main>
    </>
  );
}
