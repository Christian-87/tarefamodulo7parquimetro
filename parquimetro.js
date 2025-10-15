// Classe Parquimetro (POO)
    class Parquimetro {
      constructor(valorInserido) {
        this.valor = parseFloat(valorInserido);
        this.tabela = [
          { valor: 1.00, tempo: 30 },
          { valor: 1.75, tempo: 60 },
          { valor: 3.00, tempo: 120 }
        ];
      }

      calcularTempo() {
        if (this.valor < 1) {
          return { mensagem: "Valor insuficiente! Mínimo R$1,00." };
        }

        let tempo = 0;
        let custo = 0;

        // Acha o maior valor possível dentro da tabela
        for (let i = this.tabela.length - 1; i >= 0; i--) {
          if (this.valor >= this.tabela[i].valor) {
            tempo = this.tabela[i].tempo;
            custo = this.tabela[i].valor;
            break;
          }
        }

        const troco = (this.valor - custo).toFixed(2);
        return {
          tempo,
          troco,
          mensagem: `Tempo: ${tempo} min<br>Troco: R$ ${troco}`
        };
      }
    }

    // Função para interação com o usuário
    function calcular() {
      const valor = document.getElementById("valor").value;
      const resultadoDiv = document.getElementById("resultado");

      const parquimetro = new Parquimetro(valor);
      const resultado = parquimetro.calcularTempo();

      resultadoDiv.innerHTML = resultado.mensagem;
      resultadoDiv.style.color = resultado.tempo ? "green" : "red";
    }