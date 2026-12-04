// Page 404, affichée pour toute URL inconnue.

import { Link } from "react-router";

export default function Introuvable() {
  return (
    <section className="accueil">
      <h1>Page introuvable</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </section>
  );
}
