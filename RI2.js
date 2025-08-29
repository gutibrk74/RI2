function Telefone(ddd, numero){
    this.ddd = ddd;
    this.getDdd = function(){
        return ddd;
    }
    this.setDdd = function(ddd){
        this.ddd = ddd;
    }
    this.numero = numero
    this.getNumero = function(){
        return numero;
    }
    this.setNumero = function(numero){
        this.numero = numero;
    }
    this.getTelefone = function(){
        return `${ddd} ${numero}`;
    }
}
function Endereco(Estado, Cidade, Rua, Numero){
    this.Estado = Estado;
    this.getEstado = function(){
        return Estado;
    }
    this.setEstado = function(Estado){
        this.Estado = Estado;
    }
    this.Cidade = Cidade;
    this.getCidade = function(){
        return Cidade;
    }
    this.setCidade = function(Cidade){
        this.Cidade = Cidade;
    }
    this.Rua = Rua;
    this.getRua = function(){
        return Rua;
    }
    this.setRua = function(Rua){
        this.Rua = Rua;
    }
    this.Numero = this.Numero;
    this.getNumero = function(){
        return Numero;
    }
    this.setNumero = function(Numero){
        this.Numero = Numero;
    }
}
function cliente(Descriçao, telefone, email, endereco){
    this.Descriçao = Descriçao;
    this.getDescriçao = function(){
        return Descriçao;
    }
    this.setDescriçao = function(Descriçao){
        this.Descriçao = Descriçao;
    }
    this.Telefone = new Telefone(telefone);

    this.email = email;
    this.getEmail = function(){
        return email;
    }
    this.setEmail = function(email){
        this.email = email;
    }
    this.Endereco = new Endereco(endereco);

    this.getCliente = function(){
        resp = `_________________________
        Informações do cliente:
        ${Descriçao}
        __________________________________
        __________________________________
        Telefone:
        DDD: ${Telefone.getDDD()}
        Número: ${Telefone.getnumero()}
        __________________________________
        Endereço:
        Rua: ${Endereco.getRua()}
        Número: ${Endereco.getNumero()}
        Cidade: ${Endereco.getCidade()}
        Estado: ${Endereco.getEstado()}
        ___________________________________
        `

            return resp
    }
}

function ordenaCliente(cliente_lista){
    lista_nome = []
    lista_telefone = []
    for (let i = 0; i < cliente_lista.length; i++){
        lista_nome.push(cliente_lista[i].getDescriçao())
    }

    return lista_nome.sort()
}

let telefone =  new Telefone('11', '999999999')
let endereco = new Endereco('SP', 'Sao Paulo', 'Av.Paulista', '987')
let Cliente = new cliente('Carlos Conrado Heinz', telefone, 'carlos.conrado@app.co', endereco)

let telefone2 = new Telefone("12", "99999999");
let endereço2 = new Endereco("SP", "São Paulo", "Av. Paulista", "987")
let Cliente2 = new cliente("Jose", telefone2, "jose@gmail.com", endereço2)

let telefone3 = new Telefone("13", "99999999");
let endereço3 = new Endereco("SP", "São Paulo", "Av. Paulista", "987")
let Cliente3 = new cliente("Antonio", telefone3, "Antonio@gmail.com", endereço3)

let clientes = [
    Cliente,
    Cliente2,
    Cliente3
]

console.log(cliente.descriçao)

cliente_lista =[Cliente, Cliente2, Cliente3]
console.log(ordenaCliente(cliente_lista))
