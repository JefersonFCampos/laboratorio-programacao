//exemplo
const carro = {
    marca: "Marca",
    preco: 0
};

const honda = carro;
honda.marca = "Honda";
honda.preco = 244000;

const nissan = carro;
honda.marca = "Nissan";
honda.preco = 120000;

//exemplo sem parametro
function Carro() {
    this.marca = "Marca";
    this.preco = 0;
}

const honda = new Carro();
honda.marca = "Honda";
honda.preco = 244000;

const nissan = new Carro();
honda.marca = "Nissan";
honda.preco = 120000;

//exemplo com parametros
function Carro(marca, preco){
    this.marca = "Marca",
    this.preco = 0
}

const honda = new Carro("Honda", 244000);
const nissan = new Carro("Nissan", 120000)