import { palavras } from "./dados.js";

const table = document.getElementById('table').querySelector('tBody');

table.innerHTML = '';

for(let i = 0; i < palavras.length; i++){
    const linha = table.insertRow();
    const col1 = linha.insertCell()
    const col2 = linha.insertCell()
    const col3 = linha.insertCell();

    col1.textContent = palavras[i].palavra;
    col2.textContent = palavras[i].dica;
    col3.innerHTML = `<i class='bxr  bx-x'  ></i>`;
}