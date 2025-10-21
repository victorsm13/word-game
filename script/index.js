import { palavras } from "./dados.js";
import { errorMessage } from "./cadastro.js"

const btnJogar = document.getElementById('btnJogar');
const btnDica = document.getElementById('btnDica')

const indice = Math.floor(Math.random() * palavras.length);
const palavra = palavras[indice].palavra;
const dicaPalavra = palavras[indice].dica;

btnJogar.addEventListener('click', ()=>{
    verificarLetra();
});

btnDica.addEventListener('click', ()=>{
    mostrarDica();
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

function mostrarDica(){
    let dicaEle = document.getElementById('dica');
    let dicaCustoEle = document.getElementById('dicaCusto');

    dicaEle.classList.remove('hiden');
    dicaCustoEle.classList.add('hiden');
    dicaEle.innerText = dicaPalavra;
}