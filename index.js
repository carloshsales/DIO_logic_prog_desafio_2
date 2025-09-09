let saldoDeVitorias = 0
let elo, vidoria, derrota

for(let i = 0; i < 10; i++){
    vidoria = Math.floor(Math.random() * 150) + 1
    derrota = Math.floor(Math.random() * 75) + 1
}

const calcularRanking = (vitorias, derrotas) => {
    return vitorias - derrotas
}

const animacaoLoading = (saldo, nivel) => {
    let i = 0;
    const quadros = ["", ".", "..", "..."];

    const intervalo = setInterval(() => {
    console.clear();
    console.log("Calculando ranking" + quadros[i % quadros.length]);
    i++;

    if (i >= quadros.length) { // terminou 1 ciclo
        clearInterval(intervalo);
        console.log("✅ Ranking calculado!");
        console.log(`O Herói tem saldo de ${saldo} e está no nível ${nivel}`)
    }
    }, 500);
}

saldoDeVitorias = calcularRanking(vidoria, derrota)

if(saldoDeVitorias <= 10){
    elo = "Ferro"
}else if(saldoDeVitorias > 10 && saldoDeVitorias <= 20){
    elo = "Bronze"
}else if(saldoDeVitorias > 20 && saldoDeVitorias <= 50){
    elo = "Prata"
}else if(saldoDeVitorias > 50 && saldoDeVitorias <= 80){
    elo = "Ouro"
}else if(saldoDeVitorias > 80 && saldoDeVitorias <= 90){
    elo = "Diamante"
}else if(saldoDeVitorias > 90 && saldoDeVitorias <= 100){
    elo = "Lendário"
}else{
    elo = "Imortal"
}


animacaoLoading(saldoDeVitorias, elo)





