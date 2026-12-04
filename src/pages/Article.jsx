// Détail d'un article (paramètre d'URL id) et ses commentaires.

import {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router';
import EtatRequete from '../components/EtatRequete.jsx';
import ListeCommentaires from '../components/ListeCommentaires.jsx';
import CommentaireForm from '../components/CommentaireForm.jsx';

const API='https://jsonplaceholder.typicode.com';


export default function Article() {
  const {id} = useParams();
  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    let annule = false;
    setChargement(true);
    setErreur(null);
    Promise.all([
      fetch(`${API}/posts/${id}`),
      fetch(`${API}/posts/${id}/comments`)
    ])
      .then(async ([rArticle, rCommentaires]) => {
        if (!rArticle.ok || !rCommentaires.ok) 
          throw new Error('Article introuvable');
        return [await rArticle.json(), await rCommentaires.json()];
      })
      .then(([dataArticle, dataCommentaires]) => {
        if (!annule) {
          setArticle(dataArticle);
          setCommentaires(dataCommentaires);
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
  }, [id]);

  function ajouterCommentaire({nom, message}) {
    setCommentaires((actuels) => [
      {
id: Date.now(),
name: nom,
body: message
      },
      ...actuels
    ]);
  }

  return (
    <section className="accueil">
      <EtatRequete chargement={chargement} erreur={erreur}>
        {article && (
          <>
            <h1>{article.title}</h1>
            <p>{article.body}</p>
            <p><Link to={`/auteurs/${article.userId}`}>Voir l'auteur</Link>
            </p>
            <h2>Commentaires ({commentaires.length})</h2>
            <CommentaireForm onAjouter={ajouterCommentaire}/>
            <ListeCommentaires commentaires={commentaires}/>
          </>
        )}
      </EtatRequete>
    </section>
  );
}
