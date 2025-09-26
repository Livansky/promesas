const URL_BASE = "https://fakestoreapi.com/products"

/* Funcion declaration de tipo async de tipo get */
/* Todaas las funciones asincronas retornan una promesa */
export async function getAllProducts(){
    try{
        /* hacer la peticion al servidor */
        const response = await fetch(URL_BASE)
        /* convertir la peticion */
        const data = await response.json();
        console.log(data);
        
    } catch(error){
        console.log(error);
        
    }
}
getAllProducts

/* function expression , peticion GET */

const getSingleProduct = async function (id){
    const response = await fetch (`${URL_BASE}/${id}`);
    const data = await response.json();
    console.log(data);
}
getSingleProduct(5);

/* Arrow function, peticion de tipo POST */
export const addProduct = async (objectProduct) => {
    try{
        const response await fetch(URL_BASE,
            method: "POST",
            body: JSON.stringify(objectProduct),)
        }catch(error){
        console.log(error);    
    }
}

const product ={
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
}
addProduct(product)

export const updateProduct = async (id, objectProduct) => {
    const response = await fetch(`${URL_BASE}/${id}`,{
        method: "PUT",
        header: {'Content-Type' : 'application/json'},
        body: JSON.stringify(objectProduct)
    })
    const data = await  response.json()
    console.log(data);
}

/* function expression , peticion DELETE */

export const deleteProduct = async function (id){
    const response = await fetch (`${URL_BASE}/${id}`)
      method: "DELETE",
      header: {'Content-Type' : 'application/json'},
    const data = await response.json();
    console.log("producto eliminado", data);
}
deleteProduct(5);