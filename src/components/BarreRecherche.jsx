// Champ de recherche contrôlé.
// Props attendues : valeur (texte), onChangement (fonction).
export default function BarreRecherche({valeur, onChangement}) {
  return (
    <input
    type="text"
    className="barre-recherche"
    placeholder="Rechercher un article..."
    value={valeur}
    onChange={(e) => onChangement(e.target.value)}
    />
  );
    
}
