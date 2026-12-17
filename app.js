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
['goodbye','🌙 Despedida','Não some, hein? A gente se encontra na próxima live! 😂','fun'],
['welcome','👋 Recepção','Chegou em boa hora! Estamos começando uma parte especial da live. ✨','natural'],
['welcome','👋 Recepção','Conta pra gente de onde você está assistindo hoje! 🌎','fun'],
['gift','🎁 Presentes','Seu carinho chegou em grande estilo. Muito obrigado por fortalecer a transmissão! 💜','natural'],
['gift','🎁 Presentes','Que surpresa boa no meio da live! Valeu demais pelo apoio. 🎉','fun'],
['likes','❤️ Curtidas','Chat, será que a gente alcança mais uma meta de curtidas juntos? ❤️','fun'],
['likes','❤️ Curtidas','Cada curtida ajuda outras pessoas a encontrarem essa transmissão. Obrigado! 🙌','discreet'],
['follow','➕ Seguidores','Obrigado por seguir! Qual tipo de conteúdo você mais gosta de acompanhar? 💬','natural'],
['follow','➕ Seguidores','Mais uma pessoa na comunidade! Fique à vontade para escolher o próximo assunto. ✨','fun'],
['chat','💬 Comentários','Essa pergunta é boa! Vou responder já já, enquanto isso quero ouvir o chat também. 👀','natural'],
['chat','💬 Comentários','Boa conversa! Quem concorda ou tem outra opinião? Pode mandar no chat. 🤝','fun'],
['fun','😂 Humor','O chat está inspirado hoje; vou precisar de um bloco de notas só para essas ideias. 😂','fun'],
['fun','😂 Humor','Se essa live tivesse trilha sonora agora, qual música estaria tocando? 🎶','natural'],
['game','🎮 Games','Chat, qual estratégia vocês usariam nessa próxima etapa? 🎯','natural'],
['game','🎮 Games','Desafio aceito! Qual regra extra deixaria essa partida mais divertida? 🎮','fun'],
['support','🤝 Apoio','Obrigado por acompanhar! Qual parte do conteúdo mais combina com vocês? 💜','natural'],
['support','🤝 Apoio','É muito bom construir essa comunidade junto com vocês. O que gostariam de ver por aqui? ✨','elegant'],
['goodbye','🌙 Despedida','Antes de encerrar: qual assunto vocês querem ver na próxima live? 👋','natural'],
['goodbye','🌙 Despedida','Obrigado pela conversa de hoje! Deixem uma ideia para o próximo conteúdo. 💬','natural']
].map((m,i)=>({id:i,cat:m[0],tag:m[1],text:m[2],style:m[3]||'natural'}));

const topicPrompts=[
 {cat:'live',tag:'🔴 Sobre a live',text:'Qual foi a parte mais interessante da live até agora?'} ,
 {cat:'live',tag:'🔴 Sobre a live',text:'O que vocês acharam desse momento? Quero ouvir a opinião do chat.'},
 {cat:'live',tag:'🔴 Sobre a live',text:'Se pudessem escolher o próximo desafio da transmissão, qual seria?'},
 {cat:'live',tag:'🔴 Sobre a live',text:'Qual nota vocês dão para a live de hoje e por quê? 😄'},
 {cat:'live',tag:'🔴 Sobre a live',text:'Alguém chegou agora? Estamos falando sobre o quê por aí?'} ,
 {cat:'content',tag:'🎬 Conteúdo',text:'Que tipo de conteúdo vocês gostariam de ver nos próximos vídeos?'},
 {cat:'content',tag:'🎬 Conteúdo',text:'Qual tema merece um vídeo mais completo aqui no canal?'},
 {cat:'content',tag:'🎬 Conteúdo',text:'Vocês preferem um tutorial passo a passo ou um resumo direto ao ponto?'},
 {cat:'content',tag:'🎬 Conteúdo',text:'Que assunto vocês aprenderam recentemente e recomendam para todo mundo?'},
 {cat:'content',tag:'🎬 Conteúdo',text:'O que não pode faltar em um conteúdo desse tipo?'} ,
 {cat:'chat',tag:'💬 Opinião do chat',text:'Vocês escolheriam a opção A ou B? Digam o motivo no chat.'},
 {cat:'chat',tag:'💬 Opinião do chat',text:'Alguém já passou por algo parecido? Como resolveu?'},
 {cat:'chat',tag:'💬 Opinião do chat',text:'Qual foi a melhor dica que vocês receberam sobre esse assunto?'},
 {cat:'chat',tag:'💬 Opinião do chat',text:'Quero fazer uma rodada rápida: descrevam isso em uma palavra.'},
 {cat:'chat',tag:'💬 Opinião do chat',text:'Que pergunta vocês fariam para alguém que entende muito desse tema?'},
 {cat:'next',tag:'🚀 Próximos passos',text:'Qual assunto deveria virar a próxima live?'} ,
 {cat:'next',tag:'🚀 Próximos passos',text:'Que quadro novo deixaria as próximas transmissões mais divertidas?'},
 {cat:'next',tag:'🚀 Próximos passos',text:'Se a gente fizer uma parte dois, o que precisa aparecer nela?'},
 {cat:'next',tag:'🚀 Próximos passos',text:'Que convidado seria legal chamar para conversar sobre esse tema?'},
 {cat:'next',tag:'🚀 Próximos passos',text:'Qual meta ou desafio vocês gostariam de acompanhar na próxima live?'}
].map((prompt,index)=>({...prompt,id:index}));

const emojiSets = {
"😀 Expressões":"😀 😃 😄 😁 😆 😅 😂 🤣 🥲 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😋 😛 😜 🤪 🤔 🫢 🫣 🤭 🫡 🤗 🫠 🥹 😎 🤓 🧐 🤨 😏 😒 🙄 😬 😮‍💨 🤥 😴 🥱 😪 😵‍💫 🤯 🥳 🥸 🤠",
"❤️ Corações":"❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 🩷 🩵 🩶 💔 ❤️‍🔥 ❤️‍🩹 💕 💞 💓 💗 💖 💘 💝 💟 ❣️ 💌",
"👏 Gestos":"👋 🤚 🖐️ ✋ 🖖 🫱 🫲 🫳 🫴 👌 🤌 🤏 ✌️ 🤞 🫰 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🙏 💪 🫶 🫂",
"🔥 Reações":"🔥 ✨ ⭐ 🌟 💫 ⚡ 💥 💯 🎉 🎊 🥳 🏆 🥇 💎 🚀 🎯 👀 😱 😳 🤯 🙌 👏 💪 🍀 🌈"
};
let activeCat="all", activeEmoji=Object.keys(emojiSets)[0], currentRandom=null, lastRandom=-1;
let currentSurpriseEmoji=null,lastSurpriseEmoji=null;
function safeStorageGet(key,fallback=null){try{return typeof localStorage!=="undefined"?localStorage.getItem(key)??fallback:fallback}catch(error){return fallback}}
function safeStorageSet(key,value){try{if(typeof localStorage==="undefined")return false;localStorage.setItem(key,value);return true}catch(error){return false}}
function loadStoredArray(key,valid,maxItems){try{const value=JSON.parse(safeStorageGet(key,"[]"));return Array.isArray(value)?value.filter(valid).slice(0,maxItems):[]}catch(error){return[]}}
let favorites=loadStoredArray("epx_favs",value=>Number.isInteger(value),500);
let history=loadStoredArray("epx_history",value=>typeof value==="string",30);
const $=s=>document.querySelector(s);
function save(){safeStorageSet("epx_favs",JSON.stringify(favorites));safeStorageSet("epx_history",JSON.stringify(history))}
function toast(msg="Copiado! 📋"){const t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1500)}
async function copyText(text){
 let copied=false;
 try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);copied=true}}catch(error){}
 if(!copied){
  let ta;
  try{ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();copied=typeof document.execCommand==="function"&&document.execCommand("copy")}catch(error){copied=false}finally{ta?.remove()}
 }
 if(!copied){toast(tr("copyFailed"));return false}
 history=[text,...history.filter(x=>x!==text)].slice(0,30);save();toast(tr("copied"));return true
}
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
let currentTopic=null;
function renderTopics(){
 const q=$("#topicSearch").value.toLocaleLowerCase().trim(), category=$("#topicCategory").value||"all";
 const list=topicPrompts.filter(item=>(category==="all"||item.cat===category)&&(!q||(item.text+" "+item.tag).toLocaleLowerCase().includes(q)));
 const topicTitleKeys={live:"topicLive",content:"topicContent",chat:"topicChat",next:"topicNext"};
 $("#topicListTitle").textContent=category==="all"?tr("topicIdeas"):tr(topicTitleKeys[category]||"topicIdeas");
 $("#topicCount").textContent=currentLanguage==="pt-BR"?`${list.length} ideia(s)`:currentLanguage==="en"?`${list.length} idea(s)`:currentLanguage==="ja"?`${list.length} 件`:`${list.length} 条`;
 $("#topicGrid").innerHTML=list.length?list.map(item=>`<article class="msg topicCard"><span class="tag">${item.tag}</span><p>${item.text}</p><div class="actions"><button class="primary small" type="button" data-topic-copy="${item.id}">${tr("topicCopy")}</button></div></article>`).join(""):`<div class="empty">${tr("topicNoResults")}</div>`;
 document.querySelectorAll("[data-topic-copy]").forEach(button=>button.onclick=()=>{const item=topicPrompts.find(entry=>entry.id===Number(button.dataset.topicCopy));if(item)copyText(item.text)});
}
function drawRandomTopic(){
 const q=$("#topicSearch").value.toLocaleLowerCase().trim(), category=$("#topicCategory").value||"all";
 const pool=topicPrompts.filter(item=>(category==="all"||item.cat===category)&&(!q||(item.text+" "+item.tag).toLocaleLowerCase().includes(q)));
 const result=$("#topicRandomText");
 if(!pool.length){currentTopic=null;result.textContent=tr("topicNoResults");return}
 let choices=pool.filter(item=>item.id!==currentTopic?.id);if(!choices.length)choices=pool;
 currentTopic=choices[Math.floor(Math.random()*choices.length)];result.textContent=currentTopic.text;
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
$("#topicSearch").addEventListener("input",renderTopics);$("#topicCategory").addEventListener("change",renderTopics);
	 $("#topicRandomBtn").onclick=drawRandomTopic;$("#topicRandomCopy").onclick=()=>currentTopic?copyText(currentTopic.text):toast(tr("topicDrawFirst"));
	 $("#search").addEventListener("input",renderMessages);$("#sort").onchange=renderMessages;$("#tone").onchange=renderMessages;
	 document.querySelectorAll(".quick").forEach(b=>b.onclick=()=>copyText(b.dataset.text));
function renderEmojiTabs(){
 $("#emojiTabs").innerHTML=Object.keys(emojiSets).map(k=>`<button class="tab ${activeEmoji===k?"active":""}" data-emojicat="${k}">${k}</button>`).join("");
 document.querySelectorAll("[data-emojicat]").forEach(b=>b.onclick=()=>{
  activeEmoji=b.dataset.emojicat;
  $("#emojiSearch").value="";
  resetEmojiSurprise();
  renderEmojiTabs();
  renderEmojis();
 });
}
function renderEmojis(){
 const labels=emojiUiTranslations[currentLanguage]||emojiUiTranslations["pt-BR"];
 const all=(emojiSets[activeEmoji]||"").split(/\s+/).filter(Boolean);
 const query=$("#emojiSearch").value.trim();
 const list=query?all.filter(emoji=>emoji.includes(query)):all;
 $("#emojiCount").textContent=labels.count(list.length);
 $("#drawRandomEmoji").disabled=list.length===0;
 $("#emojiGrid").innerHTML=list.length
  ?list.map(emoji=>`<button class="emoji" type="button" title="Copiar ${emoji}" aria-label="Copiar emoji ${emoji}">${emoji}</button>`).join("")
  :`<div class="empty emojiEmpty" role="status">${labels.noResults}</div>`;
 document.querySelectorAll(".emoji").forEach(b=>b.onclick=()=>copyText(b.textContent));
}
$("#emojiSearch").addEventListener("input",()=>{resetEmojiSurprise();renderEmojis()});
function resetEmojiSurprise(){
 currentSurpriseEmoji=null;
 const labels=emojiUiTranslations[currentLanguage]||emojiUiTranslations["pt-BR"];
 $("#emojiSurpriseResult").textContent="🎲";
 $("#emojiSurpriseResult").setAttribute("aria-label",labels.waiting);
 $("#copyRandomEmoji").disabled=true;
}
function drawRandomEmoji(){
 const query=$("#emojiSearch").value.trim();
 const pool=(emojiSets[activeEmoji]||"").split(/\s+/).filter(emoji=>!query||emoji.includes(query));
 if(!pool.length)return;
 let choices=pool.filter(emoji=>emoji!==lastSurpriseEmoji);
 if(!choices.length)choices=pool;
 currentSurpriseEmoji=choices[Math.floor(Math.random()*choices.length)];
 lastSurpriseEmoji=currentSurpriseEmoji;
 const labels=emojiUiTranslations[currentLanguage]||emojiUiTranslations["pt-BR"];
 $("#emojiSurpriseResult").textContent=currentSurpriseEmoji;
 $("#emojiSurpriseResult").setAttribute("aria-label",`${labels.result}: ${currentSurpriseEmoji}`);
 $("#copyRandomEmoji").disabled=false;
}
$("#drawRandomEmoji").onclick=drawRandomEmoji;
$("#copyRandomEmoji").onclick=()=>currentSurpriseEmoji?copyText(currentSurpriseEmoji):null;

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
 subtitle:"Tudo separado por abas: mensagens, assuntos para o chat, emojis e surpresa. ✨",language:"🌐 Idioma",
 tabs:["💬 Mensagens","💡 Assuntos","😀 Emojis","🎲 Surpresa","✍️ Escrever","💚 Apoiar"],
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
 topicTitle:"💡 Puxar assunto",topicHint:"Perguntas curtas para movimentar o chat e conversar sobre a live, o conteúdo e o que vem por aí.",topicSearch:"🔎 Buscar um assunto...",topicAll:"🌟 Todos os assuntos",topicLive:"🔴 Sobre a live",topicContent:"🎬 Conteúdo",topicChat:"💬 Opinião do chat",topicNext:"🚀 Próximos passos",topicRandom:"🎲 Sortear pergunta",topicCopy:"📋 Copiar pergunta",topicIdeas:"💬 Ideias para o chat",topicNoResults:"Nenhuma pergunta encontrada. Tente outra busca ou categoria. 🔎",topicDrawFirst:"Sorteie uma pergunta primeiro 🎲",copyFailed:"Não foi possível copiar. Tente selecionar e copiar o texto manualmente.",
 allPath:"🌟 Qualquer situação",welcome:"👋 Boas-vindas",gift:"🎁 Presentes",likes:"❤️ Curtidas",follow:"➕ Seguidores",chat:"💬 Comentários",humor:"😂 Humor",game:"🎮 Games",support:"🤝 Apoio",goodbye:"🌙 Despedidas"
},
en:{
 subtitle:"Everything organized into tabs: messages, chat topics, emojis, and surprise. ✨",language:"🌐 Language",
 tabs:["💬 Messages","💡 Topics","😀 Emojis","🎲 Surprise","✍️ Write","💚 Support"],msgTitle:"💬 Message library",msgHint:"Choose a category, find the right situation and copy a fitting response.",
 search:"🔎 Search messages...",all:"All",favorites:"⭐ Favorites",history:"🕘 Recently copied",styleAll:"All styles",natural:"🙂 Natural",discreet:"🤍 Discreet",fun:"😂 Fun",elegant:"💎 Elegant",
 paths:"📂 Message categories",choose:"Choose a situation first",surpriseTitle:"Surprise message",surpriseHint:"Choose a situation and let the app select a suitable response. It avoids repeating the last draw.",
 path:"📂 Interaction category",random:"🎲 Pick a message",copy:"📋 Copy",writerTitle:"✍️ Write your own message",writerHint:"Type freely, review your text and copy it for your livestream, chat or anywhere else.",
 placeholder:"Write your message here...",review:"✨ Review text",copyText:"📋 Copy text",clear:"🗑️ Clear",
 writerHelp:"Basic proofreading works offline. Check the result before sending; full grammar review requires an advanced language service.",
 footer:"EPX • Livestream communication hub • Favorites and history are saved on this device.",
 noResults:"No messages found. Try another search or category. 🔎",copied:"Copied! 📋",sortFirst:"Pick a message first 🎲",typeFirst:"Enter a message first ✍️",emptyCopy:"There is no text to copy ✍️",
 reviewed:"Basic review applied. Check the result before sending.",cleared:"Text cleared. Write a new message whenever you like.",randomEmpty:"There are no valid messages in this category yet. Choose another situation. ✨",
 topicTitle:"💡 Start a conversation",topicHint:"Short prompts to get the chat moving and talk about the livestream, content, and what comes next.",topicSearch:"🔎 Search a topic...",topicAll:"🌟 All topics",topicLive:"🔴 About the live",topicContent:"🎬 Content",topicChat:"💬 Chat opinions",topicNext:"🚀 What’s next",topicRandom:"🎲 Pick a question",topicCopy:"📋 Copy question",topicIdeas:"💬 Chat ideas",topicNoResults:"No questions found. Try another search or category. 🔎",topicDrawFirst:"Pick a question first 🎲",copyFailed:"Could not copy. Try selecting and copying the text manually.",
 allPath:"🌟 Any situation",welcome:"👋 Welcome",gift:"🎁 Gifts",likes:"❤️ Likes",follow:"➕ Followers",chat:"💬 Comments",humor:"😂 Humor",game:"🎮 Games",support:"🤝 Support",goodbye:"🌙 Goodbyes"
},
ja:{
 subtitle:"メッセージ、チャットの話題、絵文字、おまかせ機能をタブ別に整理。✨",language:"🌐 言語",
 tabs:["💬 メッセージ","💡 話題","😀 絵文字","🎲 おまかせ","✍️ 作成","💚 支援"],msgTitle:"💬 メッセージ一覧",msgHint:"カテゴリーから場面を選び、合ったメッセージをコピーできます。",
 search:"🔎 メッセージを検索...",all:"すべて",favorites:"⭐ お気に入り",history:"🕘 コピー履歴",styleAll:"すべてのスタイル",natural:"🙂 自然",discreet:"🤍 控えめ",fun:"😂 楽しい",elegant:"💎 上品",
 paths:"📂 メッセージカテゴリー",choose:"まず場面を選択",surpriseTitle:"おまかせメッセージ",surpriseHint:"場面を選ぶと、適したメッセージをランダムに選びます。直前の結果は繰り返しません。",
 path:"📂 場面を選択",random:"🎲 メッセージを選ぶ",copy:"📋 コピー",writerTitle:"✍️ 自分のメッセージを書く",writerHint:"自由に入力し、文章を確認して配信やチャットなどにコピーできます。",
 placeholder:"ここにメッセージを入力...",review:"✨ 文章を確認",copyText:"📋 テキストをコピー",clear:"🗑️ 消去",
 writerHelp:"基本的な校正はオフラインで動作します。送信前に確認してください。高度な文法チェックには専用サービスが必要です。",
 footer:"EPX • ライブ配信用コミュニケーションツール • お気に入りと履歴はこの端末に保存されます。",
 noResults:"メッセージが見つかりません。検索やカテゴリーを変更してください。🔎",copied:"コピーしました！📋",sortFirst:"先にメッセージを選んでください 🎲",typeFirst:"先にメッセージを入力してください ✍️",emptyCopy:"コピーするテキストがありません ✍️",
 reviewed:"基本チェックを適用しました。送信前に内容を確認してください。",cleared:"入力欄を消去しました。",randomEmpty:"このカテゴリーに有効なメッセージがありません。別の場面を選んでください。✨",
 topicTitle:"💡 会話を始める",topicHint:"ライブ配信やコンテンツ、次の企画についてチャットで話すための質問です。",topicSearch:"🔎 話題を検索...",topicAll:"🌟 すべての話題",topicLive:"🔴 配信について",topicContent:"🎬 コンテンツ",topicChat:"💬 チャットの意見",topicNext:"🚀 次の企画",topicRandom:"🎲 質問を選ぶ",topicCopy:"📋 質問をコピー",topicIdeas:"💬 チャットの話題",topicNoResults:"質問が見つかりません。検索やカテゴリーを変更してください。🔎",topicDrawFirst:"先に質問を選んでください 🎲",copyFailed:"コピーできませんでした。テキストを選択して手動でコピーしてください。",
 allPath:"🌟 すべての場面",welcome:"👋 ようこそ",gift:"🎁 ギフト",likes:"❤️ いいね",follow:"➕ フォロワー",chat:"💬 コメント",humor:"😂 ユーモア",game:"🎮 ゲーム",support:"🤝 応援",goodbye:"🌙 お別れ"
},

ko:{
 subtitle:"메시지, 채팅 주제, 이모지, 랜덤 메시지를 탭별로 정리했습니다. ✨",language:"🌐 언어",
 tabs:["💬 메시지","💡 대화 주제","😀 이모지","🎲 랜덤","✍️ 작성","💚 후원"],msgTitle:"💬 메시지 모음",msgHint:"상황에 맞는 카테고리를 선택하고 메시지를 복사하세요.",
 search:"🔎 메시지 검색...",all:"전체",favorites:"⭐ 즐겨찾기",history:"🕘 최근 복사",styleAll:"모든 스타일",natural:"🙂 자연스러움",discreet:"🤍 차분함",fun:"😂 재미",elegant:"💎 우아함",
 paths:"📂 메시지 카테고리",choose:"먼저 상황을 선택하세요",surpriseTitle:"랜덤 메시지",surpriseHint:"상황을 선택하면 어울리는 메시지를 무작위로 골라줍니다. 바로 직전 메시지는 반복하지 않습니다.",
 path:"📂 상황 선택",random:"🎲 메시지 뽑기",copy:"📋 복사",writerTitle:"✍️ 직접 메시지 작성",writerHint:"자유롭게 입력하고 내용을 확인한 뒤 라이브나 채팅에 복사하세요.",
 placeholder:"여기에 메시지를 입력하세요...",review:"✨ 텍스트 검토",copyText:"📋 텍스트 복사",clear:"🗑️ 지우기",
 writerHelp:"기본 교정은 오프라인에서 작동합니다. 전송 전에 결과를 확인하세요. 완전한 문법 검사는 별도의 고급 언어 서비스가 필요합니다.",
 footer:"EPX • 라이브 커뮤니케이션 센터 • 즐겨찾기와 기록은 이 기기에 저장됩니다.",
 noResults:"메시지를 찾을 수 없습니다. 다른 검색어나 카테고리를 선택하세요. 🔎",copied:"복사했습니다! 📋",sortFirst:"먼저 메시지를 뽑아주세요 🎲",typeFirst:"먼저 메시지를 입력하세요 ✍️",emptyCopy:"복사할 텍스트가 없습니다 ✍️",
 reviewed:"기본 검토가 적용되었습니다. 보내기 전에 내용을 확인하세요.",cleared:"입력 내용을 지웠습니다.",randomEmpty:"이 카테고리에 사용할 수 있는 메시지가 없습니다. 다른 상황을 선택하세요. ✨",
 topicTitle:"💡 대화 시작하기",topicHint:"라이브 방송과 콘텐츠, 다음 계획에 대해 채팅을 이어갈 수 있는 짧은 질문입니다.",topicSearch:"🔎 주제 검색...",topicAll:"🌟 모든 주제",topicLive:"🔴 라이브 이야기",topicContent:"🎬 콘텐츠",topicChat:"💬 채팅 의견",topicNext:"🚀 다음 계획",topicRandom:"🎲 질문 뽑기",topicCopy:"📋 질문 복사",topicIdeas:"💬 채팅 아이디어",topicNoResults:"질문을 찾을 수 없습니다. 다른 검색어나 카테고리를 선택하세요. 🔎",topicDrawFirst:"먼저 질문을 뽑아주세요 🎲",copyFailed:"복사할 수 없습니다. 텍스트를 선택해 직접 복사해 주세요.",
 allPath:"🌟 모든 상황",welcome:"👋 환영",gift:"🎁 선물",likes:"❤️ 좋아요",follow:"➕ 팔로워",chat:"💬 댓글",humor:"😂 유머",game:"🎮 게임",support:"🤝 응원",goodbye:"🌙 작별",
 donateTitle:"💚 EPX 후원하기",donateIntro:"앱이 유용하다면 개발과 지속적인 개선을 자발적으로 후원해 주세요.",
 pixTitle:"Pix로 후원",pixHint:"은행 앱으로 QR 코드를 스캔하세요. 후원 금액은 직접 선택할 수 있습니다.",pixCaption:"눌러서 Pix QR 코드 확대",pixKey:"Pix 무작위 키 복사",
 usdtTitle:"USDT 후원",usdtHint:"Tether(USDT)를 통한 해외 후원입니다.",usdtCaption:"눌러서 USDT QR 코드 확대",usdtCopy:"주소 복사",networks:"지원 네트워크",
 warningTitle:"⚠️ 전송 전 확인",warningText:"Ethereum(ERC-20) 또는 Polygon 네트워크의 USDT만 보내세요. 다른 네트워크나 자산은 사용하지 마세요. 전송 전에 네트워크를 확인하세요.",
 donateFoot:"후원은 자발적이며 일회성입니다. 구독이나 유료 기능 잠금은 없습니다. 비밀번호나 개인 키를 공유하지 마세요."
},
"zh-CN":{
 subtitle:"消息、聊天话题、表情符号和随机消息分区整理。✨",language:"🌐 语言",
 tabs:["💬 消息","💡 话题","😀 表情","🎲 随机","✍️ 写作","💚 支持"],msgTitle:"💬 消息库",msgHint:"选择类别，找到合适的场景并复制对应的回复。",
 search:"🔎 搜索消息...",all:"全部",favorites:"⭐ 收藏",history:"🕘 最近复制",styleAll:"所有风格",natural:"🙂 自然",discreet:"🤍 低调",fun:"😂 趣味",elegant:"💎 优雅",
 paths:"📂 消息类别",choose:"请先选择场景",surpriseTitle:"随机消息",surpriseHint:"选择场景，让应用为你挑选合适的回复。不会连续重复上一条随机消息。",
 path:"📂 互动场景",random:"🎲 随机选择消息",copy:"📋 复制",writerTitle:"✍️ 编写自己的消息",writerHint:"自由输入、检查文本，然后复制到直播、聊天或其他地方。",
 placeholder:"在此输入消息...",review:"✨ 检查文本",copyText:"📋 复制文本",clear:"🗑️ 清空",
 writerHelp:"基础检查可离线使用。发送前请检查结果；完整语法检查需要更高级的语言服务。",
 footer:"EPX • 直播沟通中心 • 收藏和历史记录保存在此设备上。",
 noResults:"未找到消息。请尝试其他搜索词或类别。🔎",copied:"已复制！📋",sortFirst:"请先随机选择一条消息 🎲",typeFirst:"请先输入消息 ✍️",emptyCopy:"没有可复制的文本 ✍️",
 reviewed:"已完成基础检查。发送前请确认文本。",cleared:"内容已清空，可以重新输入。",randomEmpty:"此类别暂无有效消息，请选择其他场景。✨",
 topicTitle:"💡 开启话题",topicHint:"用简短问题带动聊天，聊聊直播、内容和接下来的计划。",topicSearch:"🔎 搜索话题...",topicAll:"🌟 所有话题",topicLive:"🔴 关于直播",topicContent:"🎬 内容",topicChat:"💬 聊天意见",topicNext:"🚀 接下来",topicRandom:"🎲 随机选问题",topicCopy:"📋 复制问题",topicIdeas:"💬 聊天话题",topicNoResults:"没有找到问题，请尝试其他搜索词或类别。🔎",topicDrawFirst:"请先随机选一个问题 🎲",copyFailed:"无法复制。请手动选择并复制文本。",
 allPath:"🌟 任意场景",welcome:"👋 欢迎",gift:"🎁 礼物",likes:"❤️ 点赞",follow:"➕ 关注者",chat:"💬 评论",humor:"😂 幽默",game:"🎮 游戏",support:"🤝 支持",goodbye:"🌙 告别"
}
};
const emojiUiTranslations={
 "pt-BR":{title:"🎲 Emoji-surpresa",hint:"Sorteie entre os emojis visíveis pelo filtro atual. Troque de grupo para explorar outras opções.",searchLabel:"🔎 Filtrar emojis do grupo",searchPlaceholder:"Digite ou cole um emoji...",searchHelp:"Filtra pelos emojis digitados ou colados; não pesquisa nomes ou significados.",count:n=>`${n} ${n===1?"emoji":"emojis"}`,noResults:"Nenhum emoji corresponde. Tente digitar ou colar um emoji do grupo.",draw:"🎲 Sortear emoji",copy:"📋 Copiar emoji",waiting:"Nenhum emoji sorteado ainda",result:"Emoji sorteado"},
 en:{title:"🎲 Surprise emoji",hint:"Draw from the emojis currently visible in the filter. Switch groups to explore other options.",searchLabel:"🔎 Filter this emoji group",searchPlaceholder:"Type or paste an emoji...",searchHelp:"Filters emojis you type or paste; it does not search names or meanings.",count:n=>`${n} ${n===1?"emoji":"emojis"}`,noResults:"No matching emoji. Try typing or pasting an emoji from this group.",draw:"🎲 Pick an emoji",copy:"📋 Copy emoji",waiting:"No emoji drawn yet",result:"Random emoji"},
 ja:{title:"🎲 おまかせ絵文字",hint:"現在のフィルターに表示されている絵文字から抽選します。グループを切り替えて別の候補を試せます。",searchLabel:"🔎 このグループの絵文字を絞り込む",searchPlaceholder:"絵文字を入力または貼り付け...",searchHelp:"入力または貼り付けた絵文字で絞り込みます。名前や意味の検索には対応していません。",count:n=>`${n} 個の絵文字`,noResults:"一致する絵文字がありません。グループ内の絵文字を入力または貼り付けてください。",draw:"🎲 絵文字を選ぶ",copy:"📋 絵文字をコピー",waiting:"絵文字はまだ選ばれていません",result:"選ばれた絵文字"},
 ko:{title:"🎲 랜덤 이모지",hint:"현재 필터에 표시된 이모지 중에서 뽑습니다. 그룹을 바꾸면 다른 이모지를 만나볼 수 있어요.",searchLabel:"🔎 이모지 그룹 필터",searchPlaceholder:"이모지를 입력하거나 붙여넣으세요...",searchHelp:"입력하거나 붙여넣은 이모지를 필터링합니다. 이름이나 의미 검색은 지원하지 않습니다.",count:n=>`${n}개 이모지`,noResults:"일치하는 이모지가 없습니다. 이 그룹의 이모지를 입력하거나 붙여넣어 보세요.",draw:"🎲 이모지 뽑기",copy:"📋 이모지 복사",waiting:"아직 이모지를 뽑지 않았어요",result:"뽑힌 이모지"},
 "zh-CN":{title:"🎲 随机表情",hint:"从当前筛选后显示的表情中随机抽取。切换分组可探索其他表情。",searchLabel:"🔎 筛选此表情分组",searchPlaceholder:"输入或粘贴表情...",searchHelp:"按输入或粘贴的表情筛选，不支持搜索表情名称或含义。",count:n=>`${n} 个表情`,noResults:"没有匹配的表情。请尝试输入或粘贴此分组中的表情。",draw:"🎲 抽取表情",copy:"📋 复制表情",waiting:"尚未抽取表情",result:"抽取的表情"}
};
let currentLanguage=safeStorageGet("epx_language","pt-BR");
if(!translations[currentLanguage])currentLanguage="pt-BR";
function tr(key){return (translations[currentLanguage]||translations["pt-BR"])[key]||translations["pt-BR"][key]||key}

const epxTabIcons = {
 messages:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-2 2v-9.5A7.5 7.5 0 0 1 10.5 4H12a8 8 0 0 1 8 7.5Z"/><path d="M7.5 10h9M7.5 14h6"/></svg>',
 topics:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.8.6-1.2 1.2-1.3 2h-4.4c-.1-.8-.5-1.4-1.3-2Z"/><path d="M12 2v2M4.9 4.9l1.4 1.4M19.1 4.9l-1.4 1.4"/></svg>',
 emoji:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.2 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/></svg>',
 surprise:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></svg>',
 writer:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5 4 16.5Z"/><path d="m13.8 6.7 3.5 3.5M4 21h16"/></svg>',
 donate:'<svg class="tabIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"/></svg>'
};
function refreshEpxTabIcons(){
 const keys=['messages','topics','emoji','surprise','writer','donate'];
	 document.querySelectorAll('.mainTab').forEach((b,i)=>{
	  const rawLabel=(window.epxCurrentTabLabels||[])[i] || b.textContent.trim();
	  const label=rawLabel.replace(/^[^\p{L}\p{N}]+/u,'').trim();
	  b.innerHTML=(epxTabIcons[keys[i]]||'')+'<span>'+label+'</span>';
	 });
}

function applyLanguage(){
 const t=translations[currentLanguage]||translations["pt-BR"];
	 document.documentElement.lang=currentLanguage;
	 $("#languageSelect").value=currentLanguage;
	 $("#languageLabel").textContent=t.language;
	 $("#appSubtitle").textContent=t.subtitle;
	 const emojiUi=emojiUiTranslations[currentLanguage]||emojiUiTranslations["pt-BR"];
	 $("#emojiSearchLabel").textContent=emojiUi.searchLabel;
	 $("#emojiSearch").placeholder=emojiUi.searchPlaceholder;
	 $("#emojiSearch").setAttribute("aria-label",emojiUi.searchLabel.replace(/^🔎\s*/,""));
	 $("#emojiSearchHint").textContent=emojiUi.searchHelp;
	 $("#emojiSurpriseTitle").textContent=emojiUi.title;
	 $("#emojiSurpriseHint").textContent=emojiUi.hint;
	 $("#drawRandomEmoji").textContent=emojiUi.draw;
	 $("#copyRandomEmoji").textContent=emojiUi.copy;
	 $("#emojiSurpriseResult").setAttribute("aria-label",currentSurpriseEmoji?`${emojiUi.result}: ${currentSurpriseEmoji}`:emojiUi.waiting);
	 $("#copyRandomEmoji").disabled=!currentSurpriseEmoji;
	 window.epxCurrentTabLabels=t.tabs; refreshEpxTabIcons();
		$("#messagesView .intro h2").textContent=t.msgTitle;
	$("#messagesView .intro .hint").textContent=t.msgHint;
	$("#topicView .intro h2").textContent=t.topicTitle;$("#topicView .intro .hint").textContent=t.topicHint;
	$("#topicSearch").placeholder=t.topicSearch;$("#topicSearch").setAttribute("aria-label",t.topicSearch.replace(/^🔎\s*/,""));
	const selectedTopicCategory=$("#topicCategory").value||"all";
	$("#topicCategory").innerHTML=`<option value="all">${t.topicAll}</option><option value="live">${t.topicLive}</option><option value="content">${t.topicContent}</option><option value="chat">${t.topicChat}</option><option value="next">${t.topicNext}</option>`;
	$("#topicCategory").value=selectedTopicCategory;$("#topicCategory").setAttribute("aria-label",t.topicContent);
	$("#topicRandomBtn").textContent=t.topicRandom;$("#topicRandomCopy").textContent=t.topicCopy;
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

 renderTabs();renderMessages();renderTopics();renderEmojiTabs();renderEmojis();
}
$("#languageSelect").addEventListener("change",e=>{
 currentLanguage=e.target.value;
 safeStorageSet("epx_language",currentLanguage);
 applyLanguage();
});

applyLanguage();

const pixKey="81dbe1c6-09b0-4d1f-b606-64bf5a2c9322";
const usdtWallet="0x984002b09737661e0a9D681B8A155f0238dEea31";
document.getElementById("copyPix").onclick=()=>copyText(pixKey);
document.getElementById("copyUsdt").onclick=()=>copyText(usdtWallet);
let qrOpener=null;
function closeQrModal(){
 const modal=document.getElementById("qrModal");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");qrOpener?.focus();
}
 document.querySelectorAll("[data-qr]").forEach(btn=>btn.addEventListener("click",()=>{
 qrOpener=btn;
 const kind=btn.dataset.qr;const img=btn.querySelector("img");
 document.getElementById("modalQrImage").src=img.src;
 document.getElementById("modalQrCaption").textContent=kind==="pix"?"QR Code Pix":"QR Code USDT — Ethereum (ERC-20) ou Polygon";
 const modal=document.getElementById("qrModal");modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.getElementById("closeQr").focus();
}));
document.getElementById("closeQr").onclick=closeQrModal;
document.getElementById("qrModal").addEventListener("click",e=>{if(e.target.id==="qrModal")closeQrModal()});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&document.getElementById("qrModal").classList.contains("open"))closeQrModal()});
