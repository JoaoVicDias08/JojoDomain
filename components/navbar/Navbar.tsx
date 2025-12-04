import './Navbar.css'
import  Logo from '../../../public/JojoDomainLogo.png'

export default function Navbar() {
    return (
        <div className="nav-container">
            <a href="home" className='nav-logo-btn'>
            <img src={Logo} alt="JojoDomain logo" className='nav-logo'/>
            </a>
            <ul className='nav-ul'>
                <li className='nav-links'>
                    <a href="Home">Home</a>
                </li>
                <li className='nav-links'>
                    <a href="Home">Partes</a>
                </li>
                <li className='nav-links'>
                    <a href="Home">Personagens</a>
                </li>
                <li className='nav-links'>
                    <a href="Home">Curiosidades</a>
                </li>
                <li className='nav-links'>
                    <a href="Home">Prêmios</a>
                </li>
                <li className='nav-links'>
                    <a href="Home">Músicas</a>
                </li>
                <li className='nav-links'>
                    <a href="Home">Sobre</a>
                </li>
            </ul>
        </div>
    )
}