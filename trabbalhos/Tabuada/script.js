function criartabuada() {
   let número = parseInt(document.getElementById("número").value);
   let Tabuada = document.getElementById("Tabuada");
   let error = document.getElementById("error");

   if(número >= 1 && número <= 10) {
    Tabuada.innerHTML = "";
    for(let i =1; i <= 10; i++) {
        let resultado = número * i;
        let linha = document.createElement("tr")
        let coluna1 = document.createElement("td")
        let coluna2 = document.createElement("td")
        coluna1.textContent = número + " x " + i;
        coluna2.textContent = resultado;

        linha.appendChild(coluna1);
        linha.appendChild(coluna2);
        Tabuada.appendChild(linha)
    
    
    }
     error.textContent = "";
     document.getElementById("clear").style.display = "block";

   } else {
    error.textContent = "número invalido. Apenas entre 1 e 10!";
    error.className ="error";
   }
}
function limparinput() {
    document.getElementById("número").value = "";
    document.getElementById("Tabuada").innerHTML = "";
    document.getElementById("error").textContent = "";
    document.getElementById("error").className = "";
    document.getElementById("clear").style.display = "none";
}