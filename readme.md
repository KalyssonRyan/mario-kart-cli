<h1>🏁 Mario Kart Race — CLI Edition</h1>

<table>
  <tr>
    <td>
      <img src="./docs/header.gif" alt="Mario Kart" width="200">
    </td>
    <td>
      <b>Sobre o projeto:</b>
      <p>
        Projeto desenvolvido como Desafio de projeto do Felipão: <b>Mario Kart.JS</b>. O objetivo foi recriar a lógica de um jogo de corrida estilo Mario Kart no terminal usando Javascript para relembrar lógica fundamental. O projeto foi construido tentando buscar da memória o que aprendi nas aulas.
      </p>
    </td>
  </tr>
</table>

---

<h2>🧑‍🤝‍🧑 Players</h2>

<table style="border-collapse: collapse; width: 800px; margin: 0 auto;">
  <tr>
    <td style="border: 1px solid black; text-align: center;">
      <p>Mario</p>
      <img src="./docs/mario.gif" alt="Mario" width="60" height="60">
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Velocidade: 4</p>
      <p>Manobrabilidade: 3</p>
      <p>Poder: 3</p>
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Peach</p>
      <img src="./docs/peach.gif" alt="Peach" width="60" height="60">
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Velocidade: 3</p>
      <p>Manobrabilidade: 4</p>
      <p>Poder: 2</p>
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Yoshi</p>
      <img src="./docs/yoshi.gif" alt="Yoshi" width="60" height="60">
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Velocidade: 2</p>
      <p>Manobrabilidade: 4</p>
      <p>Poder: 3</p>
    </td>
  </tr>
  <tr>
    <td style="border: 1px solid black; text-align: center;">
      <p>Bowser</p>
      <img src="./docs/bowser.gif" alt="Bowser" width="60" height="60">
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Velocidade: 5</p>
      <p>Manobrabilidade: 2</p>
      <p>Poder: 5</p>
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Luigi</p>
      <img src="./docs/luigi.gif" alt="Luigi" width="60" height="60">
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Velocidade: 3</p>
      <p>Manobrabilidade: 4</p>
      <p>Poder: 4</p>
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Donkey Kong</p>
      <img src="./docs/dk.gif" alt="Donkey Kong" width="60" height="60">
    </td>
    <td style="border: 1px solid black; text-align: center;">
      <p>Velocidade: 2</p>
      <p>Manobrabilidade: 2</p>
      <p>Poder: 5</p>
    </td>
  </tr>
</table>

---

<h2>🕹️ Regras & Mecânicas</h2>

<b>Jogadores:</b>

<ul>
  <li>Dois personagens disputam a corrida, cada um com seus próprios atributos</li>
</ul>

<b>Pistas:</b>

<ul>
  <li>Os personagens correm em uma pista aleatória de <b>5 rodadas</b></li>
  <li>A cada rodada, é sorteado um bloco que pode ser <b>Reta</b>, <b>Curva</b> ou <b>Confronto</b>
    <ul>
      <li>🏁 <b>RETA</b> — joga um dado de 6 lados e soma o atributo <b>Velocidade</b>. Quem vencer ganha 1 ponto</li>
      <li>🔄 <b>CURVA</b> — joga um dado de 6 lados e soma o atributo <b>Manobrabilidade</b>. Quem vencer ganha 1 ponto</li>
      <li>⚔️ <b>CONFRONTO</b> — joga um dado de 6 lados e soma o atributo <b>Poder</b>. Quem perder, perde 1 ponto</li>
      <li>Nenhum jogador pode ter pontuação negativa</li>
    </ul>
  </li>
</ul>

<b>Condição de vitória:</b>

<ul>
  <li>Ao final das 5 rodadas, vence quem acumulou mais pontos</li>
</ul>

---

<h2>⭐ Minha implementação extra</h2>

<p>
  No projeto original, os dois personagens são definidos diretamente no código. Na minha versão, adicionei uma <b>seleção interativa via terminal</b> — o jogador escolhe quem vai competir antes da corrida começar, tornando a experiência muito mais dinâmica.
</p>

```bash
Qual 1° Personagem você deseja escolher?
1-Mario
2-Bowser
3-Peach
4-Luigi
5-Donkey Kong
Digite sua opção:
```

---

<h2>🚀 Como executar</h2>

<b>Pré-requisito:</b> <a href="https://nodejs.org/">Node.js</a> v14 ou superior

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/mario-kart-cli.git

# Acesse a pasta do projeto
cd mario-kart-cli

# Execute o jogo
node index.js
```

---

> 🎓 Projeto desenvolvido como parte de um desafio de curso. Inspirado no universo Nintendo — apenas para fins educacionais, sem vínculo com a Nintendo.
