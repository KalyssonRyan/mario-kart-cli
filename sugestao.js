// sugestao.js – ideias de gamificação para o projeto Mario Kart

/**
 * Sistema de experiência e nível dos jogadores
 */
function addExperience(player, amount) {
  player.experiencia = (player.experiencia || 0) + amount;
  const needed = player.nivel * 100;
  if (player.experiencia >= needed) {
    player.nivel++;
    player.experiencia -= needed;
    // aumento simples de atributos a cada nível
    player.velocidade++;
    player.manobrabilidade++;
    player.poder++;
    console.log(`🎉 ${player.nome} subiu para o nível ${player.nivel}!`);
  }
}

/**
 * Itens e power‑ups (baseado no extras.md)
 */
const itens = [
  { nome: "CASCO", efeito: -1, chance: 30 },
  { nome: "BOMBA", efeito: -2, chance: 15 },
  { nome: "TURBO", efeito: +2, chance: 20 },
  { nome: "MUSHROOM", efeito: +1, chance: 35 },
];

function usarItem(player) {
  const roll = Math.random() * 100;
  let acumulado = 0;
  for (const i of itens) {
    acumulado += i.chance;
    if (roll < acumulado) {
      player.pontos = Math.max(0, player.pontos + i.efeito);
      console.log(`💥 ${player.nome} recebeu o item ${i.nome} (${i.efeito >= 0 ? '+' : ''}${i.efeito} ponto${i.efeito !== 1 ? 's' : ''})`);
      break;
    }
  }
}

/**
 * Modos de jogo – número de rodadas e bônus opcional
 */
const modos = {
  RAPIDO: { rodadas: 3, bonus: 0 },
  NORMAL: { rodadas: 5, bonus: 0 },
  MARATONA: { rodadas: 10, bonus: 2 },
};

function escolherModo() {
  console.log("🎮 Escolha o modo de jogo:");
  console.log("1 – RÁPIDO (3 rodadas)");
  console.log("2 – NORMAL (5 rodadas)");
  console.log("3 – MARATONA (10 rodadas + bônus)");
  // aqui poderia usar prompt-sync ou similar para ler a escolha
}

/**
 * Hall of Fame – persiste estatísticas em JSON
 */
const fs = require("fs");
const hallFile = "hallOfFame.json";
let hall = {};
if (fs.existsSync(hallFile)) {
  hall = JSON.parse(fs.readFileSync(hallFile, "utf-8"));
}
function registrarVitoria(vencedor) {
  hall[vencedor.nome] = (hall[vencedor.nome] || 0) + 1;
  fs.writeFileSync(hallFile, JSON.stringify(hall, null, 2));
  console.log(`🏆 ${vencedor.nome} agora tem ${hall[vencedor.nome]} vitórias!`);
}

/**
 * Exemplo de uso (integrar ao seu index.js)
 */
/*
const player1 = { nome: "Mario", velocidade: 4, manobrabilidade: 3, poder: 3, pontos: 0, nivel: 1, experiencia: 0 };
const player2 = { nome: "Donkey Kong", velocidade: 2, manobrabilidade: 2, poder: 5, pontos: 0, nivel: 1, experiencia: 0 };

escolherModo(); // escolher o modo antes da corrida
playRaceEngine(player1, player2); // sua função original
declareWinner(player1, player2);
if (player1.pontos > player2.pontos) registrarVitoria(player1); else registrarVitoria(player2);
*/

/**
 * Dicas de refactor:
 * - Transformar os jogadores em instâncias da classe Player para organizar melhor.
 * - Substituir os if/else de gerarPista por um switch ou por um array aleatório.
 */
