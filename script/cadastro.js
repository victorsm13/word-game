const btnCadastrar = document.getElementById('btnCadastrar');

const palavras = JSON.parse(localStorage.getItem('palavras')) || [];

btnCadastrar.addEventListener('click', ()=>{
    const palavra = document.getElementById('palavra');
    const dica = document.getElementById('dica');

    palavras.push({
        palavra: palavra.value,
        dica: dica.value
    });

    localStorage.setItem('palavras', JSON.stringify(palavras));

    palavra.value = "";
    dica.value = "";
});