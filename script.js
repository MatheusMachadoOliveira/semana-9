const data = {
    produtos: [
        { id: 1, nome: "iPhone 13", preco: 4500, categoria: "Celulares", imagem: "img/iphone.png", descricao: "iPhone Apple", emEstoque: true },
        { id: 2, nome: "Galaxy S22", preco: 3800, categoria: "Celulares", imagem: "img/samsung.png", descricao: "Samsung top", emEstoque: true },
        { id: 3, nome: "Notebook Dell", preco: 5200, categoria: "Notebooks", imagem: "img/dell.png", descricao: "Notebook potente", emEstoque: false },
        { id: 4, nome: "MacBook Air", preco: 9000, categoria: "Notebooks", imagem: "img/macbook.png", descricao: "Apple notebook", emEstoque: true },
        { id: 5, nome: "Mouse Gamer", preco: 150, categoria: "Acessórios", imagem: "img/mouse.png", descricao: "Mouse RGB", emEstoque: true },
        { id: 6, nome: "Teclado Mecânico", preco: 300, categoria: "Acessórios", imagem: "img/teclado.png", descricao: "Teclado gamer", emEstoque: true },
        { id: 7, nome: "PlayStation 5", preco: 4500, categoria: "Games", imagem: "img/ps5.png", descricao: "Console Sony", emEstoque: false },
        { id: 8, nome: "Xbox Series X", preco: 4300, categoria: "Games", imagem: "img/xbox.png", descricao: "Console Microsoft", emEstoque: true }
    ]
};


// DOM
const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender = document.getElementById("btnRender");

// formatar preço
function formatPrice(preco) {
    return "R$ " + preco.toFixed(2);
}

// criar card
function createProductCard(produto) {
    const card = document.createElement("div");
    card.setAttribute("data-id", produto.id);
    card.classList.add("card");

    card.style.boxShadow = "2px 2px 8px rgba(0,0,0,0.2)";

    card.innerHTML = `
        <h3>${produto.nome}</h3>
        <img src="${produto.imagem}" alt="${produto.nome}">
        <p>${formatPrice(produto.preco)}</p>
        <p>${produto.categoria}</p>
        <button class="btn-details">Ver detalhes</button>
        <button class="btn-highlight">Destacar</button>
    `;

    card.querySelector(".btn-details").addEventListener("click", () => {
        showProductDetails(produto);
    });

    card.querySelector(".btn-highlight").addEventListener("click", () => {
        card.classList.toggle("highlight");
    });

    return card;
}

// renderizar produtos
function renderProducts(produtos) {
    productList.innerHTML = "";

    produtos.forEach(prod => {
        productList.appendChild(createProductCard(prod));
    });

    // obrigatório
    document.querySelectorAll(".card").forEach(card => {
        console.log("ID:", card.getAttribute("data-id"));
    });
}

// categorias
function renderCategories() {
    const categorias = [...new Set(data.produtos.map(p => p.categoria))];

    categorias.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categorySelect.appendChild(option);
    });
}

// detalhes
function showProductDetails(produto) {
    productDetails.innerHTML = `
        <h3>${produto.nome}</h3>
        <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p><strong>Estoque:</strong> ${produto.emEstoque ? "Disponível" : "Indisponível"}</p>
        <p>${produto.descricao}</p>
    `;
}

// filtro
function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;

    return data.produtos.filter(prod => {
        return (
            prod.nome.toLowerCase().includes(searchText) &&
            (selectedCategory === "Todas" || prod.categoria === selectedCategory)
        );
    });
}

// eventos
searchInput.addEventListener("input", () => renderProducts(filterProducts()));
categorySelect.addEventListener("change", () => renderProducts(filterProducts()));
btnRender.addEventListener("click", () => renderProducts(filterProducts()));

// init
renderCategories();
renderProducts(data.produtos);
