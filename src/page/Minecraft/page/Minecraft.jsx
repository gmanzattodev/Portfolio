import "../css/minecraft.css";
import video from "../../../assets/video/fundo.mp4";
import Fundo from "../../../assets/img/minecraft/fundoV.png";
import { Link } from "react-router-dom";

export default function Minecraft() {
  return (
    <>
      <section className="minecraft">
        <video className="videoFundo" muted autoPlay loop playsInline poster={Fundo}>
            <source src={video} type="video/mp4"/>
        </video>
        <article className="info-mine">
          <div className="titulo">
            <h1>MANZATTO</h1>
            <p>PORTFOLIO EDITION</p>
            <span>O próximo player é você!</span>
          </div>

          <div className="btns-mine">
            <button><Link to="/SinglePlayer">Entrar no mundo</Link></button>
            <button>Meus projetos</button>
            <button>Quem sou eu</button>
            <div className="btn-2">
              <button>Opções</button>
              <button>Contato</button>
            </div>
          </div>

          <div className="bottombar">
            <p className="p1">Manzatto 2.0</p>
            <p className="p2">Copyright Manzatto</p>
          </div>
        </article>
      </section>
    </>
  );
}
