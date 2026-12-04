// Affiche chargement, erreur ou le contenu (children) selon l'état d'une requête.
// Props attendues : chargement (booléen), erreur (texte ou null), children.
export default function EtatRequete({chargement, erreur, children}) {
  if (chargement) {
    return <p className="discret">Chargement...</p>;
  }
  if (erreur) {
    return <p className="discret">Erreur : {erreur}</p>;
  }
  return children;
}
