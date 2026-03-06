class Hero {
    constructor(nome, idade, tipo){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atack(){
     let ataque;
        if(this.tipo === "guerreiro"){ 
            ataque = "espada"
        }else if(this.tipo === "mago"){ 
            ataque = "magia"
        }else if(this.tipo === "ninja"){ 
            ataque = "shuriken"
        }else if(this.tipo === "monge"){ 
            ataque = "artes marciais"
        }
        console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }
}

let heroiMago = new Hero("Lucas", 25, "mago");
let heroiGuerreiro = new Hero("Pedro", 25, "guerreiro");
let heroiNinja = new Hero("Maria", 25, "ninja");
let heroiMonge = new Hero("João", 25, "monge");

heroiMago.atack()
heroiGuerreiro.atack()
heroiNinja.atack()
heroiMonge.atack()