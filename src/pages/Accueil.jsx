// Page d'accueil : présentation et les derniers articles.

import { Link } from "react-router";

export default function Accueil() {
  return (
    <section className="accueil">
      <h1>Bienvenue chez Teranga Blog</h1>
      <p>Découvrez nos articles et les auteurs qui les écrivent.</p>
      <p>
        <Link to="/articles">Voir les articles</Link>
      </p>
    </section>
  );
}
