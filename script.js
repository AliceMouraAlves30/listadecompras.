const listaItens = [
  "Arroz", "Feijão", "Macarrão", "Farinha de Mandioca", "Farinha de Trigo",
  "Fubá", "Café", "Óleo de Soja", "Leite", "Açúcar", "Sal",
  "Ovos", "Biscoito", "Detergente Líquido", "Sabão em Barra", "Desinfetante",
  "Água Sanitária", "Esponja", "Sabão em Pó", "Papel Higiênico", "Papel Toalha",
  "Saco de Lixo", "Carne Moída", "Coxão Mole", "Bisteca Suína", "Lombo Suíno",
  "Peito de Frango", "Coxa e Sobrecoxa", "Queijo", "Presunto", "Iogurte", "Nata"
];

const tabela = document.getElementById("corpo-tabela");

function adicionarItem(nome = "") {
  const linha = document.createElement("tr");

  linha.innerHTML = `
    <td data-label="Qtd"><input type="number" class="qtd" min="0" value="" oninput="calcularTotal()" /></td>
<td data-label="Produto"><input type="text" value="${nome}" /></td>
<td data-label="Valor"><input type="number" class="valor" min="0" step="0.01" value="" oninput="calcularTotal()" /></td>
<td data-label="Total" class="soma">R$ 0,00</td>
<td data-label="Ação"><button onclick="removerItem(this)">❌</button></td>


  tabela.appendChild(linha);
}

function removerItem(botao) {
  botao.closest("tr").remove();
  calcularTotal();
}

function calcularTotal() {
  let total = 0;
  const linhas = tabela.querySelectorAll("tr");
  linhas.forEach(linha => {
    const qtd = parseFloat(linha.children[0].children[0].value) || 0;
    const val = parseFloat(linha.children[2].children[0].value) || 0;
    const soma = qtd * val;
    linha.children[3].textContent = `R$ ${soma.toFixed(2)}`;
    total += soma;
  });
  document.getElementById("total-geral").textContent = `Total Geral: R$ ${total.toFixed(2)}`;
}

// Função para remover o primeiro item em branco
function removerPrimeiroItem() {
  const primeiroItem = tabela.querySelector("tr");
  if (primeiroItem) {
    primeiroItem.remove();
  }
}

window.onload = () => {
  listaItens.forEach(nome => adicionarItem(nome)); // Adiciona os itens da lista de compras
  removerPrimeiroItem(); // Remove o primeiro item que está em branco
  calcularTotal(); // Atualiza o total
};

// Função para reiniciar a lista (limpar os campos de quantidade e valor)
function reiniciarLista() {
  const linhas = tabela.querySelectorAll("tr");
  linhas.forEach(linha => {
    linha.children[0].children[0].value = ""; // qtd
    linha.children[2].children[0].value = ""; // valor
    linha.children[3].textContent = "R$ 0.00"; // soma
  });
  document.getElementById("total-geral").textContent = "Total Geral: R$ 0.00"; // Total
  salvarDados();
}

// Função para salvar os dados no localStorage (opcional)
function salvarDados() {
  const itens = [];
  const linhas = tabela.querySelectorAll("tr");
  linhas.forEach(linha => {
    const nome = linha.children[1].children[0].value;
    const qtd = linha.children[0].children[0].value;
    const valor = linha.children[2].children[0].value;
    itens.push({ nome, qtd, valor });
  });
  localStorage.setItem("listaDeCompras", JSON.stringify(itens));
}

