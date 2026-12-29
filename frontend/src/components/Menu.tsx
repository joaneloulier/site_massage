import { NavLink } from 'react-router'
import feuille from '../assets/feuille.png'

function Menu() {
    return (
        <header className="menu">
            <NavLink to="/" className="logo">
                <img src={feuille} alt="" />
                MG Massage
            </NavLink>
            <nav>
                {/* end : « Accueil » n'est actif que sur « / », pas sur toutes les pages */}
                <NavLink to="/" end>Accueil</NavLink>
                <NavLink to="/prestations">Prestations</NavLink>
                <NavLink to="/reserver">Réserver</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </nav>
        </header>
    )
}

export default Menu
