// Lista de vídeos do YouTube (IDs extraídos das URLs)
const channels = [
    { id: 'giVo54MEeGc', name: '3 Perguntas DESAFIADORAS na Entrevista de Emprego (E como responder!)' },
    { id: 'bnuMy93NdUs', name: 'Entrevista de Emprego com IA: O Que Realmente É Avaliado?' },
    { id: '0PYvkumqg-E', name: 'Como Responder \'Como Você Usa IA?\' na Entrevista [Resposta que Aprova]' },
    { id: 'RLPDCzI3EN0', name: 'SALÁRIO ALTO em 2026? O segredo que os recrutadores NÃO querem que você saiba' },
    { id: '97zbNRmkJ0Y', name: '❌ Por que você NUNCA passa em entrevistas? (A verdade que ninguém te conta)' },
    { id: 'vgo-DsWY-EY', name: 'QUAIS SÃO SUAS EXPECTATIVAS SALARIAIS? (MELHOR RESPOSTA!)' },
    { id: 'T1MNuNFMwsU', name: '8 PERGUNTAS DE ENTREVISTA DIFÍCEIS E COMO RESPONDÊ-LAS (AS MELHORES RESPOSTAS!)' },
    { id: '63W5fjWHMTw', name: '5 RESPOSTAS PERFEITAS para explicar o "buraco" no seu currículo (Conquiste o Gerente de Contratação)' },
    { id: 'MxKYhW7CNUg', name: 'O ERRO de CURRÍCULO que FAZ Você PERDER Vagas no Fim do Ano (Corrija em 5 Minutos)' },
    { id: 'QGx3sR_aRmo', name: 'As 10 RESPOSTAS que fazem os recrutadores te AMAREM instantaneamente 😍 (Ninguém te conta isso!)' },
    { id: 'wNMQw3TBvaM', name: 'TRANSFORMAMOS NOSSO CURRÍCULO EM UM DESENHO ANIMADO! *Contratação?' },
    { id: '-fCAibwSTr0', name: 'RESPONDENDO HATERS: O Escândalo Obscuro Por Trás do Desemprego Que Eles Não Querem Que Você Descubra' },
    { id: 'ZpFkOvVvnYo', name: '🔴 VOCÊ VAI FICAR CHOCADO! As ATITUDES que TODOS os recrutadores ODEIAM em ENTREVISTAS!' },
    { id: 'X5Hp7sI-fg0', name: 'O Truque MILAGROSO que todo ESTUDANTE NOTURNO está usando para ter FLEXIBILIDADE de horário! SERÁ?!' },
    { id: 'QcH6GXrmF2g', name: 'SEM FLEXIBILIDADE DE HORÁRIO? SAIBA COMO RESPONDER ISSO NA ENTREVISTA SEM DESTRUIR SUAS CHANCES!' },
    { id: 'wGcEPgsApT8', name: 'CONQUISTE sua VAGA! Responda às PERGUNTAS MATADORAS de ENTREVISTA DE AÇOUGUEIRO com CONFIANÇA!' },
    { id: 'l5vvpao2b4g', name: 'Seja o DETETIVE do MERCADINHO de Bairro e DESVENDE seus Segredos ANTES DA ENTREVISTA de Emprego!' },
    { id: 'gM0q9mg4EIM', name: 'VAGA NO MERCADINHO DE BAIRRO: 10 DICAS PODEROSAS PARA VOCÊ PASSAR NA ENTREVISTA DE EMPREGO!' },
    { id: 'ukUH2rWfHes', name: 'Erros na sua ENTREVISTA de EMPREGO que ACABAM com você!' },
    { id: 'try79wFQj8U', name: '7 Dicas Secretas para APROVAÇÃO em Entrevistas de Emprego! (Recrutador não quer que você saiba!)' },
    { id: 'oG57e3GzfkI', name: 'Está Pronto? Guia Completo para Sucesso na Entrevista de Gerente Assistente' },
    { id: 'm4GvEmLiqCI', name: '10 COISAS PARA FALAR EM UMA ENTREVISTA DE EMPREGO (SE NÃO DIZER VAI SER REJEITADO PELO RECRUTADOR!)' },
    { id: 'A7ESWmbExoY', name: 'REVELADO: Segredo Para Conseguir Emprego de Recepcionista em Fortaleza (Mesmo Sem Experiência!)' },
    { id: 'ZG33lPcc4lU', name: 'Como ARRASAR na Entrevista de Emprego (sem falar muito)' },
    { id: 'VthM1QhrFkg', name: '5 Erros Bizarros que te Tiram da Vaga na Entrevista (e você nem imagina!)' },
    { id: 'UZgmwhcET-I', name: 'Usar chinelos na entrevista de emprego é PÉSSIMO?' },
    { id: 'sT7KBtfBe0Y', name: '[DÚVIDA CRUEL]: Posso levar meu pet para a entrevista de emprego? Saiba AGORA!' },
    { id: 'D5geQZqn7rw', name: '3 Perguntas de Emprego Mais Feitas para Jovem Aprendiz em 2024' },
    { id: 'XyJyxGZjFuM', name: 'COMO ACHAR EMPREGO DE JOVEM APRENDIZ NA SUA CIDADE?' },
    { id: 'PTKw9fdC6t8', name: '5 PERGUNTAS DE ENTREVISTA DE EMPREGO TEMIDAS PELOS PROFISSIONAIS EM 2024 e como responder bem a elas' },
    { id: 'oZwxFI7a9eA', name: 'COMO SE COMPORTAR NA ENTREVISTA DE EMPREGO EM 2024 | 5 ATITUDES QUE TE FAZEM PASSAR NA ENTREVISTA' },
    { id: '82w1GIHMDqg', name: '3 COISAS QUE RECRUTADORES AMAM ESCUTAR NA ENTREVISTA DE EMPREGO EM 2024 | O Que Falar na Entrevista!' },
    { id: 'fDF3CLmj4qM', name: '5 PRINCIPAIS PERGUNTAS E RESPOSTAS NA ENTREVISTA DE JOVEM APRENDIZ 2024' },
    { id: 'AKp-apuARLA', name: '🚫"NÃO SE PREPARE PARA A ENTREVISTA DE EMPREGO!" 👈 Não acredite se falarem isso para você!' },
    { id: 'egcGraOqCIU', name: 'AS RESPOSTAS PROIBIDAS! REVELANDO OS SEGREDOS ESCONDIDOS DAS ENTREVISTAS DE EMPREGO!' },
    { id: 'qVk4Z0DGTCQ', name: 'BARBIE: A Aliada SECRETA para BRILHAR em ENTREVISTAS DE EMPREGO!' },
    { id: '87la1Pq4IMo', name: 'OS 5 TRUQUES “SUJOS” QUE RECRUTADORES USAM PARA TE IMPEDIR DE CONQUISTAR O EMPREGO DOS SEUS SONHOS!' },
    { id: 'EpdT-gfU_o0', name: '10 PERGUNTAS E RESPOSTAS para se preparar para uma ENTREVISTA DE EMPREGO como ATENDENTE DE FARMÁCIA!' },
    { id: 'UIoe7HvjgxY', name: 'ATENDENTE DE FARMÁCIA: 10 dicas para SE PREPARAR para uma ENTREVISTA DE EMPREGO!' },
    { id: 'B-17bGUV-zM', name: 'As 10 perguntas mais frequentes da entrevista de emprego PARA GERENTE DE RESTAURANTE!' },
    { id: '6Nl1i_FZDUQ', name: 'Os Segredos dos RECRUTADORES: O que eles Procuram numa ENTREVISTA DE EMPREGO!' },
    { id: 'vyQjqpvPG6o', name: 'Quer SER REPOSITOR de SUPERMERCADO? Siga estas DICAS INFALÍVEIS para CAUSAR UMA BOA IMPRESSÃO!' },
    { id: '0fqkZKPeh9U', name: 'A Oração de Jabes' },
    { id: 'USWo49PxVIs', name: 'AUMENTE suas CHANCES de CONSEGUIR EMPREGO com o EXCEL! * Como conseguir um emprego! *' },
    { id: '3R8i_g3t1DE', name: 'Arrume um emprego em abril de 2023: VEJA ANTES QUE SEJA TARDE DEMAIS!!!' },
    { id: 'ZFVr2nedzJs', name: '⛔Entrevista DO CAOS! Desempregado DETONA EX-PATRÃO, Recrutador se IRRITA e POLÊMICA VEM À TONA!' },
    { id: '7jF-lQESuoM', name: 'POR QUE VOCÊ QUER ESTE TRABALHO? (A MELHOR RESPOSTA para esta PERGUNTA DE ENTREVISTA em 2023!)' },
    { id: '6XvNiTo2jRk', name: 'Como conseguir um EMPREGO SEM TER EXPERIÊNCIA em 2023 🎯' },
    { id: 'lxGgEURWwz0', name: '3 CURSOS PARA CONSEGUIR EMPREGO RÁPIDO EM 2023' },
    { id: 'lb65XFfBj7I', name: 'COMO FAZER CURRÍCULO PELO CELULAR! Rápido e Fácil! 2023' },
    { id: 'yZl2AUGJ0Ec', name: 'ENTREVISTA DE EMPREGO 2023 | 10 PERGUNTAS E RESPOSTAS MAIS IMPORTANTES' },
    { id: 'xwSqTBtvrM4', name: 'COMO GANHAR DINHEIRO MESMO DESEMPREGADO!!' },
    { id: 'WHmJ9iAFVJU', name: 'Porque é TÃO DIFÍCIL conseguir emprego? Tem algum Segredo?' },
    { id: '5nuoxXSOk3A', name: 'COMO SAIR DO DESEMPREGO TOTAL e CRESCER RÁPIDO no Mercado de Trabalho!' },
    { id: 'dCaCFS0qOzo', name: 'Essa NOVIDADE sobre o Mercado de Trabalho vai MUDAR TUDO 🤯' },
    { id: 'vIXZvQEoVrI', name: 'NOVO HACK dos ESPECIALISTAS EM CARREIRA PRA CONSEGUIR EMPREGO!' },
    { id: 'bSY-eC3ize8', name: 'Como forçar o entrevistador CONTRATAR você!' },
    { id: 'xYzcnHkyz_E', name: '✅ Como Agir na Entrevista de Emprego do JEITO CERTO (Passo a Passo SIMPLES)' },
    { id: 'yhkEcOWb6C0', name: '🛑 Coisas que todo RECÉM-FORMADO faz… mas PRECISA PARAR 🛑' },
    { id: 'yJmCaYRV7OY', name: 'QUANTO TEMPO LEVA PRA CONSEGUIR UM NOVO EMPREGO?! (A VERDADE)' },
    { id: 'veaXOeTGx3Y', name: 'O que NINGUÉM te conta DEPOIS QUE VOCÊ É CONTRATADO!' },
    { id: '-AxyZ6atDoc', name: 'É Por Isso que você DEVE FALAR do seu PIOR CHEFE na Entrevista de Emprego!' },
    { id: 'ed3mSADAHBs', name: 'Se você está a mais de 3 meses desempregado comece a fazer isso HOJE ✅' },
    { id: 'OhMfAsthCsw', name: '3 DICAS RÁPIDAS para receber OFERTAS DE EMPREGO TODO DIA!!' },
    { id: 'aYcR2sAXF8o', name: 'COMO CONSEGUIR SUA PRIMEIRA ENTREVISTA DE EMPREGO EM 2022!! (Guia Completo)' },
    { id: 'WB496iF4K04', name: 'Atenção, candidatos! Enviar currículos iguais pode sabotar sua busca por emprego!' },
    { id: 'r783EDcR_qw', name: 'Ainda Vale a Pena fazer Curso Profissionalizante em 2022?? (A VERDADE)' },
    { id: 'qXQ4_sI3saI', name: 'Se você ainda faz essas 6 coisas, nunca conseguirá um emprego!' },
    { id: 'mtUMiQuZveI', name: 'ATUALIZADO! Como Conseguir ENTREVISTA DE EMPREGO Rápido e CONTRATAÇÃO Garantida!!' },
    { id: '5amkSiJLb_U', name: '4 Sinais de que sua entrevista de emprego vai dar MUITO ERRADA!!' },
    { id: 'DNf86X_KJWo', name: 'COMO COMEÇAR CERTO NA BUSCA POR EMPREGO (e sempre se destacar)' },
    { id: 'MfrJfwt1JcQ', name: 'COMO SER CONTRATADO SEM ENVIAR CURRÍCULO PARA AS EMPRESAS! (✅ Passo a Passo Indicação De Emprego)' },
    { id: '2vx5RvA1vZQ', name: '✅ COMO FAZER SEU CURRÍCULO FICAR EM PRIMEIRO LUGAR NAS PESQUISAS DO RECRUTADOR!!' },
    { id: 'mhs4nA1w0as', name: 'O QUE EU FARIA SE COMEÇASSE DO ZERO HOJE A PROCURAR EMPREGO? | Contratado em 15 dias?' },
    { id: 'L2V-t9kVQAo', name: '6 coisas ATERRORIZANTES que os RECRUTADORES ESTÃO ESCONDENDO de VOCÊ' },
    { id: 'KGjnecCbW-w', name: '5 VERDADES DE CAIR O QUEIXO sobre ENTREVISTA-PAINEL que os outros NÃO QUEREM QUE VOCÊ SAIBA!' },
    { id: 'wmcdon0v0aA', name: '5 FATOS IMPRESSIONANTES que farão você responder ‘QUAL É A SUA MAIOR CONQUISTA?’ na entrevista!' },
    { id: 'LGioYM3WqVA', name: 'ENTREVISTA PARA EMPACOTADOR: Por que você quer este trabalho?' },
    { id: 'W0XpBmucFRM', name: 'As 4 PRINCIPAIS PERGUNTAS da ENTREVISTA para SUPERVISOR DE VENDAS' },
    { id: 'X0po_IJE5rM', name: '7 PRINCIPAIS PERGUNTAS da ENTREVISTA para SUPERVISOR DE CALL CENTER' },
    { id: 'iYwuHzIRCsA', name: 'Receba + R$ 1.290,81 A CADA 1 Mês! (SEJA CONTRATADO!) Ganhe dinheiro como repositor de supermercado!' },
    { id: 'VtqAgnW3vf0', name: 'ENTREVISTA PARA REPOSITOR DE SUPERMERCADO: O que faz você se destacar de outros candidatos?' },
    { id: 'RXU853XYoKE', name: '5 NOVAS PERGUNTAS sobre a PANDEMIA na ENTREVISTA DE EMPREGO que você precisa saber!' },
    { id: 'VXKcPc_--1U', name: '7 SEGREDOS que você NÃO SABE sobre VÍDEO DE APRESENTAÇÃO PARA VAGA DE EMPREGO!' },
    { id: 'oH3y4Ebvhq4', name: '11 palavras PODEROSAS para usar em uma ENTREVISTA DE EMPREGO! (APROVAÇÃO 100% GARANTIDA!)' },
    { id: 'kYQfv8WE3bY', name: 'DESCREVA-SE EM 3 PALAVRAS! (Uma Resposta Brilhante para esta PERGUNTA DA ENTREVISTA DE EMPREGO!)' },
    { id: 'IHlu5zI1_3I', name: '21 respostas FÁCEIS DE LEMBRAR para PERGUNTAS DIFÍCEIS na entrevista de emprego de ÚLTIMA HORA!' },
    { id: 'pn0d-sDBa0A', name: '11 coisas INTELIGENTES para DIZER numa ENTREVISTA DE EMPREGO! (Dicas para Novatos & Experientes!)' },
    { id: '84XQeAO8Hf4', name: 'TOP 7 Perguntas e Respostas para entrevista de EMPREGO EM 2022!' },
    { id: 'G1v13X2m8OI', name: 'VEJA 8 DICAS SOBRE COMO PASSAR NA SEGUNDA ETAPA DA ENTREVISTA DE EMPREGO' },
    { id: 'p0qmMqMIgHg', name: '[🚨URGENTE!] Aprenda a como CONSEGUIR EMPREGO já no INICIO DO ANO!' },
    { id: 'OBMxBMwnv_I', name: 'SUPERVISOR: Perguntas e respostas da entrevista! (Como PASSAR numa entrevista para supervisor!)' },
    { id: 'muQ5i05NNwE', name: 'ONDE VOCÊ SE VÊ EM 5 ANOS? (2 respostas BRILHANTES para esta pergunta da entrevista de emprego!)' },
    { id: 'Dee-_AdHI80', name: 'TOP 21 RESPOSTAS RÁPIDAS PARA PERGUNTAS DA ENTREVISTA DE EMPREGO!' },
    { id: 'pyTW4S4Fv00', name: '10 SINAIS DE COMO SABER SE PASSEI NA ENTREVISTA DE EMPREGO | COMO SABER SE FUI BEM NA ENTREVISTA?🤷' },
    { id: 'qoLgd6vzMEo', name: 'O QUE FAZER SE DER BRANCO DURANTE UMA ENTREVISTA DE EMPREGO?' },
    { id: 'CPbwnjranjA', name: 'COMO FAZER PARA SE REINSERIR NO MERCADO DE TRABALHO?' },
    { id: '_u7_TOIOMEg', name: 'COMO SE TORNAR UM PROFISSIONAL DESEJADO PELAS EMPRESAS?' },
    { id: 'xmy-x1zoI8Y', name: 'COMO FALAR NATURALMENTE NA ENTREVISTA DE EMPREGO?' },
    { id: 'gvdtL2Azg2M', name: 'O QUE RESPONDER QUANDO O ENTREVISTADOR PERGUNTA PORQUE DEVO TE CONTRATAR? + Exemplos de respostas!' },
    { id: 's6mdXObfmSk', name: '10 Truques Psicológicos Para Uma Entrevista De Emprego Bem-Sucedida!' },
    { id: '8tg66vsMnis', name: 'Como FAZER um CURRÍCULO BOM para PRIMEIRO EMPREGO?' },
    { id: 'JaDXu2Fc7hI', name: 'O QUE NUNCA DIZER EM UMA ENTREVISTA DE EMPREGO!' },
    { id: 'tFwCfT8S3Rc', name: '10 habilidades essenciais para quem nunca trabalhou!' },
    { id: 'SO7-lHIfmws', name: 'Saiba como conseguir emprego em supermercado sem experiência em menos de 6 minutos! (Funciona!)' },
    { id: '6KZfiT0qoPM', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para GERENTE DE SUPERMERCADO | Pt. 2' },
    { id: 'pSf7WPZ9l4k', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para GERENTE DE SUPERMERCADO | Pt. 1' },
    { id: 'G1EGozy-130', name: 'Como CONSEGUIR um EMPREGO de GERENTE DE SUPERMERCADO?' },
    { id: '8Y0jvspheAs', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para RECEPCIONISTA | Parte 2' },
    { id: 'x-prAmoCPQw', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para RECEPCIONISTA | Parte 1' },
    { id: 'TtXQBvWbzOY', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para EMPACOTADOR de Supermercado!' },
    { id: 'q6IKtsTXYs0', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para REPOSITOR de Supermercado!' },
    { id: 'lZhg5JLlbL0', name: 'Como fazer um bom perfil no LinkedIn! (Parte 1)' },
    { id: 'ghi5dL_JLTM', name: 'Como fazer um bom perfil no LinkedIn! (Parte 2)' },
    { id: 'nX0M85ONQDk', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para ALMOXARIFADO!' },
    { id: 'Cpq81G55P0E', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para SALÃO DE BELEZA!' },
    { id: 'ljmIMNg18QM', name: '10 DICAS para MANDAR BEM na ENTREVISTA de EMPREGO para ADVOGADO' },
    { id: 'tTJYRPIIw94', name: 'Como RESPONDER as principais PERGUNTAS da ENTREVISTA DE EMPREGO para VENDEDORES em LOJA DE ROUPAS!' },
    { id: 'UUEGf6RKwRg', name: '5 DICAS para MANDAR BEM na ENTREVISTA de EMPREGO para HOSPITAL' },
    { id: 'GSvk9fJvMPs', name: '4 DICAS para MANDAR BEM na ENTREVISTA de EMPREGO para SUPERMERCADO!' },
    { id: 'wSdRAfu6mVI', name: 'Como RESPONDER as PRINCIPAIS PERGUNTAS em uma ENTREVISTA de EMPREGO para RESTAURANTE?' },
    { id: 'AH9yLjaRtEY', name: 'Como CONSEGUIR EMPREGO em RESTAURANTE?' },
    { id: 'Bvnvci_sRbg', name: 'Como RESPONDER as PRINCIPAIS PERGUNTAS em uma ENTREVISTA de EMPREGO para ELETRICISTA?' },
    { id: 'EDjSUNehZo0', name: 'TESTE de WORD para ENTREVISTA DE EMPREGO - 5 Super Dicas que você precisa saber AGORA!' },
    { id: 'vEBSKhVPEU8', name: '7 DICAS para MANDAR BEM na ENTREVISTA de EMPREGO para AUXILIAR ADMINISTRATIVO' },
    { id: 'OsHwhVQ2lMc', name: 'Como CONSEGUIR EMPREGO em SUPERMERCADO?' },
    { id: 'FxvG0LRtYv0', name: 'Como se preparar para entrevistas de emprego pelo WhatsApp?' },
    { id: 'jH7zvScDClI', name: 'Como PROCURAR EMPREGO pela INTERNET' },
    { id: 'h5SYJnUAJf8', name: 'Os EMPREGOS mais BEM PAGOS do Brasil em 2019!' },
    { id: 'tDRRrSHNZI4', name: 'As 5 habilidades sociais mais procuradas pelas empresas, segundo o LinkedIn!' },
    { id: '42jcZtidLmM', name: 'As 5 habilidades técnicas mais procuradas pelas empresas, segundo o LinkedIn!' },
    { id: 'kME6quLAisg', name: 'O que fazer ENQUANTO estiver DESEMPREGADO!' },
    { id: 'PgxCfrk0eVc', name: 'DESCUBRA seus PONTOS FORTES!' },
    { id: '7jaCV18zUlg', name: '3 PERGUNTAS feitas na ENTREVISTA de JOVEM APRENDIZ e ESTÁGIO!' },
    { id: 'P6rZppY2mtw', name: 'AS PROFISSÕES que estarão EM ALTA em 2019' },
    { id: 'XhatEA-D6Z8', name: 'Como dominar a entrevista de emprego em 6 passos' },
    { id: '9KSx7JW1M_4', name: 'Como fazer um CURRÍCULO de SUCESSO | PASSO A PASSO' },
    { id: 'YX6xuUwwA5g', name: '5 ERROS FATAIS QUE REPROVAM NOS PROCESSOS SELETIVOS E NAS ENTREVISTAS - CORRIJA A ROTA!' },
    { id: '6Z-vvS3zer4', name: 'Por Que Devo Te Contratar - Perguntas E Respostas Entrevista De Emprego!' },
    { id: 'qrFrbyHb9Ug', name: 'PRETENSÃO SALARIAL: Como responder isso na entrevista?' }
];

// Estado atual
let currentChannel = 0;
let currentVolume = 100;
let isMuted = false;
let isPlaying = true;

// Elementos DOM
const iframe = document.getElementById('youtubePlayer');
const channelNumberDisplay = document.getElementById('channelNumber');
const channelListContainer = document.getElementById('channelListContainer');

// Botões de controle
const channelUpBtn = document.getElementById('channelUp');
const channelDownBtn = document.getElementById('channelDown');
const volumeUpBtn = document.getElementById('volumeUp');
const volumeDownBtn = document.getElementById('volumeDown');
const playPauseBtn = document.getElementById('playPause');
const stopBtn = document.getElementById('stop');
const muteBtn = document.getElementById('mute');

// Variável para player do YouTube API
let player;

// Carregar API do YouTube
function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Callback quando a API do YouTube está pronta
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtubePlayer', {
        videoId: channels[currentChannel].id,
        playerVars: {
            'playsinline': 1,
            'enablejsapi': 1,
            'controls': 1,
            'modestbranding': 1,
            'rel': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

// Quando o player está pronto
function onPlayerReady(event) {
    updateChannelDisplay();
    createChannelList();
    player.setVolume(currentVolume);
}

// Quando o estado do player muda
function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
    } else if (event.data === YT.PlayerState.PAUSED) {
        isPlaying = false;
    }
}

// Atualizar display do canal
function updateChannelDisplay() {
    const channelNum = (currentChannel + 1).toString().padStart(2, '0');
    channelNumberDisplay.textContent = channelNum;
    
    // Atualizar lista de canais
    updateChannelListActive();
}

// Criar lista de canais
function createChannelList() {
    channelListContainer.innerHTML = '';
    
    channels.forEach((channel, index) => {
        const channelItem = document.createElement('div');
        channelItem.className = 'channel-item';
        if (index === currentChannel) {
            channelItem.classList.add('active');
        }
        
        const channelNum = document.createElement('span');
        channelNum.className = 'channel-num';
        channelNum.textContent = `Aula ${(index + 1).toString().padStart(2, '0')}`;
        
        const channelName = document.createElement('span');
        channelName.textContent = channel.name;
        
        channelItem.appendChild(channelNum);
        channelItem.appendChild(channelName);
        
        channelItem.addEventListener('click', () => {
            changeChannel(index);
        });
        
        channelListContainer.appendChild(channelItem);
    });
}

// Atualizar item ativo na lista de canais
function updateChannelListActive() {
    const items = document.querySelectorAll('.channel-item');
    items.forEach((item, index) => {
        if (index === currentChannel) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Mudar canal
function changeChannel(newChannel) {
    if (newChannel >= 0 && newChannel < channels.length) {
        currentChannel = newChannel;
        if (player && player.loadVideoById) {
            player.loadVideoById(channels[currentChannel].id);
        }
        updateChannelDisplay();
        
        // Efeito visual de mudança de canal
        addChannelChangeEffect();
    }
}

// Efeito visual de mudança de canal
function addChannelChangeEffect() {
    const screenGlass = document.querySelector('.screen-glass');
    screenGlass.style.opacity = '0.3';
    setTimeout(() => {
        screenGlass.style.opacity = '1';
    }, 200);
}

// Canal anterior
function channelUp() {
    const newChannel = currentChannel - 1;
    if (newChannel < 0) {
        changeChannel(channels.length - 1);
    } else {
        changeChannel(newChannel);
    }
}

// Próximo canal
function channelDown() {
    const newChannel = currentChannel + 1;
    if (newChannel >= channels.length) {
        changeChannel(0);
    } else {
        changeChannel(newChannel);
    }
}

// Aumentar volume
function volumeUp() {
    if (currentVolume < 100) {
        currentVolume = Math.min(100, currentVolume + 10);
        if (player && player.setVolume) {
            player.setVolume(currentVolume);
            if (isMuted) {
                player.unMute();
                isMuted = false;
                updateMuteButton();
            }
        }
        showVolumeNotification(currentVolume);
    }
}

// Diminuir volume
function volumeDown() {
    if (currentVolume > 0) {
        currentVolume = Math.max(0, currentVolume - 10);
        if (player && player.setVolume) {
            player.setVolume(currentVolume);
        }
        showVolumeNotification(currentVolume);
    }
}

// Toggle Play/Pause
function togglePlayPause() {
    if (player && player.getPlayerState) {
        const state = player.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
            player.pauseVideo();
            isPlaying = false;
        } else {
            player.playVideo();
            isPlaying = true;
        }
    }
}

// Parar vídeo
function stopVideo() {
    if (player && player.stopVideo) {
        player.stopVideo();
        isPlaying = false;
    }
}

// Toggle Mute
function toggleMute() {
    if (player) {
        if (isMuted) {
            player.unMute();
            isMuted = false;
        } else {
            player.mute();
            isMuted = true;
        }
        updateMuteButton();
    }
}

// Atualizar botão de mute
function updateMuteButton() {
    if (isMuted) {
        muteBtn.innerHTML = '🔇';
    } else {
        muteBtn.innerHTML = '🔊';
    }
}

// Mostrar notificação de volume
function showVolumeNotification(volume) {
    // Remove notificação existente
    const existingNotification = document.querySelector('.volume-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = 'volume-notification';
    notification.textContent = `Volume: ${volume}%`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: #00ff00;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 12px;
        z-index: 1000;
        animation: fadeInOut 2s ease-in-out;
        border: 2px solid #00ff00;
        box-shadow: 0 0 20px rgba(0, 255, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Event Listeners
channelUpBtn.addEventListener('click', channelUp);
channelDownBtn.addEventListener('click', channelDown);
volumeUpBtn.addEventListener('click', volumeUp);
volumeDownBtn.addEventListener('click', volumeDown);
playPauseBtn.addEventListener('click', togglePlayPause);
stopBtn.addEventListener('click', stopVideo);
muteBtn.addEventListener('click', toggleMute);

// Atalhos de teclado
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            channelUp();
            break;
        case 'ArrowDown':
            e.preventDefault();
            channelDown();
            break;
        case 'ArrowRight':
            e.preventDefault();
            volumeUp();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            volumeDown();
            break;
        case ' ':
            e.preventDefault();
            togglePlayPause();
            break;
        case 'm':
        case 'M':
            e.preventDefault();
            toggleMute();
            break;
        case 's':
        case 'S':
            e.preventDefault();
            stopVideo();
            break;
    }
});

// Adicionar CSS para animação de notificação
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: translateY(-20px);
        }
        20% {
            opacity: 1;
            transform: translateY(0);
        }
        80% {
            opacity: 1;
            transform: translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Inicializar quando a página carregar
window.addEventListener('load', () => {
    loadYouTubeAPI();
});

// Tornar a função disponível globalmente para a API do YouTube
window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
