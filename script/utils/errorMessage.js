export function errorMessage(message){
    const errorBox = document.getElementById('errorBox');
    const errorMessage = document.getElementById('errorMessage');

    if(message == 'caractere'){
        errorBox.classList.remove('hidden');
        errorMessage.innerText = 'Digite apenas uma letra';
    } else if(message == 'numero'){
        errorBox.classList.remove('hidden');
        errorMessage.innerText = 'Números não são aceitos, digite uma letra!';
    } else{
        errorBox.classList.remove('hide');
        errorMessage.innerText = 'Todos os campos preciasm ser preenchidos!';
    }

}