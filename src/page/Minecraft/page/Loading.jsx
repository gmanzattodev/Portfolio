import { useEffect, useState } from "react";
import "../css/Loading.css";
import { useLocation } from "react-router-dom";

export default function Loading({ setAparecer, setSumir }) {
  const [block, setBlock] = useState([]);
  const [progress, setPogress] = useState(0);

  const textos = [
    "Carregando Header",
    "Carregando seção",
    "Carregando menu",
    "Carregando cenário",
    "Gerando blocos",
    "Preparando mundos",
    "Carregando projetos",
    "Buscando repositórios",
    "Carregando imagens",
    "Finalizando portfólio",
  ];

  const cores = [
    "#151515",
    "#2a2a2a",
    "#221c1a",
    "#130f0b",
    "#0a5500",
    "rgb(4, 211, 0)",
  ];

  const totalTextos = textos.length;

  useEffect(() => {
    if (block.length >= totalTextos) return;

    const intervalo = setTimeout(() => {
      const proximoBloco = block.length + 1;
      setBlock((atual) => [...atual, proximoBloco]);

      if (proximoBloco === totalTextos) {
        setPogress(100);
        
      } else {
        const aumentar = Math.floor(Math.random() * 20) + 1;
        const limite = 100 - (totalTextos - proximoBloco);
        setPogress((atual) => Math.min(atual + aumentar, limite));
      }
    }, 2000);

    return () => clearTimeout(intervalo);
  }, [block.length, totalTextos]);

  const { state } = useLocation();
  const destino = state?.destino;

  useEffect(() => {
    if (!destino || block.length !== totalTextos) return;

    setAparecer(true)
    setSumir(false)

    const timer = setTimeout(() => {
      window.location.assign(destino);
      
    }, 1000);

    return () => clearTimeout(timer);
  }, [block.length, totalTextos, destino]);

  
  const indiceTexto = Math.min(block.length - 1, textos.length - 1);

  return (
    <>
      <section className="loading">
        <label className="progress-loading">
          <p>Loading portfólio...</p>
          <progress value={progress} max="100"></progress>
        </label>
        <div className="pilha">
          {block.length > 0 && (
            <div className="texto">
              <p key={indiceTexto}>{textos[indiceTexto]}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
