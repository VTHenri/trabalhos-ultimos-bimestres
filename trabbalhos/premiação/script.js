function verificarMedalhas() {
  const t1 = Number(document.getElementById('t1').value);
  const t2 = Number(document.getElementById('t2').value);
  const t3 = Number(document.getElementById('t3').value);

  const ouro = document.getElementById('ouro');
  const prata = document.getElementById('prata');
  const bronze = document.getElementById('bronze');

  if (isNaN(t1) || isNaN(t2) || isNaN(t3)) {
    ouro.textContent = "Por favor, preencha todos os tempos com números válidos!";
    prata.textContent = "";
    bronze.textContent = "";
    return;
  }

  
  const nadadores = [
    { numero: 1, tempo: t1 },
    { numero: 2, tempo: t2 },
    { numero: 3, tempo: t3 }
  ];

 
  nadadores.sort((a, b) => a.tempo - b.tempo);

  ouro.textContent = "🥇 Medalha de Ouro: Nadador " + nadadores[0].numero;
  prata.textContent = "🥈 Medalha de Prata: Nadador " + nadadores[1].numero;
  bronze.textContent = "🥉 Medalha de Bronze: Nadador " + nadadores[2].numero;
}