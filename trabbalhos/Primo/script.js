function verificarPrimo() {
  const n = parseInt(document.getElementById('numero').value);
  const resultado = document.getElementById('resultado');

  if (isNaN(n) || n < 1) {
    resultado.textContent = "Digite um número válido!";
    return;
  }

  let ehPrimo = true;

  if (n === 1) {
    ehPrimo = false;
  } else {
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) {
        ehPrimo = false;
        break;
      }
    }
  }

  if (ehPrimo) {
    resultado.textContent = "Sim, É primo!";
  } else {
    resultado.textContent = "Não, Não é primo!";
  }
}