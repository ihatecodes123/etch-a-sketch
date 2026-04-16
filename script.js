const container=document.getElementById("container");
const button=document.getElementById("resizeBtn");

function getRandomColor(){
    const r=Math.floor(Math.random()*256);
    const g=Math.floor(Math.random()*256);
    const b=Math.floor(Math.random()*256);
    return `rgb(${r},${g},${b})`;
}


function createGrid(size){
    container.innerHTML="";
    container.style.gridTemplateRows = `repeat(${size}, 1fr)`;
    container.style.gridTemplateColumns=`repeat(${size},1fr)`;


   for(let i=0;i<256;i++){
       const square=document.createElement("div");
       square.classList.add("square");

       square.addEventListener("mouseenter",()=>{
           square.style.backgroundColor=getRandomColor();
       });

       container.appendChild(square);
    }
}

button.addEventListener("click",()=>{
    let input=prompt("Enter number of blocks you want:");
    input=Number(input);

    if(isNaN(input)||input<=0){
        alert("Enter a valid number:");
        return;
    }
    if(input>100){
        alert("Max size can be 100");
        return;
    }

    createGrid(input);
});

createGrid(16);