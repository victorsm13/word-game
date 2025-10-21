import { palavras } from "./dados.js";
import { errorMessage } from "./cadastro.js"

const btnJogar = document.getElementById('btnJogar');
const btnDica = document.getElementById('btnDica')

const indice = Math.floor(Math.random() * palavras.length);
const palavraComAcento = palavras[indice].palavra;
const palavra = removerAcentos(palavraComAcento);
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

    if(chances == 0){
        const jsInputBoxOne = document.querySelector('.inputBoxOne')
        const jsInputBoxTwo = document.querySelector('.inputBoxTwo');

        jsInputBoxOne.classList.add('hiden')
        jsInputBoxTwo.classList.remove('hiden');

        const btnAdivinhar = document.getElementById('adivinhe');

        btnAdivinhar.addEventListener('click', ()=>{
            const palavraAdivinhada = document.getElementById('inputPalavra');

            if(palavraAdivinhada.value.trim() == ''){
                errorMessage();
                return;
            }

            const resultado = adivinharPalavra(palavraAdivinhada.value, palavra);

            console.log(resultado);

            if(resultado){
                resultadoVenceu();
            } else{
                resultadoPerdeu();
            }
        });
    }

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

function adivinharPalavra(adivinha, palavra){

    let resultado = true;

    console.log(adivinha)
    console.log(palavra)

        if(palavra.toUpperCase === adivinha.toUpperCase){
            console.log(adivinha)
        } else{
            resultado = false;
        }

    return resultado;
}

function removerAcentos(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function resultadoPerdeu(){
    const showResultBox = document.querySelector('.showResultBox');

    showResultBox.classList.add('hiden');

    const boxPerdedor = document.querySelector('.boxPerdedor');

    boxPerdedor.classList.remove('hiden');

    const btnJogarNov = document.getElementById('btnJogarNov');

     btnJogarNov.addEventListener('click', ()=>{
        location.reload();
    });
}


function resultadoVenceu(){
    const inputBoxTwo = document.querySelector('.inputBoxTwo')
    const dicaSection = document.querySelector('.dicaSection');
    const showResultBox = document.querySelector('.showResultBox');

    showResultBox.classList.add('hiden');
    inputBoxTwo.classList.add('hiden');
    dicaSection.classList.add('hiden');

    const boxVencedor = document.querySelector('.boxVencedor');

    boxVencedor.classList.remove('hiden');

    const btnJogarNov = document.getElementById('btnJogarNov');

    btnJogarNov.addEventListener('click', ()=>{
        console.log('olá')
       location.reload();
    })
}