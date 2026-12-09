import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import MundoSingle from "../React-components/MundoSingle";
import "../css/singleplayer.css";
import { projetos } from "../../../data/projetos";
import { demonstracoes } from "../../../data/demonstracoes";
import ModalMundo from "../React-components/ModalMundo";
import Loading from "./Loading";

export default function SinglePlayer() {
  const [input, setInput] = useState("");
  const [selectMundo, setSelectMundo] = useState(false);
  const [tecnologia, setTecnologia] = useState(false);
  const modalRef = useRef(null);

  const busca = input.trim().toLowerCase();
  const projetosFiltrados = projetos.filter((projeto) =>
    projeto.titulo.toLowerCase().includes(busca),
  );
  const demo = demonstracoes.find((d) => d.id === selectMundo);
  const projetosLink = projetos.find((p) => p.id === selectMundo)?.link;

  return (
    <>
      <section className="singleplayer">
        <div className="sear-port">
          <h3>Select Portfólio</h3>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <MundoSingle
          tecnologia={tecnologia}
          setSelectMundo={setSelectMundo}
          selectMundo={selectMundo}
          projetosFiltrados={projetosFiltrados}
        />
        
        <ModalMundo demo={demo} modalRef={modalRef} />
        <div className="btns-single">
          <div className="btn-single">
            <Link to="/Loading" state={{ destino: projetosLink }}>
              <button className={selectMundo ? "" : "none"}>
                {projetosLink === null
                  ? "Não tem projeto"
                  : "Explorar projetos"}
              </button>
            </Link>

            <div className="buttons-single">
              <a
                href={projetos.find((p) => p.id === selectMundo)?.repositorio}
                target="_blank"
              >
                <button className={selectMundo ? "" : "none"}>Código</button>
              </a>
              <button onClick={() => setTecnologia((anterior) => !anterior)}>
                Tecnologias
              </button>
            </div>
          </div>
          <div className="btn-single">
            <button
              className={`${selectMundo ? "" : "none"}`}
              onClick={() => modalRef.current.showModal()}
            >
              Ver demonstração
            </button>
            <div className="buttons-single">
              <a
                href="https://wa.me/5519995937457"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button>Contato</button>
              </a>
              <button>
                <Link to="/">Voltar</Link>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
