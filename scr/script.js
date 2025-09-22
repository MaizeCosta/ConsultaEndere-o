let cepInput = document.getElementById("cep");
let butao = document.getElementsByTagName("button")[0];
let respostaInvalida = document.getElementById("respostaInvalida");
let logra = document.getElementById("logra");
let bairro = document.getElementById("bairro");
let loca = document.getElementById("loca");
let estado = document.getElementById("estado");

butao.addEventListener("click", ()=>{
    let cep = cepInput.value;
    
    if(cep ==""){
        logra.innerText = "";
        bairro.innerText = "";
        loca.innerText = "";
        estado.innerText = "";

        respostaInvalida.innerText = "Informe um CEP";
    }
    else if(cep.length != 8){
        logra.innerText = "";
        bairro.innerText = "";
        loca.innerText = "";
        estado.innerText = "";

        respostaInvalida.innerText = "CEP incompleto, digite 8 digitos";
    } else{
        respostaInvalida.innerText = ""
        getEndereco(cep);
    }
})

    
async function getEndereco(cep) {
    const URL = `https://viacep.com.br/ws/${cep}/json/`;
        
    const response = await fetch(URL);
    const data = await response.json();
    console.log(data)

    logra.innerText = data.logradouro;
    bairro.innerText = data.bairro;
    loca.innerText = data.localidade;
    estado.innerText = data.estado;
}
