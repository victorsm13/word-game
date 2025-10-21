import { palavras, salvarPalavras } from "./dados.js";

const btnCadastrar = document.getElementById('btnCadastrar');
const closeIcon = document.getElementById('close-icon');

let id = 0;

if(btnCadastrar){
    btnCadastrar.addEventListener('click', ()=>{
    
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
});
}

closeIcon.addEventListener('click', removeErrorMessage)

function removeErrorMessage(){
    const errorBox = document.getElementById('errorBox');

    errorBox.classList.add('hide');
}

export function errorMessage(message){
    const errorBox = document.getElementById('errorBox');
    const errorMessage = document.getElementById('errorMessage');

    if(message == 'caractere'){
        errorBox.classList.remove('hide');
        errorMessage.innerText = 'Digite apenas uma letra';
    } else if(message == 'numero'){
        errorBox.classList.remove('hide');
        errorMessage.innerText = 'Números não são aceitos, digite uma letra!';
    } else{
        errorBox.classList.remove('hide');
        errorMessage.innerText = 'Todos os campos preciasm ser preenchidos!';
    }

}