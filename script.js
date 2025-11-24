let cardsContainer = document.querySelector(".card-container");
let dados = [];
const campoBusca = document.querySelector("#campo-busca");
const botaoBusca = document.querySelector("#botao-busca");

// Carrega os dados do JSON uma vez quando a página é carregada
window.addEventListener('DOMContentLoaded', async () => {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        // Adiciona os ouvintes de evento somente após os dados serem carregados
        campoBusca.addEventListener("input", iniciarBusca);

        // Ao clicar no botão, mostra todos os cards
        botaoBusca.addEventListener("click", () => {
            // Se o campo de busca estiver vazio, mostra todos. Senão, executa a busca.
            if (campoBusca.value.trim() === "") {
                renderizarCards(dados);
            } else {
                iniciarBusca();
            }
        });
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardsContainer.innerHTML = `<p class="sem-resultados">Não foi possível carregar os serviços. Tente novamente mais tarde.</p>`;
    }
});

function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase().trim();

    if (termoBusca === "") {
        cardsContainer.innerHTML = "";
        return;
    }

    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().startsWith(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(resultados) {
    if (resultados.length === 0) {
        cardsContainer.innerHTML = `<p class="sem-resultados">Nenhum resultado encontrado.</p>`;
    } else {
        cardsContainer.innerHTML = resultados.map(dado => `
            <article class="card">
                <h2>${dado.nome}</h2>
                <p>Garantia em nossos serviços em ${dado.ano}</p>
                <p>${dado.descrição}</p>
                <a href="${dado.link}" target="_blank" rel="noopener noreferrer" aria-label="Saiba mais sobre ${dado.nome}">Saiba mais</a>
            </article>
        `).join('');
    }
}