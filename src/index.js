// Para receber Input
const { resolve } = require('dns');
var readline = require('readline');
var resp = "";

var leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const players = {
    mario : {nome: "Mario", velocidade: 4, manobrabilidade:3,poder:3, pontos:0},
    bowser: {nome: "Bowser", velocidade: 5, manobrabilidade:2,poder:5,pontos:0},
    peach: {nome: "Peach", velocidade: 3, manobrabilidade:4,poder:2,pontos:0},
    luigi: {nome: "Luigi", velocidade: 3, manobrabilidade:4,poder:4,pontos:0},
    donkey: {nome: "Donkey Kong", velocidade: 2, manobrabilidade:2,poder:5,pontos:0},
};

const player1= players.mario;
const player2= players.donkey;

function rollDice(){
    var random = Math.floor(Math.random()*6)+1;
    return random;
}
function gerarPista(){
    var random =Math.floor(Math.random()*6)+1;
    let result;
    if(random>0 && random<=2){
        return result="RETA";
    }
    if(random>2 && random<=4){
        return result="CURVA"
    }
    if(random>4 && random <=6){
        return result="CONFRONTO"
    }
    return result
}

function printResult(dado,nome,atributo){
    return console.log(`o jogador ${nome} rolou: ${dado} 🎲 somado ao atributo velocidade: ${atributo}`);
}

function playRaceEngine(player1,player2){
    console.log("🏁🏁 E A CORRIDA COMEÇOU!🏁🏁")
    for(var i=0; i<5;i++){

        var pista = gerarPista();
    
        if(pista == "RETA"){
            console.log(`${player1.nome} e ${player2.nome} chegaram em uma reta 🏁`)
            var dado1 = rollDice();
            var dado2 = rollDice();
            var totalTestSkill1 = player1.velocidade+dado1;
            var totalTestSkill2= player2.velocidade+dado2;
            printResult(dado1,player1.nome,player1.velocidade);
            printResult(dado2,player2.nome,player2.velocidade);
            if(totalTestSkill1 > totalTestSkill2){
                console.log(`O Player ${player1.nome} Ultrapassa! E GANHA 1 PONTO`)
                player1.pontos++
            }else{
                console.log(`O Player ${player2.nome} Ultrapassa o ${player1.nome}! E GANHA 1 PONTO`)
                player2.pontos++
            }
             
        }
        if(pista == "CURVA"){
            console.log(`${player1.nome} e ${player2.nome} chegaram em uma curva 🏁`)
            var dado1 = rollDice();
            var dado2 = rollDice();
            var testSkill1 = player1.manobrabilidade+dado1;
            var testSkill2= player2.manobrabilidade+dado2;
            printResult(dado1,player1.nome,player1.manobrabilidade);
            printResult(dado2,player2.nome,player2.manobrabilidade);
            if(testSkill1 > testSkill2){
                console.log(`O Player ${player1.nome} Rodopia mas Passa! E GANHA 1 PONTO`)
                player1.pontos++
            }
            else{
                console.log(` ${player2.nome} Rodopia mas Passa o ${player1.nome}! E GANHA 1 PONTO`)
                player2.pontos++
            }
            
        }
        if(pista == "CONFRONTO"){
            console.log(`${player1.nome} e ${player2.nome} estão lado a lado, parece que haverá um confronto 🏁`)
            var dado1 = rollDice();
            var dado2 = rollDice();
            var testSkill1 = player1.poder+dado1;
            var testSkill2= player2.poder+dado2;
            printResult(dado1,player1.nome,player1.poder);
            printResult(dado2,player2.nome,player2.poder);
            if(testSkill1 > testSkill2){
                console.log(`O Player ${player1.nome} foi mais forte! E GANHA 1 PONTO`)
                player1.pontos++
                console.log(`${player2.nome} perde 1 ponto`)
                if(player2.pontos>=0){player2.pontos--}
            }
            else{
                console.log(` ${player2.nome} conseguiu ser mais forte, atrasando o player ${player1.nome}! E GANHA 1 PONTO`)
                player2.pontos++
                console.log(`${player1.nome} perde 1 ponto`)
                if(player1.pontos>=0){player1.pontos--}
            }
        }
        if(i!=4){
            console.log("-----PROXIMA RODADA-----");
        }else{
            console.log("------------------------");
        }
    }
}
function declareWinner(player1,player2){
    console.log(`${player1.nome} obteve :${player1.pontos}🤔`)
    console.log(`Enquanto ${player2.nome} obteve :${player2.pontos}🤔`)
    if(player1.pontos>player2.pontos){
        console.log(`Portanto! O Vencedor é ${player1.nome}`)
    }else{
        console.log(`Portanto! O Vencedor é ${player2.nome}`)
    }
}

function perguntarResultado(pergunta){
    return new Promise((resolve)=>{

        leitor.question(pergunta, function(resposta){
            resolve(resposta);
        });
    });
}
(async function main(){
    const opcoes = ["mario","bowser","peach","luigi","donkey"];
    const question1 = await perguntarResultado("Qual 1° Personagem você deseja escolher?\n1-Mario\n2-Bowser\n3-Peach\n4-Luigi\n5-Donkey Kong\nDigite sua opção:");
    const player1 = players[opcoes[question1 - 1]];
    const question2 = await perguntarResultado("Qual 2° Personagem você deseja escolher?\n1-Mario\n2-Bowser\n3-Peach\n4-Luigi\n5-Donkey Kong\nDigite sua opção:")
    const player2 = players [opcoes[question2 -1]];
     console.log(
    `🏁🚨 Corrida entre ${player1.nome} e ${player2.nome} começando...\n`
  );
    playRaceEngine(player1,player2);
    declareWinner(player1,player2);
})();
