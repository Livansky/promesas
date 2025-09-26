import { getAllProducts } from "./services/api.js";

 const mainEl = document.querySelector(".container-j")

 const renderAllProducts = async () => {
    try{
    const products = await getAllProducts();


products.map((product)=>{
const cardProduct = 
`<div class="card" style="width: 18rem;">
  <img src="${product.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${product.title}</h5>
    <p class="card-text"> ${product.description}
    </p>
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">Category: ${product.category}</li>
    <li class="list-group-item">Price: ${product.price}</li>
  </ul>
</div>
`;
mainEl.insertAdjacentHTML("afterbegin", cardProduct)
})
     
    }catch(error){
        console.log(error);
        
    }
 }
 renderAllProducts();
 