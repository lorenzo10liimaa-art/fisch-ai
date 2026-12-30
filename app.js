
const form = document.querySelector("#ask-form");
const input = document.querySelector("#question");
const chat = document.querySelector("#chat");

let rods = [];

async function carregarVaras() {
  try {
    const resposta = await fetch("./rods_completo.json");
    if (!resposta.ok) throw new Error("Falha ao carregar");
    rods = await resposta.json();
    addMessage(
      `Catálogo carregado! Encontrei ${rods.length} registros de varas.`,
      "bot"
    );
  } catch (erro) {
    addMessage(
      "Não consegui carregar o catálogo de varas. Verifique o arquivo rods_completo.json.",
      "bot"
    );
  }
}

function addMessage(text, who) {
  const article = document.createElement("article");
  article.className = `message ${who}`;
  const label = document.createElement("b");
  label.textContent = who === "user" ? "Você" : "Fisch AI";
  const p = document.createElement("p");
  p.textContent = text;
  article.append(label, p);
  chat.append(article);
  article.scrollIntoView({ behavior: "smooth", block: "end" });
}

function responder(pergunta) {
  const busca = pergunta.toLowerCase();

  const encontradas = rods.filter(rod =>
    rod.nome && busca.includes(rod.nome.toLowerCase())
  );

  if (encontradas.length > 0) {
    return encontradas.map(rod => {
      return [
        `🎣 ${rod.nome}`,
        `Descrição: ${rod.descricao || "Não informada"}`,
        `Preço: ${rod.preco ?? "Não cadastrado"}`,
        `Local: ${rod.local ?? "Não cadastrado"}`,
        `Sorte: ${rod.luck ?? "Não cadastrada"}`,
        `Controle: ${rod.control ?? "Não cadastrado"}`,
        `Resistência: ${rod.resilience ?? "Não cadastrada"}`,
        `Peso máximo: ${rod.max_kg ?? "Não cadastrado"}`,
        `Fonte: ${rod.fonte || "Não informada"}`
      ].join("\n");
    }).join("\n\n");
  }

  if (busca.includes("quantas varas") || busca.includes("lista de varas")) {
    return `O catálogo possui ${rods.length} registros de varas.`;
  }

  return "Ainda não encontrei essa informação no meu catálogo. Tente escrever o nome exato de uma vara.";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) return;

  addMessage(question, "user");
  input.value = "";

  if (rods.length === 0) {
    addMessage("O catálogo ainda está carregando ou não foi encontrado.", "bot");
    return;
  }

  addMessage(responder(question), "bot");
});

carregarVaras();

