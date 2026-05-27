function calculateBMI(peso, altura) {
    if (
        peso === null || altura === null ||
        typeof peso !== 'number' || typeof altura !== 'number' ||
        isNaN(peso) || isNaN(altura) ||
        peso <= 0 || altura <= 0
    ) {
        return "Invalid input";
    }

    const imc = peso / (altura * altura);

    return Math.round(imc * 100) / 100;
}

function getBMICategory(imc) {
    if (imc === null || typeof imc !== 'number' || isNaN(imc) || imc <= 0) {
        return "Invalid input";
    }

    if (imc < 16.0) {
        return "Magreza grave";
    } else if (imc < 17.0) {
        return "Magreza moderada";
    } else if (imc < 18.5) {
        return "Magreza leve";
    } else if (imc < 25.0) {
        return "Peso normal";
    } else if (imc < 30.0) {
        return "Pré-obesidade (Sobrepeso)";
    } else if (imc < 35.0) {
        return "Obesidade grau I";
    } else if (imc < 40.0) {
        return "Obesidade grau II";
    } else {
        return "Obesidade grau III (Mórbida)";
    }

    
}

