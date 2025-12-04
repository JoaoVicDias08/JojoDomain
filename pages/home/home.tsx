import "./home.css";
import { FiSearch, FiUsers  } from "react-icons/fi";
import Button from "../../components/Button/Button";

export default function Home() {
  return (
    <div className="home-container" id="home">

    <div className="home-text-container">
      <h1 className="home-title">
       Conheça o universo de <span className="home-span">Jojo's Bizarre Adventure</span>
      </h1>

      <p className="home-desc">
        Explore personagens icônicos, habilidades únicas e histórias
        completamente <span className="home-span">bizarras</span>.
      </p>

      <div className="home-btn-container">

      <Button text="Explorar " navigateTo="/partes" className="home-btn-explore" icon={<FiSearch/>}/>
      <Button text="Ver personagens " navigateTo="/personagens" className="home-btn-characters" icon={<FiUsers/>}/>

      </div>

    </div>
    </div>
  );
}