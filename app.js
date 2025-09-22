//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];
let sorteados = [];
let numeroMínimo = 2;

function sortearAmigo() {
    if (amigos.length < numeroMínimo) {
        alert("O número mínimo de amigos para sortear são dois, adicione mais pessoas!");
        return;
    }

    let amigosDisponiveis = [...amigos]; // Cria uma cópia do array amigos
    let sorteio = [];

    for (let i = 0; i < amigos.length; i++) {
        let amigoQueTira = amigos[i];
        let amigoSorteado;

        // Garante que o amigo não tire ele mesmo
        let indiceSorteado = Math.floor(Math.random() * amigosDisponiveis.length);
        amigoSorteado = amigosDisponiveis[indiceSorteado];

        sorteio.push({
            amigoQueTira: amigoQueTira,
            amigoSorteado: amigoSorteado
        });

        // Remove o amigo sorteado do array amigosDisponiveis
        amigosDisponiveis = amigosDisponiveis.filter(amigo => amigo !== amigoSorteado);
    }

    // Exibe os resultados
    for (let i = 0; i < sorteio.length; i++) {
        exibirResultado(sorteio[i].amigoQueTira, sorteio[i].amigoSorteado);
    }
}

function adicionarAmigo(){
    let amigo = document.querySelector('input').value;

    if (amigo == "" ){
        alert("Valor inválido, tente novamente");
        document.querySelector('input').value = ""; // limpa a string do input
        document.querySelector('input').focus();  //retorna o foco para o input depois de sair do alert
        return;
    }
    else if(amigos.includes(amigo)){
        alert("Esse nome já está na lista, insira outro");
        document.querySelector('input').value = ""; // limpa a string do input
        document.querySelector('input').focus();  //retorna o foco para o input depois de sair do alert
        return;
    }
    else{
        amigos.push(amigo);
        document.querySelector('input').value = ""; // limpa a string do input
        document.querySelector('input').focus();//retorna o foco para o input depois de sair do alert
        listarAmigos();
    }
}

// Função para listar os amigos na tela
function listarAmigos() {
    let listaAmigos = document.getElementById("listaAmigos");
    listaAmigos.innerHTML = ""; // Limpa a lista antes de adicionar os amigos

    for (let i = 0; i < amigos.length; i++) {
        let amigo = amigos[i];
        let itemLista = document.createElement("li");
        itemLista.textContent = amigo;
        listaAmigos.appendChild(itemLista);
    }
}

// Função para exibir o resultado do sorteio na tela
function exibirResultado(amigoTirou, amigoSorteado) {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // Limpa o resultado anterior

    let itemResultado = document.createElement("li");
    itemResultado.textContent = amigoTirou + " tirou " + amigoSorteado;
    resultado.appendChild(itemResultado);
}