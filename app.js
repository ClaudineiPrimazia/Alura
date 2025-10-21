let numeroLimite = 100;
let listaDeNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();

//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do número secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Descubra o número secreto entre 1 e 100!';


function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate: 1.2} );

}



exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Descubra o número secreto entre 1 e 100!');
let tentativa = 1;
function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou !');
        let palavraTentativa = tentativa >1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Voce descobriu o numero com  ${tentativa} ${palavraTentativa} !`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }  else {
        if (chute > numeroSecreto) {
        exibirTextoNaTela('h1', 'Errou !');
        exibirTextoNaTela('p', 'O número secreto é menor que ' + chute + ' !' );   
        } else {
            exibirTextoNaTela('h1', 'Errou !');
            exibirTextoNaTela('p', 'O número secreto é maior que ' + chute + ' !' );   
        }        
        tentativa++;
        limparcampo();
    }
}




function gerarNumeroAleatorio() {
    let numeroEscolhido =  parseInt(Math.random() * numeroLimite +1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }   

}

function limparcampo() {
    document.querySelector('input').value = '';
    document.querySelector('input').focus();
}   

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Descubra o número secreto entre 1 e 10!');
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    tentativa = 1;
    limparcampo();
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', 'true');

}
