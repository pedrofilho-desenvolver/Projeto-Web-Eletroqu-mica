
// Adiciona listener ao formulário para analisar o fluxo de elétrons
document.getElementById("formEletrons").addEventListener("submit", function(e){
  e.preventDefault(); // Previne recarregamento da página
  
  // Captura as espécies que sofrem oxidação e redução com remoção de espaços
  const ox = document.getElementById("ox").value.trim();
  const red = document.getElementById("red").value.trim();
  
  // Valida se ambos os campos foram preenchidos
  if (!ox || !red) { alert("Preencha todos os campos!"); return; }
  
  // Alterna a visibilidade dos elementos: oculta mensagem inicial e exibe resultados
  document.getElementById("mensagemInicial").style.display = "none";
  document.getElementById("dadosResultado").style.display = "block";
  
  // Exibe a espécie que sofre oxidação (perde elétrons)
  document.getElementById("saidaOx").textContent = ox;
  // Exibe a espécie que sofre redução (ganha elétrons)
  document.getElementById("saidaRed").textContent = red;
  // Mostra o fluxo de elétrons com seta indicando direção
  document.getElementById("fluxo").textContent = ox + " → " + red;
});
