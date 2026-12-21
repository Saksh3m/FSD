const URL = "https://dummyjson.com/products?select=title,price,rating,thumbnail&limit=10&skip=25";
// async function getData(){
//     const res = await fetch(URL);
//     console.log("res:" , res);
//     const data = await res.json();
//     console.log("data:" , data);
// }
// getData();

async function getData(){
    try{
        const res = await fetch(URL);
        const data = await res.json();
        renderUI(data);
    } catch (err){
        alert("Something went wrong...");
    }
}
getData();

function renderUI(data){
    // console.log(data);
    const {products} = data;
    console.log(products)
    let i = 0;
    while(i<products.length){
        const newDiv = document.createElement("div");
        newDiv.className = "card";
        newDiv.innerHTML = `
        <h3>${products[i].title}</h3>
        <p>${products[i]["price"]}</p>
        <p>Rating: ${products[i].rating} ⭐ </p>
        <img src="${products[i].thumbnail}">
        `;
        const parent = document.getElementById("root");
        parent.appendChild(newDiv)
        i += 1
    }
}
