import { palavras, salvarPalavras } from "./dados.js";

const btnCadastrar = document.getElementById('btnCadastrar');
const closeIcon = document.getElementById('close-icon');

const jsWordInput = document.querySelector('.jsWordInput');
const jsHintInput = document.querySelector('.jsHintInput');

let id = 0;

function cadastrarPalavra(){
    id++;

    const palavra = document.getElementById('palavra');
    const dica = document.getElementById('dica');

    if(palavra.value.trim() == '' | dica.value.trim() == ''){
        errorMessage();
        return;
    }

    palavras.push({
        id: id,
        palavra: palavra.value,
        dica: dica.value
    });

    salvarPalavras();

    palavra.value = "";
    dica.value = "";
}

function removeErrorMessage(){
    const errorBox = document.getElementById('errorBox');

    errorBox.classList.add('hidden');
}


closeIcon.addEventListener('click', removeErrorMessage);

btnCadastrar.addEventListener('click', cadastrarPalavra);

jsWordInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        cadastrarPalavra();
    }
});

jsHintInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        cadastrarPalavra();
    }
}); 