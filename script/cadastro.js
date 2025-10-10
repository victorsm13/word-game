const btnCadastrar = document.getElementById('btnCadastrar');

const palavras = [];

btnCadastrar.addEventListener('click', ()=>{
    const palavra = document.getElementById('palavra');
    const dica = document.getElementById('dica');

    palavras.push({
        palavra: palavra.value,
        dica: dica.value
    });

    console.log(palavras);

    palavra.value = "";
    dica.value = "";
});