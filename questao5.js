
// Adiciona listener ao formulário para identificar agentes redox
document.getElementById("formRedox").addEventListener("submit", function(e){
  e.preventDefault(); // Previne recarregamento da página
  
  // Captura as espécies com remoção de espaços em branco
  const perde = document.getElementById("perde").value.trim(); // Espécie que perde elétrons (redutor)
  const ganha = document.getElementById("ganha").value.trim(); // Espécie que ganha elétrons (oxidante)
  
  // Valida se ambos os campos foram preenchidos
  if (!perde || !ganha) { alert("Preencha todos os campos!"); return; }
  
  // Alterna a visibilidade dos elementos: oculta mensagem inicial e exibe resultados
  document.getElementById("mensagemInicial").style.display = "none";
  document.getElementById("dadosResultado").style.display = "block";
  
  // Exibe as espécies classificadas:
  // oxidante: aquela que GANHA elétrons (sofre redução)
  document.getElementById("oxidante").textContent = ganha;
  // redutor: aquela que PERDE elétrons (sofre oxidação)
  document.getElementById("redutor").textContent = perde;
});
