const ref = db.ref("fornecedores");

$("#salvar2").click(function() {

    let nome = $("#nome").val();
    let email = $("#email").val();
    let cnpj = $("#cnpj").val();
    let estado = $("#estado").val();

    if  (nome === "" || email === "" || cnpj === "" || estado === ""){
        alert('Preencha todos os campos');
        return;
    }

    ref.push({nome, email, cnpj, estado});
    limpar ();
});

function limpar() {
    $("#nome").val("");
    $("#email").val("");
    $("#cnpj").val("");
    $("#estado").val("");
    
}


