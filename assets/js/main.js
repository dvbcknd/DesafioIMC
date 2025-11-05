function calcularIMC() {
    
    const form = document.querySelector('#entrada-dados');
    const resultado = document.querySelector('#resultado');

    function calculo(evento) {
        evento.preventDefault(); // Impede o recarregamento da página

        // Pega o valor dos inputs e converte para número
        const peso = Number(form.querySelector('#peso').value);
        const altura = Number(form.querySelector('#altura').value);

        // Verificação simples para evitar NaN
        if (!peso || !altura) {
            resultado.innerHTML = '<p> Por favor, insira valores válidos.</p>';
            return;
        }

        const imc = peso / (altura ** 2);

        console.log(peso, altura, imc);

        resultado.innerHTML = `<p>O seu IMC é ${imc.toFixed(2)}</p>`;
    }

    form.addEventListener('submit', calculo);
}

calcularIMC();
