<div align="center">

# Giovani Manzatto · Portfólio

**Desenvolvimento front-end, interfaces interativas e projetos autorais.**

[**Ver demo**](https://gmanzattodev.github.io/Portfolio/) · [**Ver repositório**](https://github.com/gmanzattodev/Portfolio) · [Perfil no GitHub](https://github.com/gmanzattodev)

[![React](https://img.shields.io/badge/React-15232E?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-15232E?style=flat-square&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-15232E?style=flat-square&logo=vite&logoColor=9E8AFF)](https://vite.dev/)
[![GSAP](https://img.shields.io/badge/GSAP-15232E?style=flat-square&logo=greensock&logoColor=88CE02)](https://gsap.com/)

[Entrada](#entrada) · [Portfólio profissional](#portfólio-profissional) · [Portfólio interativo Minecraft](#portfólio-interativo-minecraft) · [Receitas](#guia-de-receitas) · [Rodar localmente](#rodar-localmente)

</div>

<p align="center"><a href="https://gmanzattodev.github.io/Portfolio/"><img src="./docs/capturas/bancada-esportcars.jpg" width="960" alt="Captura do portfólio interativo com o catálogo de aplicações, a receita de EsportCars preenchida na bancada 3 × 3 e o ícone do carro no espaço de resultado." /></a><br /><sub>A receita de EsportCars preenchida na bancada, com o projeto revelado à direita.</sub></p>

---

## Entrada

A tela inicial apresenta quem sou, as tecnologias que uso e dois caminhos para conhecer meu trabalho. Escolha a versão profissional para consultar projetos e habilidades ou entre no modo interativo para descobrir projetos na bancada.

<table>
  <tr>
    <th width="50%">Portfólio profissional</th>
    <th width="50%">Portfólio interativo</th>
  </tr>
  <tr>
    <td align="center"><a href="#portfólio-profissional"><img src="./src/assets/img/imgEntrada/cardProfissional.png" alt="Arte do cartão da experiência profissional" width="360" /></a></td>
    <td align="center"><a href="#portfólio-interativo-minecraft"><img src="./src/assets/img/imgEntrada/cardMine.png" alt="Arte do cartão da experiência interativa inspirada em Minecraft" width="360" /></a></td>
  </tr>
</table>

## Portfólio profissional

Uma apresentação direta do meu trabalho como desenvolvedor front-end em formação. A navegação leva às seções **Início**, **Sobre**, **Tecnologias**, **Projetos** e **Contato**. A seção de tecnologias reúne HTML, CSS, JavaScript, React, GSAP e Git com barras que representam meu progresso nos estudos.

| Projeto em destaque | O que você encontra |
| --- | --- |
| [Site do estúdio](https://gmanzattodev.github.io/Mariliamanzattofurlan/) | Portfólio de fotografia com agendamento pelo WhatsApp. |
| [GM OS 2.0](https://github.com/gmanzattodev/GMOS-2.0) | Uma área de trabalho no navegador com dock e janelas. |
| **Kombi OS** | Interface multimídia de um projeto automotivo. |

## Portfólio interativo Minecraft

Uma experiência web inspirada em Minecraft. Clique nos ícones da hotbar ou use as teclas `1` para **Início**, `2` para **Sobre** e `3` para **Projetos**. Procure os três blocos de grama na abertura, adicione uma história à estante e combine itens para revelar projetos.

### Como usar a bancada

1. Vá até **Projetos**, clique em **Explorar projetos** e, depois, no livro que aparece.
2. Na bancada, selecione **Descobrir sites**. Abra a aba **Aplicações** e clique em um projeto para preencher a grade com a receita.
3. Para montar uma receita à mão, selecione um ingrediente no catálogo e clique no espaço desejado. No computador, use o botão direito sobre um espaço para esvaziá-lo.
4. Quando os nove espaços coincidirem com a receita, o ícone aparece no quadrado à direita. Clique nele para abrir o destino quando houver um link configurado.

### Como a bancada reconhece uma receita

A bancada guarda os nove espaços em um array, usando `null` nas posições vazias. A cada mudança, o componente compara o nome do ingrediente em cada posição com as combinações cadastradas. O resultado só aparece quando as nove posições batem, incluindo as vazias. A mesma grade funciona ao montar a receita à mão ou ao escolhê-la no catálogo.

[Ver a lógica da bancada](./src/React-components/CraftTable/Resultado.jsx)

### Guia de receitas

As **16 combinações** abaixo reproduzem o arquivo [`combinacoes.js`](./src/data/combinacoes.js). A bancada tem **3 × 3 espaços**. Leia cada linha da esquerda para a direita e deixe os espaços vazios como aparecem na imagem. Clique em um cartão para ampliá-lo.

<table>
  <tr>
    <td align="center" width="50%"><a href="./docs/receitas/esportcars.png"><img src="./docs/receitas/esportcars.png" width="448" alt="EsportCars. Linha 1 da esquerda para a direita, vazio, Vidro, vazio. Linha 2 da esquerda para a direita, Alavanca, Carrinho-de-mina, Redstone. Linha 3 da esquerda para a direita, Trilho elétrico, Trilho elétrico, Trilho elétrico." /></a></td>
    <td align="center" width="50%"><a href="./docs/receitas/agro.png"><img src="./docs/receitas/agro.png" width="448" alt="Agro. Linha 1 da esquerda para a direita, vazio, Muda de pinheiro, vazio. Linha 2 da esquerda para a direita, Trigo, Trigo, Trigo. Linha 3 da esquerda para a direita, vazio, Funil, Baú." /></a></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="./docs/receitas/gmos.png"><img src="./docs/receitas/gmos.png" width="448" alt="GM OS. Linha 1 da esquerda para a direita, Vidro, Vidro, Vidro. Linha 2 da esquerda para a direita, vazio, Alavanca, vazio. Linha 3 da esquerda para a direita, vazio, Redstone, vazio." /></a></td>
    <td align="center" width="50%"><a href="./docs/receitas/gmos-2.png"><img src="./docs/receitas/gmos-2.png" width="448" alt="GM OS 2.0. Linha 1 da esquerda para a direita, Vidro, Vidro, Vidro. Linha 2 da esquerda para a direita, Comparador de redstone, Bloco de comando, Baú. Linha 3 da esquerda para a direita, vazio, Redstone, vazio." /></a></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="./docs/receitas/minetec.png"><img src="./docs/receitas/minetec.png" width="448" alt="Minetec. Linha 1 da esquerda para a direita, vazio, Picareta de diamante, vazio. Linha 2 da esquerda para a direita, Bloco de tijolos, Bancada de trabalho, Bloco de tijolos. Linha 3 da esquerda para a direita, vazio, Redstone, vazio." /></a></td>
    <td align="center" width="50%"><a href="./docs/receitas/portfolio.png"><img src="./docs/receitas/portfolio.png" width="448" alt="Portfólio. Linha 1 da esquerda para a direita, vazio, Estandarte, vazio. Linha 2 da esquerda para a direita, Livro e pena, Moldura, Pintura. Linha 3 da esquerda para a direita, vazio, Bússola, vazio." /></a></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="./docs/receitas/marilia.png"><img src="./docs/receitas/marilia.png" width="448" alt="Marilia. Linha 1 da esquerda para a direita, vazio, Vidro, vazio. Linha 2 da esquerda para a direita, vazio, Pintura, vazio. Linha 3 da esquerda para a direita, vazio, Moldura, vazio." /></a></td>
    <td align="center" width="50%"><a href="./docs/receitas/marilia-manzatto-furlan.png"><img src="./docs/receitas/marilia-manzatto-furlan.png" width="448" alt="Marilia Manzatto Furlan Fotografia. Linha 1 da esquerda para a direita, Pintura, Estandarte, Pintura. Linha 2 da esquerda para a direita, Vidro, Moldura, Vidro. Linha 3 da esquerda para a direita, vazio, Livro e pena, vazio." /></a></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="./docs/receitas/natal.png"><img src="./docs/receitas/natal.png" width="448" alt="Natal. Linha 1 da esquerda para a direita, vazio, Estrela do Nether, vazio. Linha 2 da esquerda para a direita, vazio, Muda de pinheiro, vazio. Linha 3 da esquerda para a direita, Muda de pinheiro, Baú, Muda de pinheiro." /></a></td>
    <td align="center" width="50%"><a href="./docs/receitas/bio.png"><img src="./docs/receitas/bio.png" width="448" alt="Bio. Linha 1 da esquerda para a direita, vazio, Moldura, vazio. Linha 2 da esquerda para a direita, Livro, Bússola, Pintura. Linha 3 da esquerda para a direita, vazio, Livro e pena, vazio." /></a></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="./docs/receitas/projeto-linux.png"><img src="./docs/receitas/projeto-linux.png" width="448" alt="Projeto Linux. Linha 1 da esquerda para a direita, vazio, Alavanca, vazio. Linha 2 da esquerda para a direita, Livro, Funil, Baú. Linha 3 da esquerda para a direita, vazio, Bloco de comando, vazio." /></a></td>
    <td align="center" width="50%"><a href="./docs/receitas/linux.png"><img src="./docs/receitas/linux.png" width="448" alt="Linux. Linha 1 da esquerda para a direita, vazio, Livro, vazio. Linha 2 da esquerda para a direita, Alavanca, Bloco de comando, Redstone. Linha 3 da esquerda para a direita, vazio, Livro e pena, vazio." /></a></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="./docs/receitas/javascript.png"><img src="./docs/receitas/javascript.png" width="448" alt="JavaScript. Linha 1 da esquerda para a direita, vazio, Alavanca, vazio. Linha 2 da esquerda para a direita, Redstone, Comparador de redstone, Redstone. Linha 3 da esquerda para a direita, vazio, Bloco de comando, vazio." /></a></td>
    <td align="center" width="50%"><a href="./docs/receitas/html-e-css.png"><img src="./docs/receitas/html-e-css.png" width="448" alt="HTML e CSS. Linha 1 da esquerda para a direita, vazio, Livro, vazio. Linha 2 da esquerda para a direita, Bloco de tijolos, Corante azul, Vidro. Linha 3 da esquerda para a direita, Bloco de tijolos, Bloco de tijolos, Bloco de tijolos." /></a></td>
  </tr>
  <tr>
    <td align="center" width="50%"><a href="./docs/receitas/gmanzattodev.png"><img src="./docs/receitas/gmanzattodev.png" width="448" alt="GmanzattoDev. Linha 1 da esquerda para a direita, vazio, Estandarte, vazio. Linha 2 da esquerda para a direita, Bússola, Livro e pena, Estrela do Nether. Linha 3 da esquerda para a direita, vazio, Livro, vazio." /></a></td>
    <td align="center" width="50%"><a href="./docs/receitas/contato.png"><img src="./docs/receitas/contato.png" width="448" alt="Contato. Linha 1 da esquerda para a direita, vazio, vazio, vazio. Linha 2 da esquerda para a direita, Cana-de-açúcar, Cana-de-açúcar, Cana-de-açúcar. Linha 3 da esquerda para a direita, vazio, vazio, vazio." /></a></td>
  </tr>
</table>

> **Livro de contato.** Coloque três canas-de-açúcar na linha do meio. Clique no livro que aparece no resultado para equipá-lo e use o botão direito na tela para abrir suas páginas.

<details>
<summary>Consultar ingredientes e posições em texto</summary>

Cada coluna mostra uma linha da bancada, da esquerda para a direita. O símbolo `—` representa um espaço vazio.

| Resultado | Linha de cima | Linha do meio | Linha de baixo |
| --- | --- | --- | --- |
| [EsportCars](https://gmanzattodev.github.io/EsportCars/) | — · Vidro · — | Alavanca · Carrinho-de-mina · Redstone | Trilho elétrico · Trilho elétrico · Trilho elétrico |
| [Agro](https://gmanzattodev.github.io/agro/) | — · Muda de pinheiro · — | Trigo · Trigo · Trigo | — · Funil · Baú |
| [GM OS](https://github.com/gmanzattodev/GMOS) | Vidro · Vidro · Vidro | — · Alavanca · — | — · Redstone · — |
| [GM OS 2.0](https://gmanzattodev.github.io/GMOS-2.0/) | Vidro · Vidro · Vidro | Comparador de redstone · Bloco de comando · Baú | — · Redstone · — |
| [Minetec](https://gmanzattodev.github.io/MINETEC/) | — · Picareta de diamante · — | Bloco de tijolos · Bancada de trabalho · Bloco de tijolos | — · Redstone · — |
| Portfólio | — · Estandarte · — | Livro e pena · Moldura · Pintura | — · Bússola · — |
| [Marilia](https://gmanzattodev.github.io/Marilia/) | — · Vidro · — | — · Pintura · — | — · Moldura · — |
| [Marilia Manzatto Furlan Fotografia](https://gmanzattodev.github.io/Mariliamanzattofurlan/) | Pintura · Estandarte · Pintura | Vidro · Moldura · Vidro | — · Livro e pena · — |
| [Natal](https://gmanzattodev.github.io/Natal/) | — · Estrela do Nether · — | — · Muda de pinheiro · — | Muda de pinheiro · Baú · Muda de pinheiro |
| [Bio](https://gmanzattodev.github.io/bio/) | — · Moldura · — | Livro · Bússola · Pintura | — · Livro e pena · — |
| [Projeto Linux](https://github.com/gmanzattodev/projetoLinux) | — · Alavanca · — | Livro · Funil · Baú | — · Bloco de comando · — |
| [Linux](https://github.com/gmanzattodev/Linux) | — · Livro · — | Alavanca · Bloco de comando · Redstone | — · Livro e pena · — |
| [JavaScript](https://github.com/gmanzattodev/javascript) | — · Alavanca · — | Redstone · Comparador de redstone · Redstone | — · Bloco de comando · — |
| [HTML e CSS](https://github.com/gmanzattodev/html-e-css) | — · Livro · — | Bloco de tijolos · Corante azul · Vidro | Bloco de tijolos · Bloco de tijolos · Bloco de tijolos |
| [GmanzattoDev](https://github.com/gmanzattodev/GmanzattoDev) | — · Estandarte · — | Bússola · Livro e pena · Estrela do Nether | — · Livro · — |
| Contato | — · — · — | Cana-de-açúcar · Cana-de-açúcar · Cana-de-açúcar | — · — · — |

</details>

---

## Rodar localmente

Com uma versão LTS do Node.js e o npm instalados, execute os comandos abaixo e abra o endereço exibido no terminal.

```bash
git clone https://github.com/gmanzattodev/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

| Comando | Função |
| --- | --- |
| `npm run build` | Gera o build de produção em `dist/`. |
| `npm run preview` | Abre uma prévia local do build. |
| `npm run lint` | Executa o ESLint. |

A publicação no GitHub Pages é feita pelo [workflow do repositório](./.github/workflows/deploy.yml).

## Código

| Caminho | Responsabilidade |
| --- | --- |
| [`src/App.jsx`](./src/App.jsx) | Exibe a entrada ou a experiência escolhida pelo visitante. |
| [`src/React-components/EntradaPortfólio/`](./src/React-components/EntradaPortf%C3%B3lio/) | Tela inicial e seleção da experiência. |
| [`src/page/Profissional/`](./src/page/Profissional/) | Seções e navegação da versão profissional. |
| [`src/React-components/CraftTable/`](./src/React-components/CraftTable/) | Catálogo, interação com os espaços e exibição do resultado. |
| [`src/data/combinacoes.js`](./src/data/combinacoes.js) e [`src/data/receitas.js`](./src/data/receitas.js) | Padrões da bancada, ingredientes e ícones. |

Desenvolvido por **[Giovani Manzatto](https://github.com/gmanzattodev)** · [Licença MIT](./LICENSE)
