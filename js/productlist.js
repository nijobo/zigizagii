const params = new URLSearchParams(window.location.search);
const category = params.get("category");

const fetchUrl = category
  ? `https://kea-alt-del.dk/t7/api/products?category=${encodeURIComponent(category)}`
  : "https://kea-alt-del.dk/t7/api/products";

console.log("category:", category);

const listURL =
  "https://kea-alt-del.dk/t7/api/products?limit=12&category=" + category;
const product_list = document.querySelector(".product_list");

function getProducts() {
  fetch(listURL).then((res) =>
    res.json().then((products) => showProducts(products)),
  );
}

function showProducts(products) {
  product_list.innerHTML = "";

  products.forEach((product) => {
    product_list.innerHTML += `
      <article class="product">
              <a href="./product.html?id=${product.id}" style="text-decoration: none;">

        <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="Produktbillede">

        <p>${product.brandname}</p>

        <h3>${product.productdisplayname}</h3>
        <p>Pris: ${product.price}</p>

        <button id="list_btn">Se mere</button>
        </a>
      </article>
    `;
  });
}

getProducts();
