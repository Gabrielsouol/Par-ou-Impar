// Quando o formulario for enviado
document.getElementById("formParImpar").onsubmit = function (e) {
    e.preventDefault(); // Impede o recarregamento da pagina padrão do fprm

    // Pega o valor digitado no campo e converte para número inteiro
    let numero = parseInt(document.getElementById("numero").value);

    // Mostra o resultado no <p id="resultado">
    // Se não for número válido -> mostra aviso
    // Se for número válido -> usa operador ternário para decidir entre PAR ou ÍMPAR
    document.getElementById("resultado").textContent =
        isNaN(numero) ? "Por favor, digite um número válido." :
        (numero % 2 === 0 ? "O NÚMERO É PAR" : "O NÚMERO É ÍMPAR");
};
