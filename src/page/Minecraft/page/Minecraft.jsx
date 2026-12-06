import "../css/minecraft.css";
import video from "../../../assets/video/fundo.mp4";

export default function Minecraft() {
  return (
    <>
      <section className="minecraft">
        <video className="videoFundo" muted autoPlay loop playsInline>
            <source src={video} type="video/mp4"/>
        </video>
        <article className="info-mine">
          <div className="titulo">
            <h1>MANZATTO</h1>
            <p>PORTFOLIO EDITION</p>
            <span>O próximo player é você!</span>
          </div>

          <div className="btns-mine">
            <button>Entrar no mundo</button>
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
