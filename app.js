const categories = [
 {id:"all",name:"🌟 Todas"},{id:"welcome",name:"👋 Boas-vindas"},{id:"gift",name:"🎁 Presentes"},{id:"likes",name:"❤️ Curtidas"},{id:"follow",name:"➕ Seguidores"},{id:"chat",name:"💬 Comentários"},{id:"fun",name:"😂 Humor"},{id:"game",name:"🎮 Games"},{id:"support",name:"🤝 Apoio"},{id:"goodbye",name:"🌙 Despedidas"}
];
const messages = [
["welcome","👋 Recepção","Seja muito bem-vindo(a)! Fique à vontade e aproveite a live com a gente! ✨"],
["welcome","👋 Recepção","Olha quem chegou! Que bom ter você por aqui. Sinta-se em casa! 🫂💜"],
["welcome","👋 Recepção","Bem-vindo(a) à nossa transmissão! Sua presença já deixa o ambiente mais especial. 😎"],
["welcome","👋 Recepção","Chegue mais, fique à vontade e participe quando quiser! A casa é nossa! 🏡✨"],
["welcome","👋 Recepção","Mais uma presença chegando para somar! Seja muito bem-vindo(a)! 🚀"],
["welcome","👋 Recepção","Olááá! Obrigado por aparecer. Espero que curta o conteúdo! 😊"],
["welcome","👋 Recepção","A live está aberta e a energia também! Seja bem-vindo(a)! 🔥"],
["welcome","👋 Recepção","Que alegria receber você por aqui! Aproveite cada momento. 🌟"],
["gift","🎁 Presentes","Muito obrigado pelo presente e pelo carinho! Você fortaleceu demais a live. 🫂💎"],
["gift","🎁 Presentes","Olha só esse carinho chegando! Gratidão pelo presente! 😎💜"],
["gift","🎁 Presentes","Recebido com muito carinho! Obrigado por contribuir e participar! 🎁✨"],
["gift","🎁 Presentes","Você chegou chegando! Muito obrigado pelo presente e pela consideração! 🚀"],
["gift","🎁 Presentes","Meu agradecimento de coração pelo mimo! Sua generosidade alegra a transmissão. ❤️"],
["gift","🎁 Presentes","Presente recebido, carinho reconhecido! Muito obrigado mesmo! 🙏🎁"],
["gift","🎁 Presentes","Que surpresa boa! Obrigado por esse gesto tão gentil. 🥹💜"],
["gift","🎁 Presentes","Valeu demais pelo presente! Que sua gentileza volte em dobro! ✨"],
["gift","🎁 Presentes","Aí sim! Obrigado por fortalecer a live. Você é parte dessa energia! 🔥"],
["gift","🎁 Presentes","Não passou despercebido! Muito obrigado por lembrar da gente. 🫂"],
["likes","❤️ Curtidas","Obrigado pelas curtidas! Cada toque ajuda a movimentar a live. ❤️"],
["likes","❤️ Curtidas","Essa chuva de curtidas está bonita! Gratidão pela força! 🌧️❤️"],
["likes","❤️ Curtidas","Valeu por deixar seu carinho nas curtidas! Vocês são incríveis! ✨"],
["likes","❤️ Curtidas","Curtida por curtida, vamos construindo essa energia juntos! 🤝"],
["likes","❤️ Curtidas","Muito obrigado por apoiar o conteúdo! Seu gesto faz diferença. 💜"],
["likes","❤️ Curtidas","A galera está animada hoje! Obrigado por cada curtida! 🔥"],
["follow","➕ Seguidores","Muito obrigado por seguir! Seja bem-vindo(a) à nossa comunidade! 💜"],
["follow","➕ Seguidores","Novo seguidor na área! Que bom ter você com a gente. 🚀"],
["follow","➕ Seguidores","Obrigado por acompanhar o perfil! Espero que goste dos próximos conteúdos. ✨"],
["follow","➕ Seguidores","Mais uma pessoa chegando para somar! Seja muito bem-vindo(a)! 🤝"],
["follow","➕ Seguidores","Valeu pelo follow! Fique à vontade para voltar sempre. 😎"],
["follow","➕ Seguidores","Obrigado por fortalecer nossa caminhada! É ótimo ter você por aqui. 🫂"],
["chat","💬 Comentários","Boa! Gostei do seu comentário. Obrigado por participar! 😄"],
["chat","💬 Comentários","Ótimo ponto! É muito bom ver vocês interagindo por aqui. 👀"],
["chat","💬 Comentários","Sua mensagem foi vista! Obrigado por movimentar o chat. 💬✨"],
["chat","💬 Comentários","Pode falar! O chat está aberto para trocar ideias com respeito. 🤝"],
["chat","💬 Comentários","Essa eu não esperava! 😂 Obrigado por compartilhar com a gente."],
["chat","💬 Comentários","Boa observação! A participação de vocês deixa tudo mais interessante. 🧠"],
["chat","💬 Comentários","Estamos juntos! Obrigado por não ficar só olhando e participar também. 😎"],
["chat","💬 Comentários","Comentário anotado! Vamos nessa, pessoal! 📝🔥"],
["fun","😂 Humor","Calma, meu povo! A emoção está liberada, mas o coração precisa acompanhar! 😂"],
["fun","😂 Humor","Eu vi isso? 👀 Acho que meus olhos precisam de replay! 🤣"],
["fun","😂 Humor","Aqui a resenha é gratuita e a diversão é por conta de vocês! 😂✨"],
["fun","😂 Humor","O chat hoje está trabalhando mais que eu! 🤣👏"],
["fun","😂 Humor","Segura essa informação porque nem o roteiro esperava! 🤡"],
["fun","😂 Humor","Eu tentando manter a postura e vocês dificultando. 😂"],
["fun","😂 Humor","Acontece cada coisa nessa live que só vendo! 👀🤣"],
["fun","😂 Humor","Não prometo perfeição, mas entretenimento a gente tenta entregar! 😎"],
["game","🎮 Games","Boa jogada! Essa merece respeito! 🎮👏"],
["game","🎮 Games","A partida está ficando interessante! Quem arrisca o próximo movimento? 👀"],
["game","🎮 Games","GG! Valeu por acompanhar essa rodada! 🏆"],
["game","🎮 Games","Concentração ativada! Agora é foco no objetivo. 🎯"],
["game","🎮 Games","Essa foi por pouco! Bora tentar de novo. 😅🎮"],
["game","🎮 Games","Jogadores na área, vamos movimentar essa partida! 🔥"],
["game","🎮 Games","Estratégia, paciência e um pouquinho de sorte! 🍀"],
["game","🎮 Games","Quem está jogando junto? Deixa sua presença no chat! 🎮"],
["support","🤝 Apoio","Obrigado por estar aqui e apoiar o projeto. Cada presença conta! 🫂"],
["support","🤝 Apoio","Sua companhia já é uma grande contribuição. Gratidão! 💜"],
["support","🤝 Apoio","Seguimos construindo aos poucos, com respeito e boas energias. 🚀"],
["support","🤝 Apoio","Obrigado por acreditar no conteúdo e fazer parte dessa caminhada! ✨"],
["support","🤝 Apoio","O apoio de vocês dá ainda mais motivação para continuar. 🙏"],
["support","🤝 Apoio","Nem sempre é sobre números; é sobre as pessoas que chegam e ficam. ❤️"],
["support","🤝 Apoio","Que bom dividir esse momento com vocês! Obrigado pela parceria. 🤝"],
["support","🤝 Apoio","Toda interação é bem-vinda. Obrigado por somar com a gente! 🌟"],
["goodbye","🌙 Despedida","Obrigado pela companhia! Foi muito bom ter você por aqui. Até a próxima! 👋"],
["goodbye","🌙 Despedida","Valeu por participar! Cuide-se e tenha um excelente dia/noite! 🫂"],
["goodbye","🌙 Despedida","Até mais, pessoal! Obrigado por cada momento compartilhado. 💜"],
["goodbye","🌙 Despedida","Quem está saindo, muito obrigado pela presença. Volte sempre! ✨"],
["goodbye","🌙 Despedida","Encerrando por aqui com gratidão. Um abraço em todos! 🤝"],
["goodbye","🌙 Despedida","Boa noite e bons sonhos! Obrigado por fazer parte da live. 🌙"],
["goodbye","🌙 Despedida","Até a próxima transmissão! A gente se encontra por aqui. 🚀"],
['welcome','👋 Recepção','Chegou mais alguém para deixar a live ainda melhor! Seja bem-vindo(a)! 🌟','natural'],
['welcome','👋 Recepção','Olá! Que bom encontrar você por aqui. Aproveite a transmissão! 😊','discreet'],
['welcome','👋 Recepção','A porta está aberta e o chat também! Entre, fique à vontade! 🚪💬','fun'],
['welcome','👋 Recepção','Sua presença é muito bem-vinda. Obrigado por escolher passar um tempo aqui! 💜','elegant'],
['welcome','👋 Recepção','Mais uma companhia para essa jornada. Que bom ter você aqui! ✨','elegant'],
['gift','🎁 Presentes','Que gesto especial! Receba meu muito obrigado pelo presente. 💎','elegant'],
['gift','🎁 Presentes','Você não brinca em serviço, hein? 😂 Muito obrigado pelo presente!','fun'],
['gift','🎁 Presentes','Obrigado por esse carinho! Sua contribuição foi recebida com muita gratidão. 🙏','discreet'],
['gift','🎁 Presentes','Presente na tela e gratidão por aqui! Valeu demais! 🎁','fun'],
['gift','🎁 Presentes','Não é só o presente, é o carinho por trás dele. Muito obrigado! 💜','elegant'],
['gift','🎁 Presentes','Você chegou distribuindo alegria! Obrigado pelo presente! 😄','fun'],
['gift','🎁 Presentes','Agradeço de verdade pelo presente. É muito bom contar com sua participação! 🫂','natural'],
['likes','❤️ Curtidas','Obrigado por fortalecer a transmissão com suas curtidas! ❤️','natural'],
['likes','❤️ Curtidas','Cada curtida ajuda a espalhar a live. Valeu pela força! 🚀','natural'],
['likes','❤️ Curtidas','O contador está subindo e a gratidão também! 😂❤️','fun'],
['likes','❤️ Curtidas','Agradeço pelo apoio e pelo carinho de cada curtida. 🙏','discreet'],
['likes','❤️ Curtidas','Vocês estão deixando essa live brilhando! ✨','fun'],
['follow','➕ Seguidores','Obrigado por chegar junto e acompanhar o perfil! Seja bem-vindo(a)! 🤝','natural'],
['follow','➕ Seguidores','Novo follow, nova conexão! Valeu por fazer parte! 🚀','fun'],
['follow','➕ Seguidores','Agradeço por escolher acompanhar meu conteúdo. Até a próxima! ✨','elegant'],
['follow','➕ Seguidores','Que bom ter você nessa comunidade! Obrigado por seguir! 💜','discreet'],
['chat','💬 Comentários','Obrigado por dividir sua opinião com a gente! 💬','elegant'],
['chat','💬 Comentários','Boa conversa começa com participação. Valeu por comentar! 🤝','natural'],
['chat','💬 Comentários','Esse comentário merece destaque! 😂👏','fun'],
['chat','💬 Comentários','Entendi seu ponto! Obrigado por trazer essa ideia para o chat. 🧠','discreet'],
['chat','💬 Comentários','Pode mandar sua pergunta! Vamos trocar uma ideia. 😊','natural'],
['chat','💬 Comentários','O chat entregando conteúdo melhor que muito programa por aí! 🤣','fun'],
['fun','😂 Humor','Eu tinha um plano... aí o chat apareceu. 😂','fun'],
['fun','😂 Humor','A expectativa estava alta. A realidade veio de chinelo. 🤣','fun'],
['fun','😂 Humor','Alguém registra esse momento porque eu não vou explicar depois! 👀','fun'],
['fun','😂 Humor','Hoje o improviso está no comando! 😎','fun'],
['fun','😂 Humor','O nível da resenha subiu e eu nem estava preparado. 😂🔥','fun'],
['game','🎮 Games','Boa leitura de jogo! Essa decisão foi importante. 🎯','natural'],
['game','🎮 Games','A partida ainda não acabou. Vamos manter a estratégia! 💪','natural'],
['game','🎮 Games','Quem está acompanhando, qual seria sua próxima jogada? 👀','natural'],
['game','🎮 Games','Esse momento pediu replay em câmera lenta! 😂🎮','fun'],
['game','🎮 Games','Vitória ou aprendizado: seguimos para a próxima rodada! 🏆','elegant'],
['support','🤝 Apoio','Obrigado por apoiar de maneira tão gentil. Sua presença é valorizada! 💜','elegant'],
['support','🤝 Apoio','Cada pessoa que acompanha ajuda este espaço a continuar crescendo. 🙏','discreet'],
['support','🤝 Apoio','Seguimos no nosso ritmo, aprendendo e melhorando a cada live! 🚀','natural'],
['support','🤝 Apoio','É uma alegria dividir esse espaço com pessoas tão participativas. 🫂','elegant'],
['support','🤝 Apoio','Obrigado por estar junto, mesmo nos momentos mais tranquilos da transmissão. ❤️','discreet'],
['goodbye','🌙 Despedida','Obrigado por passar um tempo conosco. Espero encontrar você novamente! 👋','elegant'],
['goodbye','🌙 Despedida','Vai com Deus e tenha um caminho tranquilo. Até a próxima! 🙏','discreet'],
['goodbye','🌙 Despedida','Foi bom ter você por aqui! Até logo, pessoal! 😎','natural'],
['goodbye','🌙 Despedida','A transmissão termina, mas a gratidão continua. Obrigado! 💜','elegant'],
['goodbye','🌙 Despedida','Hora de descansar! Valeu pela companhia e até breve. 🌙','natural'],
['goodbye','🌙 Despedida','Não some, hein? A gente se encontra na próxima live! 😂','fun']
].map((m,i)=>({id:i,cat:m[0],tag:m[1],text:m[2],style:m[3]||'natural'}));

const emojiSets = {
"😀 Expressões":"😀 😃 😄 😁 😆 😅 😂 🤣 🥲 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😋 😛 😜 🤪 🤔 🫢 🫣 🤭 🫡 🤗 🫠 🥹 😎 🤓 🧐 🤨 😏 😒 🙄 😬 😮‍💨 🤥 😴 🥱 😪 😵‍💫 🤯 🥳 🥸 🤠",
"❤️ Corações":"❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 🩷 🩵 🩶 💔 ❤️‍🔥 ❤️‍🩹 💕 💞 💓 💗 💖 💘 💝 💟 ❣️ 💌",
"👏 Gestos":"👋 🤚 🖐️ ✋ 🖖 🫱 🫲 🫳 🫴 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🙏 💪 🫶 🫂",
"🔥 Reações":"🔥 ✨ ⭐ 🌟 💫 ⚡ 💥 💯 🎉 🎊 🥳 🏆 🥇 💎 🚀 🎯 👀 😱 😳 🤯 🙌 👏 💪 🍀 🌈"
};
let activeCat="all", activeEmoji=Object.keys(emojiSets)[0], currentRandom=null, lastRandom=-1;
let favorites=JSON.parse(localStorage.getItem("epx_favs")||"[]");
let history=JSON.parse(localStorage.getItem("epx_history")||"[]");
const $=s=>document.querySelector(s);
function save(){localStorage.setItem("epx_favs",JSON.stringify(favorites));localStorage.setItem("epx_history",JSON.stringify(history))}
function toast(msg="Copiado! 📋"){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1500)}
async function copyText(text){try{await navigator.clipboard.writeText(text)}catch(e){const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove()}history=[text,...history.filter(x=>x!==text)].slice(0,30);save();toast()}
function renderTabs(){$("#tabs").innerHTML=categories.map(c=>`<button class="tab ${activeCat===c.id?"active":""}" data-cat="${c.id}">${c.name}</button>`).join("");document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;renderTabs();renderMessages()})}
function renderMessages(){
 const q=$("#search").value.toLowerCase().trim(), mode=$("#sort").value;
 let tone=$("#tone")?.value||"all"; let list=messages.filter(m=>(activeCat==="all"||m.cat===activeCat)&&(!q||(m.text+" "+m.tag).toLowerCase().includes(q))&&(tone==="all"||m.style===tone));
 if(mode==="fav")list=list.filter(m=>favorites.includes(m.id));
 if(mode==="history")list=list.filter(m=>history.includes(m.text)).sort((a,b)=>history.indexOf(a.text)-history.indexOf(b.text));
 $("#listTitle").textContent=mode==="fav"?tr("favorites"):mode==="history"?tr("history"):(categories.find(c=>c.id===activeCat)?.name||tr("msgTitle"));
 $("#count").textContent=currentLanguage==="pt-BR"?`${list.length} mensagem(ns)`:currentLanguage==="en"?`${list.length} message(s)`:currentLanguage==="ja"?`${list.length} 件`:`${list.length} 条消息`;
 $("#messages").innerHTML=list.length?list.map(m=>`<article class="msg"><p>${m.text}</p><div class="msgfoot"><span class="tag">${m.tag}</span><div class="actions"><button class="iconbtn ${favorites.includes(m.id)?"fav":""}" data-fav="${m.id}" title="Favoritar">${favorites.includes(m.id)?"⭐":"☆"}</button><button class="primary small" data-copy="${m.id}">📋 Copiar</button></div></div></article>`).join(""):`<div class="empty">${tr("noResults")}</div>`;
 document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>copyText(messages.find(m=>m.id==b.dataset.copy).text));
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=Number(b.dataset.fav);favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];save();renderMessages()});
}
function drawRandom(){
 const selected=$("#surpriseCategory").value;
 const pool=messages.filter(m=>
  typeof m.text==="string" && m.text.trim().length>1 &&
  (selected==="all" || m.cat===selected)
 );
 if(!pool.length){
  currentRandom=null;
  $("#randomText").textContent=tr("randomEmpty");
  return;
 }
 let choices=pool.filter(m=>m.id!==lastRandom);
 if(!choices.length)choices=pool;
 currentRandom=choices[Math.floor(Math.random()*choices.length)];
 lastRandom=currentRandom.id;
 $("#randomText").textContent=currentRandom.text;
}
document.querySelectorAll(".mainTab").forEach(b=>b.onclick=()=>{
 document.querySelectorAll(".mainTab").forEach(x=>x.classList.toggle("active",x===b));
 document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===b.dataset.view));
});
$("#randomBtn").onclick=drawRandom;$("#randomCopy").onclick=()=>currentRandom?copyText(currentRandom.text):toast(tr("sortFirst"));
$("#search").addEventListener("input",renderMessages);$("#sort").onchange=renderMessages;$("#tone").onchange=renderMessages;
document.querySelectorAll(".quick").forEach(b=>b.onclick=()=>copyText(b.dataset.text));
function renderEmojiTabs(){$("#emojiTabs").innerHTML=Object.keys(emojiSets).map(k=>`<button class="tab ${activeEmoji===k?"active":""}" data-emojicat="${k}">${k}</button>`).join("");document.querySelectorAll("[data-emojicat]").forEach(b=>b.onclick=()=>{activeEmoji=b.dataset.emojicat;renderEmojiTabs();renderEmojis()})}
function renderEmojis(){$("#emojiGrid").innerHTML=emojiSets[activeEmoji].split(" ").map(e=>`<button class="emoji" title="Copiar ${e}">${e}</button>`).join("");document.querySelectorAll(".emoji").forEach(b=>b.onclick=()=>copyText(b.textContent))}

function revisePortugueseText(input){
 let text=input.replace(/\r\n?/g,"\n").replace(/[ \t]+/g," ");
 text=text.replace(/\s+([,.;!?])/g,"$1");
 text=text.replace(/([,;:!?])([^\s\n])/g,"$1 $2");
 text=text.replace(/\.{4,}/g,"...");
 text=text.replace(/([!?]){2,}/g,"$1");
 text=text.replace(/(^|[.!?]\s+)([a-záàâãéêíóôõúç])/g,(m,prefix,letter)=>prefix+letter.toLocaleUpperCase("pt-BR"));
 text=text.replace(/\bi\b/g,"eu");
 const common={
  "nao":"não","tambem":"também","voce":"você","voces":"vocês","esta":"está",
  "estao":"estão","sao":"são","entao":"então","ja":"já","ate":"até",
  "obrigadoa":"obrigado(a)","obrigadaa":"obrigada","obrigadoo":"obrigado",
  "ninguem":"ninguém","alguem":"alguém","ninguem":"ninguém","porque":"porque",
  "otimo":"ótimo","otima":"ótima","video":"vídeo","musica":"música",
  "familia":"família","vo":"vó","avo":"avó","coracao":"coração",
  "presenca":"presença","transmissao":"transmissão","participacao":"participação",
  "contribuicao":"contribuição","gracas":"graças","so":"só","tambem":"também",
  "divertido":"divertido","publico":"público","facil":"fácil","dificil":"difícil",
  "possivel":"possível","incrivel":"incrível","ja":"já","esta":"está"
 };
 text=text.replace(/\b[\p{L}]+\b/gu,word=>{
  const lower=word.toLocaleLowerCase("pt-BR");
  if(!Object.prototype.hasOwnProperty.call(common,lower))return word;
  const corrected=common[lower];
  return word===word.toLocaleUpperCase("pt-BR")?corrected.toLocaleUpperCase("pt-BR"):
   (word[0]===word[0].toLocaleUpperCase("pt-BR")?corrected[0].toLocaleUpperCase("pt-BR")+corrected.slice(1):corrected);
 });
 text=text.replace(/([.!?])\s*([^\s])/g,(m,punc,next)=>punc+" "+next);
 text=text.replace(/ {2,}/g," ").replace(/ *\n */g,"\n").trim();
 if(text && !/[.!?…]$/.test(text)) text+=".";
 return text;
}
$("#reviewText").onclick=()=>{
 const field=$("#manualText");
 if(!field.value.trim()){toast(tr("typeFirst"));return;}
 field.value=revisePortugueseText(field.value);
 $("#writerStatus").textContent="Revisão básica aplicada. Confira o resultado antes de enviar; expressões, concordância e contexto podem exigir ajustes manuais.";
 toast("Texto revisado! ✨");
};
$("#copyManual").onclick=()=>{
 const value=$("#manualText").value.trim();
 if(value)copyText(value);else toast(tr("emptyCopy"));
};
$("#clearManual").onclick=()=>{
 $("#manualText").value="";
 $("#writerStatus").textContent="Área limpa. Escreva uma nova mensagem quando quiser.";
};


const translations={
"pt-BR":{
 subtitle:"Tudo separado por abas e caminhos: mensagens, emojis e surpresa. ✨",language:"🌐 Idioma",
 tabs:["💬 Mensagens","😀 Emojis","🎲 Surpresa","✍️ Escrever","💚 Apoiar"],
 msgTitle:"💬 Biblioteca de mensagens",msgHint:"Entre por categoria, encontre a situação certa e copie a resposta que combina com a interação.",
 search:"🔎 Buscar mensagem...",all:"Todas",favorites:"⭐ Favoritas",history:"🕘 Copiadas",
 styleAll:"Todos os estilos",natural:"🙂 Natural",discreet:"🤍 Discreto",fun:"😂 Divertido",elegant:"💎 Elegante",
 paths:"📂 Caminhos de mensagens",choose:"Escolha primeiro a situação",surpriseTitle:"Mensagem surpresa",
 surpriseHint:"Escolha uma situação e deixe o aplicativo selecionar uma resposta adequada. Ele evita repetir a última mensagem sorteada.",
 path:"📂 Caminho da interação",random:"🎲 Sortear mensagem",copy:"📋 Copiar",writerTitle:"✍️ Escreva sua própria mensagem",
 writerHint:"Digite livremente, revise o texto e copie para usar na live, no chat ou em qualquer outro lugar.",
 placeholder:"Escreva sua mensagem aqui...",review:"✨ Revisar texto",copyText:"📋 Copiar texto",clear:"🗑️ Limpar",
 writerHelp:"A revisão básica funciona offline. Confira o resultado antes de enviar; uma revisão gramatical completa exige um serviço linguístico avançado.",
 footer:"EPX • Central de comunicação para lives • Seus favoritos e histórico ficam salvos neste dispositivo.",
 noResults:"Nenhuma mensagem encontrada. Tente outra busca ou categoria. 🔎",copied:"Copiado! 📋",sortFirst:"Sorteie uma mensagem primeiro 🎲",
 typeFirst:"Digite uma mensagem primeiro ✍️",emptyCopy:"Não há texto para copiar ✍️",reviewed:"Revisão básica aplicada. Confira o resultado antes de enviar.",
 cleared:"Área limpa. Escreva uma nova mensagem quando quiser.",randomEmpty:"Ainda não há mensagens válidas nesta categoria. Escolha outra situação. ✨",
 allPath:"🌟 Qualquer situação",welcome:"👋 Boas-vindas",gift:"🎁 Presentes",likes:"❤️ Curtidas",follow:"➕ Seguidores",chat:"💬 Comentários",humor:"😂 Humor",game:"🎮 Games",support:"🤝 Apoio",goodbye:"🌙 Despedidas"
},
en:{
 subtitle:"Everything organized into tabs: messages, emojis and surprise. ✨",language:"🌐 Language",
 tabs:["💬 Messages","😀 Emojis","🎲 Surprise","✍️ Write","💚 Support"],msgTitle:"💬 Message library",msgHint:"Choose a category, find the right situation and copy a fitting response.",
 search:"🔎 Search messages...",all:"All",favorites:"⭐ Favorites",history:"🕘 Recently copied",styleAll:"All styles",natural:"🙂 Natural",discreet:"🤍 Discreet",fun:"😂 Fun",elegant:"💎 Elegant",
 paths:"📂 Message categories",choose:"Choose a situation first",surpriseTitle:"Surprise message",surpriseHint:"Choose a situation and let the app select a suitable response. It avoids repeating the last draw.",
 path:"📂 Interaction category",random:"🎲 Pick a message",copy:"📋 Copy",writerTitle:"✍️ Write your own message",writerHint:"Type freely, review your text and copy it for your livestream, chat or anywhere else.",
 placeholder:"Write your message here...",review:"✨ Review text",copyText:"📋 Copy text",clear:"🗑️ Clear",
 writerHelp:"Basic proofreading works offline. Check the result before sending; full grammar review requires an advanced language service.",
 footer:"EPX • Livestream communication hub • Favorites and history are saved on this device.",
 noResults:"No messages found. Try another search or category. 🔎",copied:"Copied! 📋",sortFirst:"Pick a message first 🎲",typeFirst:"Enter a message first ✍️",emptyCopy:"There is no text to copy ✍️",
 reviewed:"Basic review applied. Check the result before sending.",cleared:"Text cleared. Write a new message whenever you like.",randomEmpty:"There are no valid messages in this category yet. Choose another situation. ✨",
 allPath:"🌟 Any situation",welcome:"👋 Welcome",gift:"🎁 Gifts",likes:"❤️ Likes",follow:"➕ Followers",chat:"💬 Comments",humor:"😂 Humor",game:"🎮 Games",support:"🤝 Support",goodbye:"🌙 Goodbyes"
},
ja:{
 subtitle:"メッセージ、絵文字、ランダム機能をタブ別に整理。✨",language:"🌐 言語",
 tabs:["💬 メッセージ","😀 絵文字","🎲 おまかせ","✍️ 作成","💚 支援"],msgTitle:"💬 メッセージ一覧",msgHint:"カテゴリーから場面を選び、合ったメッセージをコピーできます。",
 search:"🔎 メッセージを検索...",all:"すべて",favorites:"⭐ お気に入り",history:"🕘 コピー履歴",styleAll:"すべてのスタイル",natural:"🙂 自然",discreet:"🤍 控えめ",fun:"😂 楽しい",elegant:"💎 上品",
 paths:"📂 メッセージカテゴリー",choose:"まず場面を選択",surpriseTitle:"おまかせメッセージ",surpriseHint:"場面を選ぶと、適したメッセージをランダムに選びます。直前の結果は繰り返しません。",
 path:"📂 場面を選択",random:"🎲 メッセージを選ぶ",copy:"📋 コピー",writerTitle:"✍️ 自分のメッセージを書く",writerHint:"自由に入力し、文章を確認して配信やチャットなどにコピーできます。",
 placeholder:"ここにメッセージを入力...",review:"✨ 文章を確認",copyText:"📋 テキストをコピー",clear:"🗑️ 消去",
 writerHelp:"基本的な校正はオフラインで動作します。送信前に確認してください。高度な文法チェックには専用サービスが必要です。",
 footer:"EPX • ライブ配信用コミュニケーションツール • お気に入りと履歴はこの端末に保存されます。",
 noResults:"メッセージが見つかりません。検索やカテゴリーを変更してください。🔎",copied:"コピーしました！📋",sortFirst:"先にメッセージを選んでください 🎲",typeFirst:"先にメッセージを入力してください ✍️",emptyCopy:"コピーするテキストがありません ✍️",
 reviewed:"基本チェックを適用しました。送信前に内容を確認してください。",cleared:"入力欄を消去しました。",randomEmpty:"このカテゴリーに有効なメッセージがありません。別の場面を選んでください。✨",
 allPath:"🌟 すべての場面",welcome:"👋 ようこそ",gift:"🎁 ギフト",likes:"❤️ いいね",follow:"➕ フォロワー",chat:"💬 コメント",humor:"😂 ユーモア",game:"🎮 ゲーム",support:"🤝 応援",goodbye:"🌙 お別れ"
},

ko:{
 subtitle:"메시지, 이모지, 랜덤 메시지를 탭별로 정리했습니다. ✨",language:"🌐 언어",
 tabs:["💬 메시지","😀 이모지","🎲 랜덤","✍️ 작성","💚 후원"],msgTitle:"💬 메시지 모음",msgHint:"상황에 맞는 카테고리를 선택하고 메시지를 복사하세요.",
 search:"🔎 메시지 검색...",all:"전체",favorites:"⭐ 즐겨찾기",history:"🕘 최근 복사",styleAll:"모든 스타일",natural:"🙂 자연스러움",discreet:"🤍 차분함",fun:"😂 재미",elegant:"💎 우아함",
 paths:"📂 메시지 카테고리",choose:"먼저 상황을 선택하세요",surpriseTitle:"랜덤 메시지",surpriseHint:"상황을 선택하면 어울리는 메시지를 무작위로 골라줍니다. 바로 직전 메시지는 반복하지 않습니다.",
 path:"📂 상황 선택",random:"🎲 메시지 뽑기",copy:"📋 복사",writerTitle:"✍️ 직접 메시지 작성",writerHint:"자유롭게 입력하고 내용을 확인한 뒤 라이브나 채팅에 복사하세요.",
 placeholder:"여기에 메시지를 입력하세요...",review:"✨ 텍스트 검토",copyText:"📋 텍스트 복사",clear:"🗑️ 지우기",
 writerHelp:"기본 교정은 오프라인에서 작동합니다. 전송 전에 결과를 확인하세요. 완전한 문법 검사는 별도의 고급 언어 서비스가 필요합니다.",
 footer:"EPX • 라이브 커뮤니케이션 센터 • 즐겨찾기와 기록은 이 기기에 저장됩니다.",
 noResults:"메시지를 찾을 수 없습니다. 다른 검색어나 카테고리를 선택하세요. 🔎",copied:"복사했습니다! 📋",sortFirst:"먼저 메시지를 뽑아주세요 🎲",typeFirst:"먼저 메시지를 입력하세요 ✍️",emptyCopy:"복사할 텍스트가 없습니다 ✍️",
 reviewed:"기본 검토가 적용되었습니다. 보내기 전에 내용을 확인하세요.",cleared:"입력 내용을 지웠습니다.",randomEmpty:"이 카테고리에 사용할 수 있는 메시지가 없습니다. 다른 상황을 선택하세요. ✨",
 allPath:"🌟 모든 상황",welcome:"👋 환영",gift:"🎁 선물",likes:"❤️ 좋아요",follow:"➕ 팔로워",chat:"💬 댓글",humor:"😂 유머",game:"🎮 게임",support:"🤝 응원",goodbye:"🌙 작별",
 donateTitle:"💚 EPX 후원하기",donateIntro:"앱이 유용하다면 개발과 지속적인 개선을 자발적으로 후원해 주세요.",
 pixTitle:"Pix로 후원",pixHint:"은행 앱으로 QR 코드를 스캔하세요. 후원 금액은 직접 선택할 수 있습니다.",pixCaption:"눌러서 Pix QR 코드 확대",pixKey:"Pix 무작위 키 복사",
 usdtTitle:"USDT 후원",usdtHint:"Tether(USDT)를 통한 해외 후원입니다.",usdtCaption:"눌러서 USDT QR 코드 확대",usdtCopy:"주소 복사",networks:"지원 네트워크",
 warningTitle:"⚠️ 전송 전 확인",warningText:"Ethereum(ERC-20) 또는 Polygon 네트워크의 USDT만 보내세요. 다른 네트워크나 자산은 사용하지 마세요. 전송 전에 네트워크를 확인하세요.",
 donateFoot:"후원은 자발적이며 일회성입니다. 구독이나 유료 기능 잠금은 없습니다. 비밀번호나 개인 키를 공유하지 마세요."
},
"zh-CN":{
 subtitle:"消息、表情符号和随机消息分区整理。✨",language:"🌐 语言",
 tabs:["💬 消息","😀 表情","🎲 随机","✍️ 写作","💚 支持"],msgTitle:"💬 消息库",msgHint:"选择类别，找到合适的场景并复制对应的回复。",
 search:"🔎 搜索消息...",all:"全部",favorites:"⭐ 收藏",history:"🕘 最近复制",styleAll:"所有风格",natural:"🙂 自然",discreet:"🤍 低调",fun:"😂 趣味",elegant:"💎 优雅",
 paths:"📂 消息类别",choose:"请先选择场景",surpriseTitle:"随机消息",surpriseHint:"选择场景，让应用为你挑选合适的回复。不会连续重复上一条随机消息。",
 path:"📂 互动场景",random:"🎲 随机选择消息",copy:"📋 复制",writerTitle:"✍️ 编写自己的消息",writerHint:"自由输入、检查文本，然后复制到直播、聊天或其他地方。",
 placeholder:"在此输入消息...",review:"✨ 检查文本",copyText:"📋 复制文本",clear:"🗑️ 清空",
 writerHelp:"基础检查可离线使用。发送前请检查结果；完整语法检查需要更高级的语言服务。",
 footer:"EPX • 直播沟通中心 • 收藏和历史记录保存在此设备上。",
 noResults:"未找到消息。请尝试其他搜索词或类别。🔎",copied:"已复制！📋",sortFirst:"请先随机选择一条消息 🎲",typeFirst:"请先输入消息 ✍️",emptyCopy:"没有可复制的文本 ✍️",
 reviewed:"已完成基础检查。发送前请确认文本。",cleared:"内容已清空，可以重新输入。",randomEmpty:"此类别暂无有效消息，请选择其他场景。✨",
 allPath:"🌟 任意场景",welcome:"👋 欢迎",gift:"🎁 礼物",likes:"❤️ 点赞",follow:"➕ 关注者",chat:"💬 评论",humor:"😂 幽默",game:"🎮 游戏",support:"🤝 支持",goodbye:"🌙 告别"
}
};
let currentLanguage=localStorage.getItem("epx_language")||"pt-BR";
function tr(key){return (translations[currentLanguage]||translations["pt-BR"])[key]||translations["pt-BR"][key]||key}

const epxTabIcons = {
 messages:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-2 2v-9.5A7.5 7.5 0 0 1 10.5 4H12a8 8 0 0 1 8 7.5Z"/><path d="M7.5 10h9M7.5 14h6"/></svg>',
 emoji:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.2 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/></svg>',
 surprise:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></svg>',
 writer:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5 4 16.5Z"/><path d="m13.8 6.7 3.5 3.5M4 21h16"/></svg>',
 donate:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/></svg>'
};
function refreshEpxTabIcons(){
 const keys=['messages','emoji','surprise','writer','donate'];
 document.querySelectorAll('.mainTab').forEach((b,i)=>{
  const label=(window.epxCurrentTabLabels||[])[i] || b.textContent.trim();
  b.innerHTML=(epxTabIcons[keys[i]]||'')+'<span>'+label+'</span>';
 });
}

function applyLanguage(){
 const t=translations[currentLanguage]||translations["pt-BR"];
 document.documentElement.lang=currentLanguage;
 $("#languageSelect").value=currentLanguage;
 $("#languageLabel").textContent=t.language;
 $("#appSubtitle").textContent=t.subtitle;
 window.epxCurrentTabLabels=t.tabs; refreshEpxTabIcons();
 $("#messagesView .intro h2").textContent=t.msgTitle;
 $("#messagesView .intro .hint").textContent=t.msgHint;
 $("#search").placeholder=t.search;
 $("#sort").innerHTML=`<option value="all">${t.all}</option><option value="fav">${t.favorites}</option><option value="history">${t.history}</option>`;
 $("#tone").innerHTML=`<option value="all">${t.styleAll}</option><option value="natural">${t.natural}</option><option value="discreet">${t.discreet}</option><option value="fun">${t.fun}</option><option value="elegant">${t.elegant}</option>`;
 $("#messagesView .pathTitle span").textContent=t.paths;
 $("#messagesView .pathTitle small").textContent=t.choose;
 const catLabels={all:t.allPath,welcome:t.welcome,gift:t.gift,likes:t.likes,follow:t.follow,chat:t.chat,fun:t.humor,game:t.game,support:t.support,goodbye:t.goodbye};
 categories.forEach(c=>c.name=catLabels[c.id]||c.name);
 const options=$("#surpriseCategory");
 [...options.options].forEach(o=>o.textContent=catLabels[o.value]||o.textContent);
 $("#surpriseView h2").textContent=t.surpriseTitle;
 $("#surpriseView .hint").textContent=t.surpriseHint;
 $("#surpriseView label").textContent=t.path;
 $("#randomBtn").textContent=t.random;$("#randomCopy").textContent=t.copy;
 $("#writerView h2").textContent=t.writerTitle;
 $("#writerView .hint").textContent=t.writerHint;
 $("#manualText").placeholder=t.placeholder;
 $("#reviewText").textContent=t.review;$("#copyManual").textContent=t.copyText;$("#clearManual").textContent=t.clear;
 $("#writerStatus").textContent=t.writerHelp;
 $("footer").textContent=t.footer;

 const donateMap={
  "pt-BR":{title:"💚 Apoie o EPX",intro:"Se este aplicativo é útil para você, considere apoiar voluntariamente sua continuidade e desenvolvimento.",pixTitle:"Contribuição via Pix",pixHint:"Escaneie o QR Code com o aplicativo do seu banco. Você escolhe o valor.",pixCaption:"Toque para ampliar o QR Code Pix",pixKey:"Chave Pix aleatória",pixCopy:"📋 Copiar chave Pix",pixMessage:"Mensagem sugerida: Meu singelo apoio ao projeto EPX! 💚",usdtTitle:"Contribuição em USDT",usdtHint:"Apoio voluntário usando Tether (USDT).",usdtCaption:"Toque para ampliar o QR Code USDT",usdtAddress:"Endereço público de recebimento",usdtCopy:"📋 Copiar endereço",networks:"Redes aceitas",warningTitle:"⚠️ Atenção antes de enviar",warningText:"Envie somente USDT pela rede Ethereum (ERC-20) ou Polygon. Não utilize outras redes nem outros ativos. Confirme a rede antes de concluir a transferência.",foot:"Doações espontâneas e voluntárias. Não há assinatura, cobrança ou bloqueio de funcionalidades. Nunca compartilhe senhas ou chaves privadas."},
  en:{title:"💚 Support EPX",intro:"If this app is useful to you, consider voluntarily supporting its continuity and development.",pixTitle:"Contribute with Pix",pixHint:"Scan the QR code with your Brazilian bank app. You choose the amount.",pixCaption:"Tap to enlarge Pix QR code",pixKey:"Random Pix key",pixCopy:"📋 Copy Pix key",pixMessage:"Suggested note: My small contribution to the EPX project! 💚",usdtTitle:"Contribute with USDT",usdtHint:"Voluntary support using Tether (USDT).",usdtCaption:"Tap to enlarge USDT QR code",usdtAddress:"Public receiving address",usdtCopy:"📋 Copy address",networks:"Accepted networks",warningTitle:"⚠️ Check before sending",warningText:"Send only USDT on Ethereum (ERC-20) or Polygon. Do not use other networks or assets. Confirm the network before completing the transfer.",foot:"All contributions are voluntary. No subscription, charges, or locked features. Never share passwords or private keys."},
  ja:{title:"💚 EPXを応援する",intro:"このアプリがお役に立てば、開発と継続を任意で応援してください。",pixTitle:"Pixで支援",pixHint:"ブラジルの銀行アプリでQRコードを読み取ってください。金額は自由です。",pixCaption:"タップしてPix QRコードを拡大",pixKey:"Pixランダムキー",pixCopy:"📋 Pixキーをコピー",pixMessage:"メッセージ例：EPXプロジェクトへのささやかな応援です！💚",usdtTitle:"USDTで支援",usdtHint:"Tether（USDT）による任意の支援です。",usdtCaption:"タップしてUSDT QRコードを拡大",usdtAddress:"公開受取アドレス",usdtCopy:"📋 アドレスをコピー",networks:"対応ネットワーク",warningTitle:"⚠️ 送金前の注意",warningText:"Ethereum（ERC-20）またはPolygonネットワークのUSDTのみ送金してください。他のネットワークや資産は使用しないでください。送金前にネットワークを確認してください。",foot:"寄付は任意です。サブスクリプションや機能制限はありません。パスワードや秘密鍵を共有しないでください。"},
  "zh-CN":{title:"💚 支持 EPX",intro:"如果这个应用对您有帮助，欢迎自愿支持它的持续开发。",pixTitle:"通过 Pix 支持",pixHint:"使用巴西银行应用扫描二维码，金额由您自行决定。",pixCaption:"点击放大 Pix 二维码",pixKey:"Pix 随机密钥",pixCopy:"📋 复制 Pix 密钥",pixMessage:"留言示例：这是我对 EPX 项目的一点支持！💚",usdtTitle:"通过 USDT 支持",usdtHint:"使用 Tether（USDT）进行自愿支持。",usdtCaption:"点击放大 USDT 二维码",usdtAddress:"公开收款地址",usdtCopy:"📋 复制地址",networks:"支持的网络",warningTitle:"⚠️ 转账前请注意",warningText:"仅发送 Ethereum（ERC-20）或 Polygon 网络上的 USDT。请勿使用其他网络或资产。转账前请确认网络。",foot:"所有支持均为自愿。没有订阅、收费或功能限制。请勿分享密码或私钥。"},
  ko:{title:"💚 EPX 후원하기",intro:"앱이 유용하다면 개발과 지속적인 개선을 자발적으로 후원해 주세요.",pixTitle:"Pix로 후원",pixHint:"은행 앱으로 QR 코드를 스캔하세요. 후원 금액은 직접 선택할 수 있습니다.",pixCaption:"눌러서 Pix QR 코드 확대",pixKey:"Pix 무작위 키",pixCopy:"📋 Pix 키 복사",pixMessage:"메시지 예시: EPX 프로젝트에 작은 응원을 보냅니다! 💚",usdtTitle:"USDT 후원",usdtHint:"Tether(USDT)를 통한 해외 후원입니다.",usdtCaption:"눌러서 USDT QR 코드 확대",usdtAddress:"공개 수신 주소",usdtCopy:"📋 주소 복사",networks:"지원 네트워크",warningTitle:"⚠️ 전송 전 확인",warningText:"Ethereum(ERC-20) 또는 Polygon 네트워크의 USDT만 보내세요. 다른 네트워크나 자산은 사용하지 마세요. 전송 전에 네트워크를 확인하세요.",foot:"후원은 자발적이며 일회성입니다. 구독이나 유료 기능 잠금은 없습니다. 비밀번호나 개인 키를 공유하지 마세요."}
 };
 const d=donateMap[currentLanguage]||donateMap["pt-BR"];
 const put=(id,val)=>{const el=document.getElementById(id);if(el)el.textContent=val};
 put("donateTitle",d.title);put("donateIntro",d.intro);put("pixTitle",d.pixTitle);put("pixHint",d.pixHint);
 put("pixQrCaption",d.pixCaption);put("pixKeyLabel",d.pixKey);put("copyPix",d.pixCopy);put("pixMessage",d.pixMessage);
 put("usdtTitle",d.usdtTitle);put("usdtHint",d.usdtHint);put("usdtQrCaption",d.usdtCaption);put("usdtAddressLabel",d.usdtAddress);
 put("copyUsdt",d.usdtCopy);put("networksTitle",d.networks);put("warningTitle",d.warningTitle);put("warningText",d.warningText);put("donateFoot",d.foot);

 renderTabs();renderMessages();renderEmojiTabs();renderEmojis();
}
$("#languageSelect").addEventListener("change",e=>{
 currentLanguage=e.target.value;
 localStorage.setItem("epx_language",currentLanguage);
 applyLanguage();
});

applyLanguage();

const pixKey="81dbe1c6-09b0-4d1f-b606-64bf5a2c9322";
const usdtWallet="0x984002b09737661e0a9D681B8A155f0238dEea31";
document.getElementById("copyPix").onclick=()=>copyText(pixKey);
document.getElementById("copyUsdt").onclick=()=>copyText(usdtWallet);
document.querySelectorAll("[data-qr]").forEach(btn=>btn.addEventListener("click",()=>{
 const kind=btn.dataset.qr;const img=btn.querySelector("img");
 document.getElementById("modalQrImage").src=img.src;
 document.getElementById("modalQrCaption").textContent=kind==="pix"?"QR Code Pix":"QR Code USDT — Ethereum (ERC-20) ou Polygon";
 document.getElementById("qrModal").classList.add("open");
}));
document.getElementById("closeQr").onclick=()=>document.getElementById("qrModal").classList.remove("open");
document.getElementById("qrModal").addEventListener("click",e=>{if(e.target.id==="qrModal")e.currentTarget.classList.remove("open")});

renderTabs();renderMessages();renderEmojiTabs();renderEmojis();
