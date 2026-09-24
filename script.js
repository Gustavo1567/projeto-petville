// Array com os depoimentos
const depoimentos = [
    {
    nome: "Maria Silva",
    cargo: "Cliente PetVille",
    texto: "Excelente atendimento! Minha cachorrinha ficou muito feliz depois do banho e tosa. Recomendo a PetVille!"
    },
    {
    nome: "João Santos",
    cargo: "Cliente PetVille",
    texto: "Equipe muito atenciosa e cuidadosa. Sempre que preciso cuidar do meu pet, escolho a PetVille."
    },
    {
    nome: "Ana Oliveira",
    cargo: "Cliente PetVille",
    texto: "Adorei o atendimento veterinário. Todos foram muito carinhosos e profissionais com o meu gatinho."
    },
    {
    nome: "Carlos Mendes",
    cargo: "Cliente PetVille",
    texto: "A PetVille tem ótimos produtos e um atendimento excelente. Meu cachorro adora vir aqui!"
    }
    ];
    
    let indiceAtual = 0;
    let intervalo;
    
    // Mostra o depoimento de acordo com o índice
    function mostrarDepoimento(indice) {
    const container = document.getElementById("depoimento-container");
    
    container.innerHTML = `
        <h3>${depoimentos[indice].nome}</h3>
        <p class="cargo">${depoimentos[indice].cargo}</p>
        <p class="texto">"${depoimentos[indice].texto}"</p>
    `;
    
    atualizarDots();
    
    
    }
    
    // Cria as bolinhas de navegação
    function criarDots() {
    const dotsContainer = document.getElementById("dots-container");
    
    dotsContainer.innerHTML = "";
    
    depoimentos.forEach((_, indice) => {
        const dot = document.createElement("span");
    
        dot.classList.add("dot");
    
        dot.addEventListener("click", function() {
            indiceAtual = indice;
            mostrarDepoimento(indiceAtual);
            reiniciarCarrossel();
        });
    
        dotsContainer.appendChild(dot);
    });
    
    
    }
    
    // Atualiza a bolinha ativa
    function atualizarDots() {
    const dots = document.querySelectorAll(".dot");
    
    dots.forEach((dot, indice) => {
        dot.classList.toggle("ativo", indice === indiceAtual);
    });
    
    
    }
    
    // Passa para o próximo depoimento
    function proximoDepoimento() {
    indiceAtual++;
    
    if (indiceAtual >= depoimentos.length) {
        indiceAtual = 0;
    }
    
    mostrarDepoimento(indiceAtual);
    
    
    }
    
    // Inicia o carrossel automático
    function iniciarCarrossel() {
    intervalo = setInterval(proximoDepoimento, 5000);
    }
    
    // Reinicia o temporizador
    function reiniciarCarrossel() {
    clearInterval(intervalo);
    iniciarCarrossel();
    }
    
    // Pausa o carrossel quando o mouse estiver sobre o depoimento
    function pausarCarrossel() {
    clearInterval(intervalo);
    }
    
    // Retoma o carrossel quando o mouse sair
    function retomarCarrossel() {
    iniciarCarrossel();
    }
    
    // Inicialização
    criarDots();
    mostrarDepoimento(indiceAtual);
    iniciarCarrossel();
    
    // Eventos de pausa e retomada
    const container = document.getElementById("depoimento-container");
    
    container.addEventListener("mouseenter", pausarCarrossel);
    container.addEventListener("mouseleave", retomarCarrossel);