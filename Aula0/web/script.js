let paragrafo = document.querySelector("#para1");

paragrafo.addEventListener("click", trocaTexto);
paragrafo.addEventListener("mouseover", showRed);
paragrafo.addEventListener("mouseout", showYellow);


function trocaTexto(){
    paragrafo.innerHTML="ttt";
    paragrafo.style.background="green"
};

function showRed(){
    paragrafo.style.background="red"
};

function showYellow(){
    paragrafo.style.background="yellow"
};