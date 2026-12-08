// Loot Box de Cachorros – complete os passos marcados com TODO.
// Teste no navegador com o console aberto (F12).

const URL_API = "https://dog.ceo/api/breeds/image/random";

// Elementos da tela (já prontos)
const carta = document.querySelector("#carta");
const foto = document.querySelector("#foto");
const raca = document.querySelector("#raca");
const raridade = document.querySelector("#raridade");
const mensagem = document.querySelector("#mensagem");
const botao = document.querySelector("#botao");

// TODO 1: buscar um cachorro na API e retornar a URL da imagem.
// - use fetch com await e um tempo limite: { signal: AbortSignal.timeout(8000) }
// - se resposta.ok for falso, lance um erro (throw new Error(...))
// - converta com await resposta.json()
// - se status não for "success", lance um erro
// - retorne o campo que contém a URL da imagem
async function buscarCachorro() 
{
  const response = await fetch("https://dog.ceo/api/breeds/image/random");

  const data = await response.json();

  console.log(data);

  if (data.status ==="success"){
     console.log(data.message);
      return data.message;
    }
    else
    {
        throw new Error(`Response status: ${response.status}`);
    }
}
   

// TODO 2: descobrir a raça a partir da URL da imagem.
// Exemplo: https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg
// Resultado esperado: "hound (afghan)"; sem variação, só o nome: "pug"
// Dica: use split("/") e split("-")
function extrairRaca(url) 
{
  const pedacoUrl = url.split("/")
   console.log(pedacoUrl);
  const nomeComTraco = pedacoUrl[4];
  console.log(nomeComTraco);

  const pedacosRaca = nomeComTraco.split("-");

  if (pedacosRaca.length === 2) {
    const raca = pedacosRaca[0];
    const variacao = pedacosRaca[1];
    console.log(raca + " (" + variacao + ")");
    return raca + " (" + variacao + ")";
  } else {
    return pedacosRaca[0];
  }
}

// TODO 3: sortear a raridade com estas chances:
// comum 70% | raro 20% | épico 8% | lendário 2%
// Dica: Math.random() gera um número entre 0 e 1.
// Retorne um objeto, por exemplo: { classe: "epico", nome: "Épico" }
// As classes do CSS são: comum, raro, epico, lendario
function sortearRaridade() 
{
  const numero = Math.random();
  if (numero < 0.70) {
    return {classe: "comum", nome: "Comum"};
  } else if (numero < 0.90) {
    return { classe: "raro", nome: "Raro"};
  } else if (numero < 0.98) {
    return { classe : "epico", nome: "Epico"}
  } else {
    return { classe: "lendario", nome: "Lendário"};
  }

}

// Já pronta: espera a imagem carregar antes de revelar a carta
function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    foto.onload = resolve;
    foto.onerror = () => reject(new Error("A imagem não carregou."));
    foto.src = url;
  });
}

// TODO 4: juntar tudo.
async function abrirPacote() {
  // a) desabilite o botão, coloque na carta as classes "carta fechada abrindo"
  //    (carta.className) e mostre "Abrindo..." na mensagem
    botao.disabled = true;
    carta.className = "carta fechada abrindo";
    mensagem.textContent = "Abrindo...";
  // b) busque o cachorro e espere a imagem carregar (carregarImagem)
    try{
      const urlFoto = await buscarCachorro();
      console.log("Url: "+urlFoto);
      await carregarImagem(urlFoto);
   
  // c) preencha raça, raridade e o atributo alt da foto
      const racaExtraida = extrairRaca(urlFoto);
      const raridadeSorteada = sortearRaridade();
      console.log("raridade: " + raridadeSorteada);

      foto.src = urlFoto
      foto.alt = "Foto de um cachorro de raça" + racaExtraida;
      raca.textContent = racaExtraida;
      raridade.textContent = raridadeSorteada.nome;

  // d) revele a carta: carta.className = "carta revelada " + classe da raridade
      carta.className = "carta revelada " + raridadeSorteada.classe;
      mensagem.textContent="";

    }catch {
      mensagem.textContent = "Não foi possivel abrir o pacote! Tente novamente!"
      carta.className = "carta fechada"

    } finally{
      botao.disabled = false;
    }


  // TODO 5: envolva b, c e d em try/catch/finally.
  // - no catch: mensagem clara para o usuário e carta fechada
  // - no finally: reabilite o botão
}

botao.addEventListener("click", abrirPacote);
