
// Adiciona listener ao formulário para classificar o tipo de sistema eletroquímico
document.getElementById("formTipo").addEventListener("submit", function(e){
  e.preventDefault(); // Previne recarregamento da página
  
  // Captura e converte o potencial de célula do input
  const E = parseFloat(document.getElementById("E").value);
  
  // Valida se o valor é um número válido
  if (isNaN(E)) { alert("Digite um valor válido!"); return; }
  
  // Alterna a visibilidade dos elementos: oculta mensagem inicial e exibe resultados
  document.getElementById("mensagemInicial").style.display = "none";
  document.getElementById("dadosResultado").style.display = "block";
  
  // Classifica o sistema usando operador ternário:
  // Se E > 0: sistema é Pilha (reação espontânea)
  // Se E ≤ 0: sistema é Eletrólise (reação não espontânea, requer energia)
  document.getElementById("sistema").textContent = E > 0 ? "Pilha (espontânea)" : "Eletrólise (não espontânea)";
});
