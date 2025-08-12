/*let titulo = document.querySelector('h1');
titulo.innerHTML = 'Jogo do Número Secreto';

let paragrafo = document.querySelector('p');
paragrafo.innerHTML = 'Escolhe um número de 1 à 100'; 
*/
let ListaNumerosAleatorio = [];
let qtdNumLimite = 10;
numeroSecreto = gerarNumeroAleatorio(); 
let tentativa = 1;


function imprimirTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
   // Se quiser adicionar fala no Jogo
    /* if ('speechSynthesis' in window) {
            let utterance = new SpeechSynthesisUtterance(texto);
            utterance.lang = 'pt-BR'; 
            utterance.rate = 1.6;
            window.speechSynthesis.speak(utterance); 
        } else {
            console.log("Web Speech API não suportada neste navegador.");
        }
    */
}

imprimirTexto('h1', 'Hora do Desafio');
imprimirTexto('p', `Escolha um número de 1 a ${qtdNumLimite}`);

function gerarNumeroAleatorio() {
    let numeroAleatorio = parseInt(Math.random() * qtdNumLimite + 1);
    let qtdElementosNaLista = ListaNumerosAleatorio.length;
    if (qtdElementosNaLista == qtdNumLimite) {
        ListaNumerosAleatorio = [];
    }
    if (ListaNumerosAleatorio.includes(numeroAleatorio)) {
        return gerarNumeroAleatorio();
    }else {
        console.log(numeroAleatorio);
        console.log(ListaNumerosAleatorio);
        ListaNumerosAleatorio.push(numeroAleatorio);
        return numeroAleatorio;
    }
}
function limparCampo(){
    let chute = document.querySelector('.container__input');
    chute.value = '';
}
function reiniciarJogo(){
    exibirMensagemTela();
    limparCampo();
    numeroSecreto = gerarNumeroAleatorio(); 
    tentativa = 1;
    document.getElementById('reiniciar').setAttribute('Disabled', true);
}
function exibirMensagemTela(){
    imprimirTexto('h1', 'Hora do Desafio');
    imprimirTexto('p', `Escolha um número de 1 a ${qtdNumLimite}`);
}

exibirMensagemTela();
function verificarChute(){
    let chute = document.querySelector('.container__input');
    if (chute.value != ''){
        let tentativas = tentativa != 1 ? 'tentativas' : 'tentativa';
        if(parseInt(chute.value) == numeroSecreto){
            imprimirTexto('h1', 'Acertou !!!');
            imprimirTexto('p', `Prabéns você acertou o número secreto
                ${numeroSecreto} com ${tentativa} ${tentativas}`);
            document.getElementById('reiniciar').removeAttribute('disabled');
        }else {
            if (numeroSecreto > (chute.value)) {
                imprimirTexto('h1', 'Tente Novamente!!! ');
                imprimirTexto('p', `Número secreto é maior `);
            }else {
                imprimirTexto('h1', 'Tente Novamente!!! ');
                imprimirTexto('p', `Número secreto é menor `);
            }
            tentativa++;
            limparCampo();
        }
    }else{
        alert('Por favor inserir valor válido!!! ');
    }
    
}