// Affiche les commentaires d'un article.
// Props attendues : commentaires (tableau avec id, name, body).
export default function ListeCommentaires({commentaires}) {
  if (commentaires.length === 0) {
    return <p className="discret">Aucun commentaire pour cet article.</p>;
  }

  return (
    <ul className="liste-commentaires">
      {commentaires.map((commentaire) => (
        <li key={commentaire.id}>
          <strong>{commentaire.name}</strong>
          <p>{commentaire.body}</p>
        </li>
      ))}
    </ul>
  );
}

