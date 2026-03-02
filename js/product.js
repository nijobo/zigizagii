const params = new URLSearchParams(window.location.search);

const id = params.get("id");
const category = params.get("category");

console.log("id:", id);
console.log("category:", category);

// const id = 1528;
const productURL = "https://kea-alt-del.dk/t7/api/products/" + id;
const oneproduct = document.querySelector("#oneproduct");

function getData() {
  fetch(productURL).then((res) => res.json().then((data) => show(data)));
  console.log(productURL);
}

function show(data) {
  oneproduct.innerHTML = `<article class="production">
   <h2>${data.productdisplayname}</h2>
  <img src="https://kea-alt-del.dk/t7/images/webp/640/${id}.webp" alt="Produktbillede">

  <div id="brand">
    <p>${data.brandname}</p>
<img id="brandimage" src="${data.brandimage}" alt="Brandbillede">
    </div>
   
    <p>Pris: ${data.price} ,-</p>

    <button>Køb nu</button>
    </article>`;
}

getData();
