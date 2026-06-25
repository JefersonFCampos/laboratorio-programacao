let carro = {
    portas: 4,
    rodas: 4,
    marca: "Um carro",
    avenda: true
};

for (let detalhes in carro){
    console.log(detalhes+ ":" +carro[detalhes]);
}
