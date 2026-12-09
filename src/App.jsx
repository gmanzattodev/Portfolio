import "./App.css";
import Hero from "./page/interativo/hero/Hero";
import Header from "./page/interativo/Header/Header";
import { useState } from "react";
import Sobre from "./page/interativo/Sobre";
import Mao from "./assets/img/mao.webp";
import Projetos from "./page/interativo/Projetos";
import livro from "./assets/img/contato.png";
import Livro from "./React-components/livros/livro";
import LivroEncantado from "./assets/img/livroEncantado.png";
import MinecraftInicio from "./page/Minecraft/React-components/MinecraftInicio";

function App() {
  const [BlocosGrama, setBlocosGrama] = useState(null);
  const [block1, setBlock1] = useState(false);
  const [block2, setBlock2] = useState(false);
  const [block3, setBlock3] = useState(false);
  const [img, setImg] = useState(Mao);
  const [abrirLivro, setAbrirLivro] = useState(false);
  const [selectMundo, setSelectMundo] = useState(false);
  const [sumir, setSumir] = useState(true)
  const [aparecer, setAparecer] = useState(false)

  return (
    <>
      {aparecer && (
        <main
          className="fundoPrincipal"
          onContextMenu={(e) => {
            e.preventDefault();
            setAbrirLivro(img === livro ? true : false);
          }}
        >
          <Header BlocosGrama={BlocosGrama} />
          <Hero
            setBlocosGrama={setBlocosGrama}
            block1={block1}
            setBlock1={setBlock1}
            block2={block2}
            setBlock2={setBlock2}
            block3={block3}
            setBlock3={setBlock3}
          />
          <Sobre />
          <Projetos setImg={(novaImg) => {
            setImg(novaImg);
            setAbrirLivro(false)
          }} />
          <img
            className={`${img === livro ? "livro mao" : "mao"} ${img === LivroEncantado ? "mao escrito" : "mao"}`}
            src={img}
            alt="mao do steve"
          />
          {abrirLivro && <Livro setImg={setImg} />}
        </main>
      )}
       {sumir ? <MinecraftInicio setSelectMundo={setSelectMundo} selectMundo={selectMundo} setSumir={setSumir} setAparecer={setAparecer} /> : null }
      
    </>
  );
}

export default App;
