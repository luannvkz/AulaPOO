class Produto {
constructor(nome, preco, descricao){
this.nome = nome;
this.preco = preco;
this.descricao = descricao;
}
exibir(){
console.log(`Nome: ${this.nome}`);
console.log(`Preço: R$${this.preco}`);
console.log(`Descrição: ${this.descricao}`);
}
}
var produto1 = new Produto("Notebook", 2600, "Notebook para uso pessoal");
produto1.exibir();