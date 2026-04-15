const ref = db.ref("categoria");

$("#salvar2").click(function() {

    let nome2 = $("#nome2").val();
    let informacoes = $("#informacoes").val();

    if  (nome2 === "" || informacoes === ""){
        alert('Preencha todos os campos');
        return;
    }

    ref.push({nome2, informacoes});
    limpar ();
});

function limpar() {
    $("#nome2").val("");
    $("#informacoes").val("");
    $("#nome2").focus();
}