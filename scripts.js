// Definição da Classe Parquímetro (POO)
class Parquimetro {
    constructor() {
        // Regras: 1.00 = 30min, 1.75 = 60min, 3.00 = 120min
        this.tarifas = [
            { valor: 3.00, tempo: 120 },
            { valor: 1.75, tempo: 60 },
            { valor: 1.00, tempo: 30 }
        ];
    }

    calcular(valorInserido) {
        if (valorInserido < 1.00) {
            return { erro: "Valor insuficiente! Mínimo R$1,00." };
        }

        // Encontrar a maior tarifa possível
        let tarifaEscolhida = this.tarifas.find(t => valorInserido >= t.valor);
        
        // Se maior que a tarifa de 120min, assume a de 120min e calcula troco
        if (!tarifaEscolhida) tarifaEscolhida = this.tarifas[0];

        const tempo = tarifaEscolhida.tempo;
        const troco = valorInserido - tarifaEscolhida.valor;

        return {
            tempo: tempo,
            troco: troco.toFixed(2)
        };
    }
}

// Manipulação da Interface (UI)
const btnCalcular = document.getElementById('btnCalcular');
const inputValor = document.getElementById('valor');
const resultadoArea = document.getElementById('resultado');
const tempoRes = document.getElementById('tempoRes');
const trocoRes = document.getElementById('trocoRes');
const mensagem = document.getElementById('mensagem');

const meuParquimetro = new Parquimetro();

btnCalcular.addEventListener('click', () => {
    const valor = parseFloat(inputValor.value);
    const resposta = meuParquimetro.calcular(valor);

    // Limpa mensagens anteriores
    mensagem.innerText = "";
    resultadoArea.classList.add('hidden');

    if (resposta.erro) {
        mensagem.innerText = resposta.erro;
    } else {
        tempoRes.innerText = resposta.tempo;
        trocoRes.innerText = `R$ ${resposta.troco}`;
        resultadoArea.classList.remove('hidden');
    }
});



