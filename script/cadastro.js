import { palavras, salvarPalavras } from "./dados.js";

const btnCadastrar = document.getElementById('btnCadastrar');

if(btnCadastrar){
    btnCadastrar.addEventListener('click', ()=>{
    const palavra = document.getElementById('palavra');
    const dica = document.getElementById('dica');

    palavras.push({
        palavra: palavra.value,
        dica: dica.value
    });

    salvarPalavras();

    palavra.value = "";
    dica.value = "";
});
}

