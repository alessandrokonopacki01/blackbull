// CARDÁPIO DEMONSTRATIVO

const produtos = [
    {
        nome: "Espetinho bovino",
        descricao: "Carne bovina preparada na brasa.",
        preco: 15.00,
        categoria: "espetinhos"
    },
    {
        nome: "Espetinho de frango",
        descricao: "Frango temperado e assado na brasa.",
        preco: 12.00,
        categoria: "espetinhos"
    },
    {
        nome: "Espetinho de linguiça",
        descricao: "Linguiça assada na churrasqueira.",
        preco: 12.00,
        categoria: "espetinhos"
    },
    {
        nome: "Queijo coalho",
        descricao: "Queijo dourado na brasa.",
        preco: 10.00,
        categoria: "espetinhos"
    },
    {
        nome: "Batata frita",
        descricao: "Porção de batatas crocantes.",
        preco: 25.00,
        categoria: "porcoes"
    },
    {
        nome: "Mandioca frita",
        descricao: "Porção de mandioca crocante.",
        preco: 22.00,
        categoria: "porcoes"
    },
    {
        nome: "Refrigerante",
        descricao: "Consulte os sabores disponíveis.",
        preco: 6.00,
        categoria: "bebidas"
    },
    {
        nome: "Cerveja",
        descricao: "Consulte as marcas disponíveis.",
        preco: 10.00,
        categoria: "bebidas"
    },
    {
        nome: "Combo Black Bull",
        descricao: "Seleção de espetinhos e acompanhamentos.",
        preco: 59.90,
        categoria: "combos"
    }
];

const listaCardapio =
    document.getElementById("listaCardapio");

const formatarPreco = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function mostrarCardapio(categoria = "todos") {

    listaCardapio.replaceChildren();

    const filtrados = produtos.filter(produto =>
        categoria === "todos" ||
        produto.categoria === categoria
    );

    filtrados.forEach(produto => {

        const card = document.createElement("article");
        card.className = "produto";

        const informacoes = document.createElement("div");

        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        const descricao = document.createElement("p");
        descricao.textContent = produto.descricao;

        const preco = document.createElement("span");
        preco.className = "preco";
        preco.textContent = formatarPreco.format(produto.preco);

        informacoes.append(nome, descricao);
        card.append(informacoes, preco);

        listaCardapio.append(card);

    });

}

document.querySelectorAll(".categoria").forEach(botao => {

    botao.addEventListener("click", () => {

        document.querySelectorAll(".categoria").forEach(item => {
            item.classList.remove("ativa");
            item.setAttribute("aria-pressed", "false");
        });

        botao.classList.add("ativa");
        botao.setAttribute("aria-pressed", "true");

        mostrarCardapio(botao.dataset.categoria);

    });

});

mostrarCardapio();


// RESERVAS

const form = document.getElementById("formReserva");
const campoData = document.getElementById("data");
const campoHorario = document.getElementById("horario");
const statusReserva = document.getElementById("statusReserva");
const resumoReserva = document.getElementById("resumoReserva");
const mensagemReserva = document.getElementById("mensagemReserva");


// Impedir datas anteriores ao dia atual

const hoje = new Date();

const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");

campoData.min = `${ano}-${mes}-${dia}`;

campoData.addEventListener("change", function () {

    campoData.setCustomValidity("");

    if (!this.value) return;

    const dataSelecionada =
        new Date(this.value + "T12:00:00");

    const diaSemana = dataSelecionada.getDay();

    if (diaSemana === 0 || diaSemana === 6) {

        campoData.setCustomValidity(
            "O estabelecimento funciona de segunda a sexta-feira."
        );

        campoData.reportValidity();

    }

});


// Horários disponíveis para solicitar reservas

for (let hora = 18; hora <= 21; hora++) {

    for (let minuto of ["00", "30"]) {

        const horario = `${hora}:${minuto}`;

        const option = document.createElement("option");
        option.value = horario;
        option.textContent = horario;

        campoHorario.appendChild(option);

    }

}


// Limpar a solicitação anterior ao editar os dados

form.addEventListener("input", function (evento) {

    if (evento.target === mensagemReserva) return;

    resumoReserva.hidden = true;
    statusReserva.textContent = "";

});


// Gerar solicitação de reserva

form.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const data = campoData.value;
    const horario = campoHorario.value;
    const pessoas = document.getElementById("pessoas").value;
    const observacoes =
        document.getElementById("observacoes").value.trim();

    const telefoneLimpo = telefone.replace(/\D/g, "");

    if (!nome || telefoneLimpo.length < 10 ||
        telefoneLimpo.length > 13) {

        statusReserva.textContent =
            "Informe um nome e um telefone válido.";

        return;

    }

    const dataHora = new Date(data + "T" + horario);

    if (dataHora <= new Date()) {

        statusReserva.textContent =
            "Escolha uma data e horário futuros.";

        return;

    }

    const dataFormatada = data.split("-").reverse().join("/");

    mensagemReserva.value =
        "Olá, Black Bull! Gostaria de solicitar uma reserva.\n\n" +
        "Nome: " + nome + "\n" +
        "WhatsApp: " + telefone + "\n" +
        "Data: " + dataFormatada + "\n" +
        "Horário: " + horario + "\n" +
        "Pessoas: " + pessoas + "\n" +
        "Observações: " + (observacoes || "Nenhuma") + "\n\n" +
        "Aguardo a confirmação. Obrigado!";

    resumoReserva.hidden = false;

    statusReserva.textContent =
        "Solicitação preparada! Copie a mensagem e envie pelo WhatsApp.";

});


// Copiar a mensagem da reserva

document.getElementById("copiarReserva")
    .addEventListener("click", async function () {

        try {

            await navigator.clipboard.writeText(
                mensagemReserva.value
            );

            statusReserva.textContent =
                "Mensagem copiada! Abra o WhatsApp e cole a mensagem.";

        } catch (erro) {

            mensagemReserva.focus();
            mensagemReserva.select();

            statusReserva.textContent =
                "Selecione e copie manualmente a mensagem.";

        }

    });