// letra B) Arquivo script.js
// 1. Dados iniciais
// 2. Validação com while
const nome = prompt("Qual o seu nome? ");

let rendaMensal = Number.parseFloat(prompt("Qual a sua renda?"));
while(isNaN(rendaMensal))
    rendaMensal = Number.parseFloat(prompt("Qual a sua renda?"));

let quantidadeDespesas = Number.parseInt(prompt("Quantas despesas serão informadas?"));
while(isNaN(quantidadeDespesas))
    quantidadeDespesas = Number.parseInt(prompt("Quantas despesas serão informadas?"));

if(quantidadeDespesas < 1)
    quantidadeDespesas = 1;
else if(quantidadeDespesas > 5)
    quantidadeDespesas = 5;

// 3. Lançamento de despesas com for
let totalDespesas = 0;
for(let i = 0; i < quantidadeDespesas; i++) {
    let valorDespesa = Number.parseFloat(prompt("Despesa " + (i+1)))

    while(isNaN(valorDespesa)) 
        valorDespesa = Number.parseFloat(prompt("Despesa " + (i+1)));

    totalDespesas += valorDespesa;
}

// 4. Análise com if-else
let classificacao = "";
const sobra = rendaMensal - totalDespesas;

if(totalDespesas > rendaMensal) {
    classificacao = "⚠️ Atenção: você gastou mais do que ganhou.";
}       
else {
    if(sobra >= 0.3 * rendaMensal) {
        classificacao = "✅ Ótimo: boa margem de sobra.";
    }
    else {
        classificacao = "🙂 Ok: dá para melhorar a sobra.";
    }
}

// 5. Saída final
const resultado = "Nome do usuário: " + nome + "\n" +
    "Renda (com duas casas decimais): " + rendaMensal.toFixed(2) + "\n" +
    "Total de despesas (com duas casas decimais): " + totalDespesas.toFixed(2) + "\n" +
    "Sobra (com duas casas decimais): " + sobra.toFixed(2) + "\n" +
    "Mensagem de classificação: " + classificacao + "\n"

alert(resultado);
console.log(resultado);