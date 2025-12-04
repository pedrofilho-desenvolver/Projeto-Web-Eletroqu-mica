
// Adiciona lista ao formulário para calcular a pilha eletroquímica
document.getElementById("formPilha").addEventListener("submit", function(e){
  e.preventDefault(); // Previne recarregamento da página
  
  // Captura e converte os potenciais de redução dos inputs
  const e1 = parseFloat(document.getElementById("e1").value);
  const e2 = parseFloat(document.getElementById("e2").value);
  
  // Valida se os valores são números válidos
  if (isNaN(e1) || isNaN(e2)) { alert("Digite valores válidos!"); return; }
  
  // Alterna a visibilidade dos elementos: oculta mensagem inicial e exibe resultados
  document.getElementById("mensagemInicial").style.display = "none";
  document.getElementById("dadosResultado").style.display = "block";
  
  // Declara variáveis para armazenar cátodo e ânodo
  let catodo, anodo;
  
  // Compara os potenciais para determinar qual é cátodo (maior) e ânodo (menor)
  if (e1 > e2) { 
    catodo = "Espécie 1 (E1 = " + e1.toFixed(2) + "V)"; 
    anodo = "Espécie 2 (E2 = " + e2.toFixed(2) + "V)"; 
  }
  else if (e2 > e1) { 
    catodo = "Espécie 2 (E2 = " + e2.toFixed(2) + "V)"; 
    anodo = "Espécie 1 (E1 = " + e1.toFixed(2) + "V)"; 
  }
  else { 
    // Se os potenciais são iguais
    catodo = "Ambas iguais"; 
    anodo = "Ambas iguais"; 
  }
  
  // Exibe os resultados no HTML
  document.getElementById("catodo").textContent = catodo;
  document.getElementById("anodo").textContent = anodo;
  // Calcula e exibe o potencial da reação (FEM da pilha) com 2 casas decimais
  document.getElementById("reacao").textContent = Math.abs(e1 - e2).toFixed(2);
});
