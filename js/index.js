const listURL = "https://kea-alt-del.dk/t7/api/categories";

const menu = document.querySelector(".menu");

function getCategories() {
  fetch(listURL).then((res) => res.json().then((cata) => showProducts(cata)));
}

function showProducts(cata) {
  menu.innerHTML = "";

  cata.forEach((category) => {
    console.log(category);
    menu.innerHTML += `
    
      <article class="category">

              <a href="./productlist.html?category=${category.category}" style="text-decoration: none;">
              
              <div class="category">
                <h3>${category.category}</h3>
            </div>
            </a>
            
      </article>
              `;
  });
}

getCategories();
