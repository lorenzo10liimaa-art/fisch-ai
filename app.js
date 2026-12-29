const form = document.querySelector("#ask-form");
const input = document.querySelector("#question");
const chat = document.querySelector("#chat");

function addMessage(text, who) {
  const article = document.createElement("article");
  article.className = `message ${who}`;
  const label = document.createElement("b");
  label.textContent = who === "user" ? "Você" : "Fisch AI";
  const p = document.createElement("p");
  p.textContent = text;
  article.append(label, p);
  chat.append(article);
  article.scrollIntoView({behavior:"smooth", block:"end"});
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) return;
  addMessage(question, "user");
  input.value = "";
  addMessage(
    "Recebi sua pergunta! A conexão com o modelo de IA ainda não foi ativada nesta versão. O próximo passo é ligar um serviço de IA por um servidor seguro e adicionar fontes confiáveis de Fisch — sem colocar chaves secretas dentro do aplicativo.",
    "bot"
  );
});
