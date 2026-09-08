/* Funções JavaScript exigidas na Fase 2 */

// Atualiza a data e a hora da página a cada segundo.
function atualizarRelogio() {
    const agora = new Date();
    document.getElementById("relogio").textContent =
        agora.toLocaleDateString("pt-BR") + " " + agora.toLocaleTimeString("pt-BR");
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);

// Impede o agendamento sem a escolha de pelo menos um serviço.
const formulario = document.getElementById("formAgendamento");
const dataAgendamento = document.getElementById("data");
dataAgendamento.min = new Date().toISOString().split("T")[0];

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const servicos = document.querySelectorAll('input[name="servico"]:checked');
    const erroServico = document.getElementById("erroServico");

    if (servicos.length === 0) {
        erroServico.textContent = "Escolha banho, tosa ou os dois serviços.";
        return;
    }

    erroServico.textContent = "";
    document.getElementById("mensagem").textContent = "Agendamento enviado com sucesso!";
    formulario.reset();
});
