import { Link } from 'react-router'
import photo from '../assets/photo-profil.jpg'

function Accueil() {
  return (
    <main className="accueil">
      <img className="portrait" src={photo} alt="Géraldine Loulier" />
      <div>
        <h1>Bonjour, je m’appelle Géraldine Loulier</h1>
        <p>Mariée et maman de quatre enfants.</p>
        <p>
          Après avoir travaillé plusieurs années pour le Ministère des transports, à la naissance
          de mon quatrième enfant, je décide de quitter la fonction publique pour me consacrer à ma
          famille.
        </p>
        <p>
          Puis une rencontre en 2019, Martine Scalzotto. Elle me propose un massage que je reçois.
          Ce massage relié au divin, nettoie les mémoires et me rend plus vivante, vibrante. C’est
          alors que je décide de me former auprès de Martine.
        </p>
        <p>
          Je crée alors MG Massage en 2020, au départ cela signifiait Massage Géraldine, maintenant
          ce M signifie Multidimensions. Car au fur et à mesure que je pratiquais, l’énergétique
          est venu à moi, je ressens, nettoie et reprogramme. Je ne cesse depuis de progresser en
          lien avec vous et le divin. L’ajout des sons diphoniques, du tambour chamanique et du
          toucher conscient dans ma pratique m’a ouvert d’autres champs des possibles.
        </p>
        <p>
          Vous souhaitez vivre et vibrer plus fort, vous rapprocher de votre essence divine, vous
          êtes au bon endroit.
        </p>
        <p>
          Chacun a des besoins différents, c’est pourquoi, je vous propose un panel de soins et de
          massages variés.
        </p>
        <p>
          Je vous laisse feuilleter ces quelques pages afin de choisir le soin qui vous correspond
          à ce moment précis.
        </p>
        <p className="signature">Bonne lecture et à bientôt</p>
        <Link className="bouton" to="/prestations">
          Voir les prestations
        </Link>
      </div>
    </main>
  )
}

export default Accueil
