import { palavras } from "./dados.js";
import { errorMessage } from "./cadastro.js"

const btnJogar = document.getElementById('btnJogar');
const btnDica = document.getElementById('btnDica')

const indice = Math.floor(Math.random() * palavras.length);
const palavra = palavras[indice].palavra;

btnJogar.addEventListener('click', ()=>{
    verificarLetra();
});

btnDica.addEventListener('click', ()=>{
    
});

function verificarLetra(){
    const letra = document.getElementById('letra');

    if(letra.value.trim() == ''){
        errorMessage();
        return;
    }
    
    if(letra.value.length > 1){
        errorMessage('caractere');
        return;
    }

    letra.value = '';

}