document.addEventListener("DOMContentLoaded", function () {
   
    const inputPeso = document.querySelector("#peso");
    const inputAltura = document.querySelector("#altura");
    const botao = document.querySelector("#calculateBtn");
    
    const resultadoArea = document.querySelector("#resultadoContainer");
    const textoArea = document.querySelector("#textoResultado");

   
    botao.addEventListener("click", function () {
        
        const peso = parseFloat(inputPeso.value);
        const altura = parseFloat(inputAltura.value);
        
        const imc = calculateBMI(peso, altura);
       
        if (imc === "Invalid input") {
            resultadoArea.classList.remove("d-none");
            textoArea.textContent = "Erro: Introduza valores válidos!";
        } else {
            const categoria = getBMICategory(imc);
            resultadoArea.classList.remove("d-none");
            textoArea.innerHTML = `O seu IMC é <b>${imc}</b>: ${categoria}`;
        }
    });
});