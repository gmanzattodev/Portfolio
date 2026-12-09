# Manzatto · Portfólio interativo

Transformei meus projetos em mundos de Minecraft. No menu **Manzatto · Portfolio Edition**, clique em **Entrar no mundo** para abrir o catálogo. Para experimentar a bancada de criação, selecione **Manzatto | Portfólio** e clique em **Explorar projetos**.

[**Abrir o portfólio**](https://gmanzattodev.github.io/Portfolio/)

## O que desenvolvi

- **Menu e seleção de mundos.** Criei um menu com vídeo de fundo em loop e uma lista de projetos com capa e descrição. A busca filtra os títulos enquanto você digita. O botão **Tecnologias** mostra as ferramentas usadas em cada mundo.
- **Demonstrações dos projetos.** Selecione um mundo e clique em **Ver demonstração** para abrir sua ficha com imagem, descrição e link. O botão **Código** leva ao repositório. Entre os mundos estão o site do nosso estúdio de fotografia, o desktop GM OS 2.0 e o EsportCars.
- **Transição de carregamento.** Usei React Router para navegar entre o menu, a seleção e a tela de carregamento. A barra de progresso e as mensagens simulam a preparação do mundo.
- **Estante interativa.** Na seção **Sobre**, o visitante pode escrever o título e a descrição de uma história. Ela aparece como um livro colorido na estante durante a visita.
- **Bancada de criação.** Implementei uma grade de nove espaços que reconhece receitas pela posição dos ingredientes. Os resultados revelam meus projetos e até um livro de contato que o visitante pode equipar.

<p align="center"><a href="https://gmanzattodev.github.io/Portfolio/"><img src="./docs/capturas/bancada-esportcars.jpg" width="960" alt="Captura do portfólio interativo com o catálogo de aplicações, a receita de EsportCars preenchida na bancada 3 × 3 e o ícone do carro no espaço de resultado." /></a><br /><sub>A receita de EsportCars preenchida na bancada, com o projeto revelado à direita.</sub></p>


## Dentro do mundo do portfólio

Clique nos ícones da hotbar ou use as teclas `1` para **Início**, `2` para **Sobre** e `3` para **Projetos**. Procure os três blocos de grama na abertura, adicione uma história à estante e combine itens para revelar projetos.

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

## Onde encontrar o código

| Arquivo ou pasta | O que implementei |
| --- | --- |
| [Telas do menu](./src/page/Minecraft/page/) | Menu com vídeo, seleção de mundos e carregamento. |
| [Catálogo](./src/data/projetos.js) e [demonstrações](./src/data/demonstracoes.js) | Conteúdo exibido ao pesquisar ou selecionar um projeto. |
| [App.jsx](./src/App.jsx) | Transição para o portfólio e estado compartilhado dos blocos, do item equipado e do livro. |
| [Bancada](./src/React-components/CraftTable/) | Seleção de ingredientes, montagem das receitas e resultado. |

Desenvolvido por **[Giovani Manzatto](https://github.com/gmanzattodev)** · [Licença MIT](./LICENSE)
