document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('calcular').addEventListener('click', calcularMaisVelho);
});

function calcularMaisVelho() {
  const m = Number(document.getElementById('m').value);
  const a = Number(document.getElementById('a').value);
  const b = Number(document.getElementById('b').value);
  const resultado = document.getElementById('resultado');


  if (Number.isNaN(m) || Number.isNaN(a) || Number.isNaN(b)) {
    resultado.className = "resultado err";
    resultado.textContent = "Por favor, preencha todos os campos com números válidos.";
    return;
  }
  if (m < 0 || a < 0 || b < 0) {
    resultado.className = "resultado err";
    resultado.textContent = "Idades não podem ser negativas.";
    return;
  }

  const c = m - (a + b);
  if (c < 0) {
    resultado.className = "resultado err";
    resultado.textContent = "Os valores informados são inconsistentes (soma dos filhos maior que M).";
    return;
  }

  
  const maisVelho = Math.max(a, b, c);

  
  resultado.className = "resultado";
  resultado.innerHTML = `
    <div class="${classePorValor(maisVelho, a, b, c)}">
    </div>
    <small style="color:#bfcfc1; margin-top:6px;">(Idades: A=${a}, B=${b}, C=${c})</small>
  `;
}


function classePorValor(mais, a, b, c) {
  
  if (mais === Math.max(a, b, c)) {
    
    if (mais === a) return "ouro";
    if (mais === b) return "prata";
    return "bronze";
  }
  return "";
}