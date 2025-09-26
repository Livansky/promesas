console.log("Voy antes de la petición");


const examplePromise = (miliseconds) => {
    console.log("Esperando" + miliseconds + "milisegundos");
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        const success = false;
        if(success){
            resolve("la petición fue exitosa")
        } else {
            reject("la petición fracasó");
        }
      }, miliseconds);
    });
}



examplePromise(3000)
.then((res)=>console.log(res)).catch((error)=>console.log(error));
console.log("voy despues de la peticion de promesa");
console.log("voy despues de la peticion de promesa2");
console.log("voy despues de la peticion de promesa3");
console.log("voy despues de la peticion de promesa4");

