//Criação de Objetos
let livro = new Object();
livro.titulo = "A bela adormecida";
livro.autor = "Neil Gaimar";
livro.editora = "Rocco Jovens Leitores";
livro.anoPublicacao = 2015; 
livro.edicao = "1º";
livro.paginas = "72";
livro.preco = "R$ 30,00"
livro.frete = function(cepOrigem, cepDestino, peso){
    var valorFrete = " ";
    //script do calculo do frete
    return valorFrete;
}
livro.capitulo1 = "Era o reino mais próximo";
livro.capitulo2 = "A rainha acordou cedo";
livro.capitulo3 = "Os três anões emergiram";
livro.capitulo4 = "-Dormindo? - perguntou a rainha";
livro.capitulo5 = "Ela cavalgou um dia inteiro";
livro.capitulo6 = "O castelo na Floresta Acaire";

var nomeAutor = livro.autor;
var nomeEditora = livro.editora;
alert("Autor: " +nomeAutor+ "\nEditora: " +nomeEditora);