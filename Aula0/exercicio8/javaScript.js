let botao = document.querySelector("#botao");
botao.style.background="blue";
botao.style.color="white"
let quebrado = false;
let contClick = 0;
let limit = 10;

botao.addEventListener("mouseover", e => {
    if(!quebrado){
        botao.style.background="green";
    }
});


botao.addEventListener("mouseout", e => {
    if(!quebrado){
        botao.style.background="blue";
    }
});


botao.addEventListener("click", e => {
    
    contClick++;
    
    if(contClick>=limit){
        botao.style.background="red";
        botao.innerHTML="Quebrei";
        quebrado = true;
    }
});

