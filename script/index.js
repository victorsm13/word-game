import { palavras } from "./dados.js";
import { errorMessage } from "./cadastro.js"

const btnJogar = document.getElementById('btnJogar');
const btnDica = document.getElementById('btnDica')

const indice = Math.floor(Math.random() * palavras.length);
const palavra = palavras[indice].palavra;
const dicaPalavra = palavras[indice].dica;

let chances = Math.floor(palavra.length / + 1);

console.log(palavra);

let jsChanches = document.getElementById('chances');

jsChanches.innerText = chances;

let jsPalavra = document.getElementById('palavra');

let jsPalavraEle = '';

for(let i = 0; i < palavra.length; i++){
    jsPalavraEle += '*';
}

jsPalavra.innerText = jsPalavraEle;

const numbers = [
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"
];

let erros = 0;

let jsErros = document.getElementById('erros');

btnJogar.addEventListener('click', ()=>{
    verificarLetra();
});

btnDica.addEventListener('click', ()=>{
    mostrarDica();
});

function verificarLetra(){

    let erro = true;
    
    const letra = document.getElementById('letra');

    if(letra.value.trim() == ''){
        errorMessage();
        return;
    }
    
    if(letra.value.length > 1){
        errorMessage('caractere');
        return;
    }

    for(let i = 0; i < numbers.length; i ++){

        if(letra.value == numbers[i]){
            errorMessage('numero');
            return;
        }
    }

    for(let i = 0; i < palavra.length; i++){
         
        if(letra.value.toUpperCase() == palavra.charAt(i).toUpperCase()){
            jsPalavraEle = jsPalavraEle.slice(0, i) + letra.value + jsPalavraEle.slice(i + 1);
            erro = false;
         } else if(jsPalavraEle.charAt(i) == '*') {
             jsPalavraEle = jsPalavraEle.slice(0, i) +  '*' + jsPalavraEle.slice(i + 1);
         } 
    }

    if(erro == true){
        erros++;
        jsErros.innerText = erros;
    }

    jsPalavra.innerText = jsPalavraEle;

    letra.value = '';

    chances--;

    jsChanches.innerText = chances;

}

function mostrarDica(){
    chances--;
    jsChanches.innerText = chances;

    let dicaEle = document.getElementById('dica');
    let dicaCustoEle = document.getElementById('dicaCusto');

    dicaEle.classList.remove('hiden');
    dicaCustoEle.classList.add('hiden');
    dicaEle.innerText = dicaPalavra;
}

