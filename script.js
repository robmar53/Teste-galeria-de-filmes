// ========================================
// GALERIA DE FILMES - PROJETO FINAL
// ========================================

const CHAVE_FAVORITOS = "galeria_filmes_favoritos_v1";
const CHAVE_MODO_ESCURO = "galeria_filmes_dark_mode_v1";

// 1. ARRAY DE OBJETOS - BASE DE DADOS DOS FILMES (18 originais + 5 novos)
const filmes = [
    { titulo: "Matrix", genero: "Ficção Científica", ano: 1999, nota: 5, cor: "#667eea" },
    { titulo: "Titanic", genero: "Romance", ano: 1997, nota: 4, cor: "#e91e63" },
    { titulo: "Coringa", genero: "Drama", ano: 2019, nota: 5, cor: "#ff9800" },
    { titulo: "Vingadores: Ultimato", genero: "Ação", ano: 2019, nota: 5, cor: "#9c27b0" },
    { titulo: "Parasita", genero: "Drama", ano: 2019, nota: 5, cor: "#4caf50" },
    { titulo: "Interestelar", genero: "Ficção Científica", ano: 2014, nota: 5, cor: "#2196f3" },
    { titulo: "O Poderoso Chefão", genero: "Drama", ano: 1972, nota: 5, cor: "#795548" },
    { titulo: "Pulp Fiction", genero: "Drama", ano: 1994, nota: 5, cor: "#f44336" },
    { titulo: "Forrest Gump", genero: "Drama", ano: 1994, nota: 5, cor: "#009688" },
    { titulo: "A Origem", genero: "Ficção Científica", ano: 2010, nota: 5, cor: "#607d8b" },
    { titulo: "Se7en", genero: "Terror", ano: 1995, nota: 4, cor: "#212121" },
    { titulo: "A Vida é Bela", genero: "Drama", ano: 1997, nota: 5, cor: "#d99b00" },
    { titulo: "O Silêncio dos Inocentes", genero: "Terror", ano: 1991, nota: 5, cor: "#689f38" },
    { titulo: "Gladiador", genero: "Ação", ano: 2000, nota: 4, cor: "#ff5722" },
    { titulo: "De Volta para o Futuro", genero: "Ficção Científica", ano: 1985, nota: 5, cor: "#827717" },
    { titulo: "As Branquelas", genero: "Comédia", ano: 2004, nota: 3, cor: "#f9a825" },
    { titulo: "Se Beber, Não Case", genero: "Comédia", ano: 2009, nota: 4, cor: "#03a9f4" },
    { titulo: "Todo Mundo em Pânico", genero: "Comédia", ano: 2000, nota: 3, cor: "#c2185b" },
    // 5 filmes adicionais (Exercício 01)
    { titulo: "O Iluminado", genero: "Terror", ano: 1980, nota: 5, cor: "#b71c1c" },
    { titulo: "Mad Max: Estrada da Fúria", genero: "Ação", ano: 2015, nota: 5, cor: "#e65100" },
    { titulo: "Questão de Tempo", genero: "Romance", ano: 2013, nota: 4, cor: "#5c6bc0" },
    { titulo: "Superbad", genero: "Comédia", ano: 2007, nota: 4, cor: "#00897b" },
    { titulo: "Tubarão", genero: "Terror", ano: 1975, nota: 5, cor: "#0277bd" }
];

// 2. BUSCAR ELEMENTOS HTML
const inputBusca = document.getElementById("busca");
const selectGenero = document.getElementById("genero");
const selectDecada = document.getElementById("decada");
const inputNotaMinima = document.getElementById("notaMinima");
const valorNota = document.getElementById("valorNota");
const selectOrdenar = document.getElementById("ordenar");
const btnLimpar = document.getElementById("btnLimpar");
const btnModoEscuro = document.getElementById("btnModoEscuro");

const listaFilmes = document.getElementById("listaFilmes");
const secaoFavoritos = document.getElementById("secaoFavoritos");
const listaFavoritos = document.getElementById("listaFavoritos");
const qtdFavoritos = document.getElementById("qtdFavoritos");
const qtdExibida = document.getElementById("qtdExibida");
const qtdTotal = document.getElementById("qtdTotal");

// 3. ESTADO DA APLICAÇÃO
let favoritos = carregarFavoritos();

function carregarFavoritos() {
    try {
        const salvo = localStorage.getItem(CHAVE_FAVORITOS);
        const parsed = salvo ? JSON.parse(salvo) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function salvarFavoritos() {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
}

function ehFavorito(titulo) {
    return favoritos.includes(titulo);
}

function alternarFavorito(titulo) {
    if (ehFavorito(titulo)) {
        favoritos = favoritos.filter((item) => item !== titulo);
    } else {
        favoritos.push(titulo);
    }
    salvarFavoritos();
    renderizarFavoritos();
    filtrarFilmes();
}

function bateDecada(ano, decadaSelecionada) {
    if (decadaSelecionada === "todas") return true;
    const inicio = Number(decadaSelecionada);
    if (inicio === 2010) {
        return ano >= 2010;
    }
    return ano >= inicio && ano <= inicio + 9;
}

// ========================================
// 4. CRIAR CARD DE FILME
// ========================================
function criarCardFilme(filme) {
    const card = document.createElement("article");
    card.className = "card-filme";

    const poster = document.createElement("div");
    poster.className = "filme-poster";
    poster.style.backgroundColor = filme.cor;
    poster.textContent = filme.titulo;

    const info = document.createElement("div");
    info.className = "filme-info";

    const titulo = document.createElement("h3");
    titulo.className = "filme-titulo";
    titulo.textContent = filme.titulo;

    const detalhes = document.createElement("div");
    detalhes.className = "filme-detalhes";

    const ano = document.createElement("span");
    ano.className = "filme-ano";
    ano.textContent = filme.ano;

    const nota = document.createElement("span");
    nota.className = "filme-nota";
    nota.textContent = `⭐ ${filme.nota}/5`;

    detalhes.appendChild(ano);
    detalhes.appendChild(nota);

    const rodape = document.createElement("div");
    rodape.className = "filme-rodape";

    const genero = document.createElement("span");
    genero.className = "filme-genero";
    genero.textContent = filme.genero;

    const favoritoAtivo = ehFavorito(filme.titulo);
    const btnFav = document.createElement("button");
    btnFav.type = "button";
    btnFav.className = favoritoAtivo ? "btn-favorito ativo" : "btn-favorito";
    btnFav.textContent = favoritoAtivo ? "❤️ Favoritado" : "🤍 Favoritar";
    btnFav.setAttribute("aria-pressed", String(favoritoAtivo));
    btnFav.addEventListener("click", () => alternarFavorito(filme.titulo));

    rodape.appendChild(genero);
    rodape.appendChild(btnFav);

    info.appendChild(titulo);
    info.appendChild(detalhes);
    info.appendChild(rodape);

    card.appendChild(poster);
    card.appendChild(info);

    return card;
}

// ========================================
// 5. EXIBIR FILMES E FAVORITOS
// ========================================
function renderizarFavoritos() {
    const filmesFavoritos = filmes.filter((filme) => ehFavorito(filme.titulo));
    listaFavoritos.innerHTML = "";
    qtdFavoritos.textContent = filmesFavoritos.length;

    if (filmesFavoritos.length === 0) {
        secaoFavoritos.classList.add("oculto");
        return;
    }

    secaoFavoritos.classList.remove("oculto");
    filmesFavoritos.forEach((filme) => {
        listaFavoritos.appendChild(criarCardFilme(filme));
    });
}

function exibirFilmes(arrayFilmes) {
    listaFilmes.innerHTML = "";

    if (arrayFilmes.length === 0) {
        listaFilmes.innerHTML = `
            <div class="mensagem-vazio">
                <p>😔 Nenhum filme encontrado com esses filtros.</p>
            </div>
        `;
        qtdExibida.textContent = 0;
        return;
    }

    arrayFilmes.forEach((filme) => {
        listaFilmes.appendChild(criarCardFilme(filme));
    });

    qtdExibida.textContent = arrayFilmes.length;
}

// ========================================
// 6. ORDENAR E FILTRAR FILMES
// ========================================
function ordenarFilmes(arrayFilmes, criterio) {
    const copia = [...arrayFilmes];

    if (criterio === "titulo") {
        copia.sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
    } else if (criterio === "ano") {
        copia.sort((a, b) => b.ano - a.ano);
    } else if (criterio === "nota") {
        copia.sort((a, b) => b.nota - a.nota || a.titulo.localeCompare(b.titulo, "pt-BR"));
    }

    return copia;
}

function filtrarFilmes() {
    const textoBusca = inputBusca.value.toLowerCase().trim();
    const generoSelecionado = selectGenero.value;
    const decadaSelecionada = selectDecada.value;
    const notaSelecionada = parseInt(inputNotaMinima.value, 10);
    const criterio = selectOrdenar.value;

    let resultado = [...filmes];

    if (textoBusca !== "") {
        resultado = resultado.filter((filme) =>
            filme.titulo.toLowerCase().includes(textoBusca)
        );
    }

    if (generoSelecionado !== "todos") {
        resultado = resultado.filter((filme) => filme.genero === generoSelecionado);
    }

    if (decadaSelecionada !== "todas") {
        resultado = resultado.filter((filme) => bateDecada(filme.ano, decadaSelecionada));
    }

    resultado = resultado.filter((filme) => filme.nota >= notaSelecionada);
    resultado = ordenarFilmes(resultado, criterio);

    exibirFilmes(resultado);
}

// ========================================
// 7. LIMPAR FILTROS E MODO ESCURO
// ========================================
function limparFiltros() {
    inputBusca.value = "";
    selectGenero.value = "todos";
    selectDecada.value = "todas";
    inputNotaMinima.value = 0;
    valorNota.textContent = 0;
    selectOrdenar.value = "padrao";

    filtrarFilmes();
}

function atualizarTextoBotaoModoEscuro() {
    const ativo = document.body.classList.contains("dark-mode");
    btnModoEscuro.textContent = ativo ? "☀️ Modo Claro" : "🌙 Modo Escuro";
}

function alternarModoEscuro() {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(CHAVE_MODO_ESCURO, String(document.body.classList.contains("dark-mode")));
    atualizarTextoBotaoModoEscuro();
}

// ========================================
// 8. EVENTOS E INICIALIZAÇÃO
// ========================================
inputBusca.addEventListener("input", filtrarFilmes);
selectGenero.addEventListener("change", filtrarFilmes);
selectDecada.addEventListener("change", filtrarFilmes);

inputNotaMinima.addEventListener("input", () => {
    valorNota.textContent = inputNotaMinima.value;
    filtrarFilmes();
});

selectOrdenar.addEventListener("change", filtrarFilmes);
btnLimpar.addEventListener("click", limparFiltros);
btnModoEscuro.addEventListener("click", alternarModoEscuro);

if (localStorage.getItem(CHAVE_MODO_ESCURO) === "true") {
    document.body.classList.add("dark-mode");
}
atualizarTextoBotaoModoEscuro();

qtdTotal.textContent = filmes.length;
renderizarFavoritos();
filtrarFilmes();