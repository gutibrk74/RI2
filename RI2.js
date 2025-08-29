function telefone(ddd, número){
    this.ddd = ddd;
    this.getDdd = function(){
        return ddd;
    }
    this.setDdd = function(ddd){
        this.ddd = ddd;
    }
    this.número = número
    this.getNúmero = function(){
        return número;
    }
    this.setNúmero = function(número){
        this.número = número;
    }
    this.getTelefone = function(ddd, nu){
        return telefone;
    }
}
function endereco(Estado, Cidade, Rua, Numero){
    this.Endereco = Endereco;
    this.getEndereco = function(){
        return Endereco;
    }
    this.setEndereco = function(Endereco){
        this.Endereco = Endereco;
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
    this.telefone = new telefone(telefone);
    this.email = email;
    this.getEmail = function(){
        return email;
    }
    this.setEmail = function(email){
        this.email = email;
    }
    this.endereco = new endereco(endereco);
}

let telefone =  new telefone('11', '999999999')
let endereco = new Endereco('SP', 'Sao Paulo', 'Av.Paulista', '987')
let cliente = new cliente('Carlos Conrado Heinz', telefone, 'carlos.conrado@app.co', endereco)

console.log(cliente.descriçao)
