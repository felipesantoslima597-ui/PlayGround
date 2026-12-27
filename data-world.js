/* ÚLTIMA CONEXÃO — arquivos, e-mails, busca, mapas, notas, música, finais */
window.GAME_WORLD = {
  evidence: [
    { id: 'album', name: 'Álbum da Ala Sul', short: '6 fotos do incêndio e do ensaio Orval', app: 'gallery', icon: 'photo' },
    { id: 'audio', name: 'Gravação das 23h07', short: 'A última chamada: M é Miguel Vilela', app: 'recorder', icon: 'mic' },
    { id: 'payroll', name: 'Folha de pagamento', short: 'Nogueira e Marcelo Salles na folha do Aurora', app: 'files', icon: 'folder' },
    { id: 'camera', name: 'Flagrante da câmera 07', short: 'Lia está viva na sala 3 do Galpão 7', app: 'camera', icon: 'cam' },
    { id: 'letter', name: 'Carta de Otávio Salles', short: 'A ordem para queimar a Ala Sul', app: 'calculator', icon: 'calc' },
    { id: 'order', name: 'E-mail de Marcelo Salles', short: '“Resolva a jornalista até a meia-noite”', app: 'email', icon: 'mail' }
  ],

  files: {
    docs: {
      name: 'Documentos', icon: 'doc',
      files: [
        {
          id: 'f_pauta', name: 'pauta_orval.txt', kind: 'TXT', size: '2,1 KB', paper: true,
          title: 'PAUTA — PROJETO ORVAL',
          body: `<p><b>O FAROL · PAUTA CONFIDENCIAL</b><br><span class="muted">Repórter: Lia Monteiro · Atualizada em 17/12</span></p>
<p><b>O que é:</b> o Instituto Aurora testou o sedativo <b>Orval-7</b> em pacientes da Ala Sul sem consentimento. O ensaio foi suspenso em 2018, mas o dinheiro público continuou saindo.</p>
<p><b>O que falta:</b></p>
<p>1. A ficha do ensaio (está no álbum protegido).<br>2. A folha de pagamento que liga o delegado Rui Nogueira ao Instituto (Pasta 07).<br>3. Uma fonte que confirme a ordem para queimar o arquivo.</p>
<p><b>Fonte:</b> “M”. Nunca vi o rosto. Só usa um celular antigo. Diz que a irmã morreu na Ala Sul.</p>
<p><b>Frase de efeito:</b> “O fogo apagou os prontuários. Não apagou a conta.”</p>`
        },
        {
          id: 'f_contatos', name: 'contatos.txt', kind: 'TXT', size: '0,8 KB', paper: true,
          title: 'CONTATOS — NÃO PERDER',
          body: `<p><b>César Bittencourt</b> — editor do Farol. Reclama muito, publica quando a prova é boa.</p>
<p><b>M</b> — fonte. Só mensagens. Nunca ligar depois das 23h30. A linha é monitorada.</p>
<p><b>Rui Nogueira</b> — delegado. NÃO abrir o jogo. A assessoria dele vive ligando para a redação.</p>
<p><b>Otávio Salles</b> — presidente do Instituto Aurora. Janta no Hotel Mirante na véspera de Natal.</p>
<p><b>Dr. Elias</b> — legista. Não atende mais o telefone.</p>`
        },
        {
          id: 'f_rascunho', name: 'rascunho_materia.txt', kind: 'TXT', size: '3,4 KB', paper: true,
          title: 'A ALA QUE NINGUÉM QUER LEMBRAR',
          body: `<p><b>Por Lia Monteiro</b></p>
<p>Na noite de 8 de dezembro de 2018, catorze pessoas morreram no Bloco C da Ala Sul. O laudo oficial levou três dias e duas linhas: <i>curto-circuito</i>.</p>
<p>Quatro anos depois, a ficha de um ensaio clínico proibido aparece no lugar onde o arquivo deveria estar. O sedativo se chamava Orval-7. O laboratório era o Instituto Aurora. O dinheiro saía da prefeitura.</p>
<p>Não é uma história sobre fogo. É sobre o que se queima para continuar lucrando.</p>
<p><span class="muted">[FALTAM: folha de pagamento · carta da ordem · confirmação da fonte]</span></p>`
        }
      ]
    },
    downloads: {
      name: 'Downloads', icon: 'doc',
      files: [
        {
          id: 'f_laudo', name: 'laudo_incendio_08-12.pdf', kind: 'PDF', size: '412 KB', paper: true,
          title: 'LAUDO PERICIAL Nº 0812/2018 — INCÊNDIO NA ALA SUL',
          body: `<p><b>CONCLUSÃO:</b> o sinistro teve origem em falha elétrica no quadro de distribuição do Bloco C, sem indícios de ação humana.</p>
<p><b>VÍTIMAS:</b> 14 (catorze) pacientes internados.</p>
<p><b>OBSERVAÇÕES:</b> prontuários do período entre 01/11 e 08/12/2018 não foram localizados.</p>
<hr><p class="hand"><b>Anotação de Lia:</b> “Sem indícios de ação humana”? O vigia viu luzes no corredor antes das chamas. O quadro elétrico ficava no outro andar. E por que os prontuários sumiram antes do fogo?</p>`
        },
        {
          id: 'f_manual', name: 'manual_camera_07.pdf', kind: 'PDF', size: '186 KB', paper: true,
          title: 'CÂMERA 07 — SISTEMA LEGADO AURORA',
          body: `<p><b>Instalação:</b> Galpão 7 — doca leste.</p>
<p><b>Pareamento:</b> o código de acesso é o <b>número do imóvel</b> (4 dígitos, com zero à esquerda). Exemplo: imóvel nº 25 → 0025.</p>
<p><b>Cobertura:</b> sala 3, corredor da doca e portão leste. O DVR não foi migrado para a central nova.</p>
<p class="hand"><b>Anotação de Lia:</b> “O número do imóvel está no mapa e na foto do galpão.”</p>`
        }
      ]
    },
    pasta07: {
      name: 'Pasta 07', icon: 'lock', locked: true,
      files: [
        {
          id: 'f_folha', name: 'folha_pagamento_aurora.csv', kind: 'CSV', size: '6,7 KB', paper: true,
          title: 'INSTITUTO AURORA — FOLHA CONFIDENCIAL · NOV/2018',
          evidence: 'payroll',
          body: `<table class="csv"><thead><tr><th>Nome</th><th>Função</th><th>Benefício</th><th>Competência</th></tr></thead><tbody>
<tr><td>R. Nogueira</td><td>Assessoria Especial</td><td>R$ 80.000,00</td><td>11/2018</td></tr>
<tr><td>M. Salles</td><td>Logística e Segurança</td><td>R$ 45.000,00</td><td>11/2018</td></tr>
<tr><td>O. Salles</td><td>Presidência</td><td>R$ 62.000,00</td><td>11/2018</td></tr>
<tr><td>Ala Sul — Operações</td><td>Centro de custo</td><td>R$ 1.240.000,00</td><td>11/2018</td></tr>
</tbody></table>
<p class="small">Fonte: contabilidade paralela do Instituto Aurora. <b>R. Nogueira</b> = delegado Rui Nogueira. <b>M. Salles</b> = Marcelo Salles, irmão de Otávio Salles.</p>
<p class="hand"><b>Anotação de Lia:</b> “80 mil por mês para o chefe de polícia. A auditoria nunca ia chegar à Ala Sul.”</p>`
        },
        {
          id: 'f_escala', name: 'escala_galpao_7.pdf', kind: 'PDF', size: '94 KB', paper: true,
          title: 'ESCALA DE GUARDA — GALPÃO 7 · 24/12',
          body: `<table class="csv"><thead><tr><th>Turno</th><th>Responsável</th><th>Observação</th></tr></thead><tbody>
<tr><td>18h00–23h40</td><td>Marcelo Salles</td><td>Plantão normal · sala 3</td></tr>
<tr><td>23h40–00h10</td><td>—</td><td>PONTO CEGO · troca de veículo no Cais</td></tr>
<tr><td>00h15</td><td>Equipe Cais</td><td>Transferência da detida para o porto</td></tr>
</tbody></table>
<p class="small">Documento apreendido pela fonte M. A guarda abre uma janela de 30 minutos a partir das 23h40.</p>`
        },
        {
          id: 'f_backup', name: 'backup_ultima_chamada.txt', kind: 'TXT', size: '1,3 MB', paper: true, attachment: 'rec3',
          title: 'BACKUP — ÚLTIMA CHAMADA (23h07)',
          body: `<p><b>Anexo de áudio recuperado do celular descartável de Lia.</b></p>
<p>Duração: 1 min 18 s · Formato: .ogg · Origem: ligação recebida às 23h07 de 18/12.</p>
<p>Transcrição automática parcial: <i>“A senhora vai entrar sozinha… o M não vem…”</i></p>
<p class="hand"><b>Anotação de Lia:</b> “A voz não é da Marta. É de um homem. E ele falou o nome do Marcelo.”</p>
<p><b>O arquivo ainda não foi aberto no Gravador.</b></p>`
        }
      ]
    }
  },

  emails: [
    {
      id: 'mail_m', from: 'M', addr: 'm@conexaosegura.net', subject: 'Se algo der errado', time: '18 dez · 22h55', preview: 'Lia, se algo der errado, o backup está na Pasta 07…', initialUnread: false, avatar: 'm',
      body: `<p>Lia,</p><p>Se algo der errado, o backup está na <b>Pasta 07</b>. A senha é a hora da nossa última chamada — você sabe qual é.</p><p>Baixe o anexo e ouça a gravação antes de decidir qualquer coisa. Tem uma parte que eu não tive coragem de contar por mensagem.</p><p>Não confie na polícia. Não confie em ninguém de terno.</p><p>— M</p>`
    },
    {
      id: 'mail_cesar', from: 'César Bittencourt', addr: 'cesar@ofarol.com.br', subject: 'Pauta de domingo', time: '18 dez · 18h02', preview: 'A diretora quer a matéria do Orval até sexta. Sem laudo, não publico.', initialUnread: true, avatar: 'cesar',
      body: `<p>Lia,</p><p>A diretora quer a matéria do Orval até sexta. Sem laudo, não publico. Você sabe como o jurídico é.</p><p>E pare de responder às ligações do Instituto. Eles ofereceram “apoio institucional” para a nossa cobertura de saúde. Eu disse não. Duas vezes.</p><p>Se tiver algo que se sustente, me mande pelo canal seguro.</p><p>— César</p>`
    },
    {
      id: 'mail_aurora', from: 'Instituto Aurora', addr: 'eventos@institutoaurora.org', subject: 'Convite — Jantar de Natal do Instituto Aurora', time: '17 dez · 09h10', preview: 'Otávio Salles tem a honra de convidá-la para o jantar de Natal no Hotel Mirante…', initialUnread: false, avatar: 'aurora',
      body: `<img class="mail-logo" src="assets/art/logo-aurora.svg" alt="Instituto Aurora"><p>Otávio Salles tem a honra de convidá-la para o <b>Jantar de Natal do Instituto Aurora</b>.</p><p><b>24 de dezembro, 22h</b><br>Salão Panorâmico — Hotel Mirante</p><p>Traje esporte fino. Haverá coleta de donativos para as famílias da Ala Sul.</p><p><i>“Porque o Natal é tempo de recomeçar.”</i></p>`
    },
    {
      id: 'mail_cesar2', from: 'César Bittencourt', addr: 'cesar@ofarol.com.br', subject: 'Lia, me responda', time: '23 dez · 10h34', preview: 'A polícia diz que você sumiu. Me mande qualquer coisa. Por favor.', initialUnread: true, avatar: 'cesar',
      body: `<p>Lia,</p><p>A polícia diz que você sumiu. O Nogueira ligou aqui perguntando se você tinha deixado “material sigiloso” na redação. Eu disse que não.</p><p>Me mande qualquer coisa. Uma foto, uma linha, um sinal.</p><p>Se não for você lendo isto, eu sou o editor dela. O Instituto ofereceu dinheiro para engavetar a pauta e eu recusei. Ainda dá tempo.</p><p>— César</p>`
    },
    {
      id: 'mail_farol', from: 'O Farol — Assinaturas', addr: 'novidades@ofarol.com.br', subject: 'Boas festas e jornalismo que não para', time: '22 dez · 08h00', preview: 'Neste Natal, ofereça investigação de presente. Assinatura anual com 40% off.', initialUnread: false, avatar: 'farol',
      body: `<p>Neste Natal, ofereça <b>jornalismo que incomoda</b> de presente.</p><p>Assinatura anual do O Farol com 40% de desconto. Cancele quando quiser.</p><p class="small">Você recebe este e-mail porque assinou nossa newsletter. (Lia, você nunca abriu nenhum destes.)</p>`
    }
  ],

  newOrderEmail: {
    id: 'mail_order', from: 'Marcelo Salles', addr: 'm.salles@institutoaurora.org', subject: 'RE: ela está vendo', time: 'hoje · 23:56', preview: 'Ela está vendo a câmera 07. Feche o sinal. Resolva a jornalista até a meia-noite.', initialUnread: true, avatar: 'aurora', evidence: 'order',
    body: `<p>Rui,</p><p>Ela está vendo a câmera 07. Alguém conectou o celular da jornalista ao sistema antigo.</p><p><b>Feche o sinal e resolva a jornalista até a meia-noite.</b> Depois disso, não há mais nada para segurar: o Otávio embarca às 00h30.</p><p>— Marcelo</p><p class="small">Enviado de m.salles@institutoaurora.org · Responder a: r.nogueira@policiacivil.pc.gov.br</p>`
  },

  searchIndex: [
    {
      keys: ['instituto aurora', 'aurora', 'instituto'], title: 'Instituto Aurora | Transformando vidas desde 2012', url: 'institutoaurora.org', tag: 'Site oficial',
      snippet: 'Conheça os programas de saúde pública do Instituto Aurora em Porto Claro.',
      body: `<p>Fundado em <b>8 de dezembro de 2012</b>, o Instituto Aurora atua em parceria com a prefeitura na gestão de leitos e programas de saúde mental.</p><p>Presidente: <b>Otávio Salles</b>. Sede administrativa: Rua do Cais, 700. Unidade assistencial: <b>Ala Sul</b>.</p><p>“Transparência é o nosso melhor remédio.”</p>`
    },
    {
      keys: ['incendio na ala sul', 'incendio', 'ala sul', 'incendio ala'], title: 'Incêndio na Ala Sul completa quatro anos sem responsáveis', url: 'ofarol.com.br/arquivo/ala-sul', tag: 'Arquivo · O Farol',
      snippet: 'Laudo aponta curto-circuito; sobreviventes e famílias ainda cobram respostas.',
      body: `<p><b>08/12/2018</b> — Um incêndio no Bloco C da Ala Sul matou <b>14 pacientes</b> durante a madrugada. O laudo oficial concluiu “curto-circuito” em três dias.</p><p>A enfermeira <b>Marta Vilela</b> morreu ao tentar retirar pacientes da sala 3. O irmão, o bombeiro <b>Miguel Vilela</b>, salvou três pessoas e depois deixou a corporação.</p><p>Em 2019, Miguel denunciou que o alarme antichamas havia sido desligado. A denúncia foi arquivada.</p>`
    },
    {
      keys: ['projeto orval', 'orval', 'orval-7', 'ensaio'], title: 'Projeto Orval: teste clínico suspenso — documentos obtidos', url: 'ofarol.com.br/especial/orval', tag: 'Especial · O Farol',
      snippet: 'Sedativo experimental foi testado em 22 pacientes da Ala Sul em 07/12/2018.',
      body: `<p>O <b>Orval-7</b> foi apresentado como “ansiolítico de nova geração”. Os documentos mostram um ensaio sem consentimento, autorizado por <b>Otávio Salles</b> e testemunhado por <b>Rui Nogueira</b>.</p><p>Após quatro paradas cardíacas, o teste foi interrompido. Dois dias depois, o Bloco C pegou fogo. Nenhum prontuário foi encontrado.</p>`
    },
    {
      keys: ['galpao 7', 'galpao', 'rua do cais', 'cais 718'], title: 'Galpão 7, no Cais, é leiloado pelo Instituto Aurora', url: 'diariodocais.com.br/galpao-7', tag: 'Notícia local',
      snippet: 'Antigo depósito na Rua do Cais, 718, vai a leilão sigiloso na véspera de Natal.',
      body: `<p>O imóvel de número <b>718</b>, na <b>Rua do Cais</b>, foi comprado em 2016 pelo Instituto Aurora. O leilão está marcado para 24/12, às 00h30.</p><p>Moradores relatam movimento de carros pretos à noite. A guarda do local muda por volta das <b>23h40</b>. O sistema de câmeras é antigo: somente a <b>câmera 07</b> continua ativa.</p>`
    },
    {
      keys: ['marta vilela', 'marta', 'enfermeira'], title: 'Marta Vilela (1980–2018) — Nota de falecimento', url: 'ofarol.com.br/obituario/marta-vilela', tag: 'Obituário',
      snippet: 'Enfermeira da Ala Sul morreu no incêndio de 08/12. Deixou o irmão, Miguel.',
      body: `<p><b>Marta Vilela</b>, 38 anos, enfermeira do plantão noturno da Ala Sul, morreu na madrugada de 8 de dezembro de 2018.</p><p>Marta era conhecida por anotar tudo em um caderno que carregava no bolso do jaleco. O caderno nunca foi encontrado.</p><p>Deixou o irmão, <b>Miguel Vilela</b>, bombeiro.</p>`
    },
    {
      keys: ['miguel vilela', 'miguel', 'bombeiro'], title: 'Miguel Vilela: o bombeiro que denunciou o Aurora', url: 'ofarol.com.br/reportagem/miguel-vilela', tag: 'Reportagem',
      snippet: 'Após perder a irmã, Miguel trocou o bombeiro pela investigação. Hoje vive sob identidade reservada.',
      body: `<p><b>Miguel Vilela</b>, 34 anos, ex-capitão do Corpo de Bombeiros, foi o primeiro a entrar no Bloco C. Salvou três pacientes. Não conseguiu chegar à irmã, <b>Marta Vilela</b>.</p><p>Em 2019, denunciou o alarme desligado. Depois disso, passou a usar um celular antigo e a assinar apenas <b>“M”</b> — as iniciais que a irmã usava nos bilhetes do plantão.</p><p><i>“Ele não confia em instituições. Só em quem aparece quando é chamado.”</i></p>`
    },
    {
      keys: ['otavio salles', 'otavio', 'salles'], title: 'Otávio Salles — pré-candidato à prefeitura de Porto Claro', url: 'otaviosalles.com.br', tag: 'Site de campanha',
      snippet: '“Porto Claro merece cuidado.” Presidente do Instituto Aurora e ex-secretário de Saúde.',
      body: `<p><b>Otávio Salles</b>, 58 anos, ex-secretário municipal de Saúde e presidente do Instituto Aurora.</p><p>Na véspera de Natal, participa do jantar anual do Instituto no <b>Hotel Mirante</b>, às 22h. A imprensa não tem acesso ao salão.</p><p>Seu irmão, <b>Marcelo Salles</b>, é diretor de Logística do Instituto.</p>`
    },
    {
      keys: ['rui nogueira', 'nogueira', 'delegado', 'policia'], title: 'Delegado Rui Nogueira assume a Chefia da Polícia Civil', url: 'pc.portoclaro.gov.br/chefia', tag: 'Portal oficial',
      snippet: 'Nogueira comandou o inquérito do incêndio na Ala Sul e é parceiro do Instituto Aurora.',
      body: `<p><b>Rui Nogueira</b> é delegado de carreira e chefe da Polícia Civil de Porto Claro.</p><p>Foi responsável pelo inquérito do incêndio na Ala Sul (2018), concluído em 72 horas. Em 2019, foi contratado como “assessor especial” do <b>Instituto Aurora</b>.</p><p>Em entrevista recente: <i>“Não existe crime onde não existe prova.”</i></p>`
    }
  ],

  pois: [
    { id: 'farol', name: 'O Farol', x: 27, y: 39, kind: 'farol', address: 'Rua dos Tipógrafos, 42', desc: 'Redação do jornal O Farol. César Bittencourt está de plantão na véspera de Natal.', tag: 'Redação' },
    { id: 'mirante', name: 'Hotel Mirante', x: 80, y: 19, kind: 'hotel', address: 'Av. das Luzes, 1200', desc: 'Jantar de Natal do Instituto Aurora, 24/12 às 22h. Otávio Salles e convidados. Imprensa vetada.', tag: 'Jantar · 22h' },
    { id: 'delegacia', name: 'Delegacia Central', x: 49, y: 47, kind: 'delegacia', address: 'Praça da República, s/n', desc: 'Plantão do delegado Rui Nogueira. “Não confie na polícia.” — M.', tag: 'Polícia Civil' },
    { id: 'hospital', name: 'Antiga Ala Sul', x: 23, y: 64, kind: 'hospital', address: 'Av. da Saúde, 300 — Bloco C', desc: 'Interditada desde o incêndio de 08/12/2018. 14 vítimas. O arquivo foi reduzido a cinzas.', tag: 'Interditado' },
    { id: 'galpao', name: 'Galpão 7', x: 84, y: 79, kind: 'galpao', address: 'Rua do Cais, 718', desc: 'Antigo depósito do Instituto Aurora. Guarda muda às 23h40. Ponto cego até 00h10. Câmera 07 no sistema antigo.', tag: 'Destino · Cais' }
  ],

  notes: [
    {
      id: 'n_aurora', title: 'Aurora / Orval', color: '#ffd27a', date: '17 dez', readonly: true,
      body: `O Instituto Aurora testou o Orval-7 em 22 pacientes da Ala Sul em 07/12/2018. Quatro paradas. O prontuário sumiu.\n\nNo dia 08/12, a Ala Sul pegou fogo. 14 mortos. Laudo de curto-circuito em 72 horas.\n\nOtávio Salles preside o Instituto. O irmão dele, Marcelo, cuida da “logística”. A guarda do Galpão 7 muda às 23h40.`
    },
    {
      id: 'n_m', title: 'Quem é M?', color: '#9fe8dd', date: '16 dez', readonly: true,
      body: `Nunca vi o rosto. A voz ao telefone é rouca, de quem passou muito tempo perto de fumaça. Diz que era da Ala Sul.\n\nNão me pergunte por que confio nele. Pergunte por que ele ainda está vivo.\n\nUsa um celular antigo. Às vezes escreve como quem tem mais medo do que eu.`
    },
    {
      id: 'n_galpao', title: 'Galpão 7', color: '#a9d6ff', date: '16 dez', readonly: true,
      body: `Rua do Cais, 718. Antigo depósito do Aurora.\n\nA câmera 07 ainda está no sistema antigo. Código: o número do imóvel (sempre com zero à esquerda).\n\nA guarda muda às 23h40. Depois disso, o portão leste fica sem ninguém por meia hora.`
    },
    {
      id: 'n_cofre', title: 'Cofre', color: '#f5b7c8', date: '18 dez', readonly: true,
      body: `Não confio em senhas anotadas. Mas se eu esquecer:\n\nO que importa está no cofre escondido na calculadora. Digite o código e pressione “=”.\n\nQuatorze nomes. Oito de dezembro.\n\n(14 e 08 → 1408.)`
    },
    {
      id: 'n_voltar', title: 'Se eu não voltar', color: '#e7d8ff', date: '18 dez', readonly: true,
      body: `Publique tudo. Só não entregue o celular à polícia.\n\nCésar é teimoso, mas não é corrupto. Se a história se sustentar, ele publica.\n\nE não vá ao Galpão 7 sozinho. Nem confie em quem ligar dizendo que é M sem antes saber quem é M.`
    }
  ],

  tracks: [
    {
      id: 'tr_cais', title: 'Cais 718', artist: 'Lia Monteiro & Os Interinos', album: 'Porto Claro à Noite', duration: 198, mood: 'Synthwave lento', freq: 146.83, bpm: 82, pattern: [0, 7, 10, 12, 15, 12, 10, 7],
      lyrics: `A chuva lava o cais, mas ninguém apaga o que ardeu.\nQuatorze nomes sob a cinza, oito de dezembro pra lembrar.\nSome tudo, fecha a conta, o cofre espera 1408.\n\n[Nota do encarte: “Faixa 07. O número do imóvel virou refrão.”]`
    },
    {
      id: 'tr_aurora', title: 'Aurora', artist: 'Os Interinos', album: 'Porto Claro à Noite', duration: 242, mood: 'Ambiental', freq: 110.0, bpm: 62, pattern: [0, 5, 7, 12, 14, 12, 7, 5],
      lyrics: `Luzes verdes sobre o porto.\nNinguém olha para cima quando a cidade está com medo.\n\n[Instrumental — gravado no antigo estúdio da Ala Sul.]`
    },
    {
      id: 'tr_natal', title: 'Natal Sem Luz', artist: 'Lia Monteiro & Os Interinos', album: 'Porto Claro à Noite', duration: 167, mood: 'Indie folk', freq: 130.81, bpm: 94, pattern: [0, 4, 7, 9, 12, 9, 7, 4],
      lyrics: `A cidade acende as luzes em dezembro,\ne finge que não lembra de quem faltou.\nEu guardei o seu lugar à mesa.\nEu guardei a verdade num lugar melhor.`
    },
    {
      id: 'tr_meia', title: 'Meia-Noite em Porto Claro', artist: 'Os Interinos', album: 'Porto Claro à Noite', duration: 237, mood: 'Pós-punk', freq: 164.81, bpm: 108, pattern: [0, 3, 7, 10, 12, 10, 7, 3],
      lyrics: `Quando o relógio da estação bater meia-noite,\nquem ainda estiver na linha vai ouvir.\nNão desligue. Não desligue. Não desligue.\n\n[Última faixa do álbum. A bateria nunca termina — só corta.]`
    }
  ],

  endings: [
    {
      id: 'luzes', number: 1, title: 'LUZES SOBRE PORTO CLARO', kicker: 'A verdade não cabe em uma manchete só.', tone: 'good',
      headline: 'O FAROL · MANCHETE DE NATAL: “A NOITE EM QUE PORTO CLARO VIU A AURORA”',
      paragraphs: [
        'Você envia o dossiê para César, para a ouvidoria do Ministério Público e para uma rede de veículos independentes. Anexa o endereço do Galpão 7 e a transcrição da última chamada. Depois, manda uma única mensagem para M: “Publicado. Ela está na sala 3. Vá.”',
        'Às 00h07, o celular de Lia ilumina o galpão. Miguel Vilela derruba a porta dos fundos enquanto uma equipe de outro distrito — avisada pela reportagem, não por Nogueira — cerca o Cais. Marcelo Salles tenta queimar os cadernos. Não dá tempo. Lia é retirada viva, com um cobertor e o seu nome sussurrado na garganta.',
        'A carta de Otávio Salles, a folha de pagamento e o flagrante da câmera 07 rodam o país na manhã de Natal. Nogueira é afastado antes do café. Otávio é preso durante a ceia no Hotel Mirante. O Instituto Aurora vira sinônimo de vergonha.',
        'Miguel presta depoimento com o capuz abaixado. “M” era o jeito como Marta assinava os bilhetes do plantão. Ele manteve as iniciais para que ela continuasse na investigação. Na saída, aperta sua mão: “Você atendeu. Foi o suficiente.”'
      ]
    },
    {
      id: 'manchete', number: 2, title: 'A MANCHETE QUE SOBREVIVEU', kicker: 'A história saiu. Nem tudo saiu com ela.', tone: 'mixed',
      headline: 'O FAROL: “A ALA QUE NINGUÉM QUER LEMBRAR”',
      paragraphs: [
        'Você publica o que tem. César coloca a matéria no ar à 00h03, com o título “A ALA QUE NINGUÉM QUER LEMBRAR”. O país acorda com o nome de Otávio Salles entre os assuntos mais comentados.',
        'A pressão pública salva Lia. Uma equipe do Ministério Público encontra o Galpão 7 às 00h40. Ela está viva, desidratada, com um recorte de jornal no colo. Otávio Salles é preso. Marcelo, não.',
        'Mas faltam peças no quebra-cabeça. Sem todas as provas, o inquérito tem buracos. Rui Nogueira entrega o celular de plantão a um subordinado e jura que nunca recebeu um centavo. A ordem que o ligaria ao incêndio nunca aparece. Miguel some na confusão e deixa apenas uma mensagem: “Obrigado por não desistir. Ainda faltava uma peça.”',
        'Lia sobrevive. A verdade, também — mas pela metade. Há quem diga que meia verdade ainda é uma vitória. Você não tem tanta certeza.'
      ]
    },
    {
      id: 'fogo', number: 3, title: 'FOGO DE PALHA', kicker: 'Sem prova, a verdade é só um boato.', tone: 'bad',
      headline: 'NOTA DO INSTITUTO AURORA: “FATOIDE SEM FUNDAMENTO”',
      paragraphs: [
        'Você envia suas poucas pistas para César. Ele liga de volta às 23h58: “Isso não sustenta uma manchete. Vou segurar.” Você insiste. Ele publica uma nota de três parágrafos no site.',
        'A assessoria de Otávio Salles responde em onze minutos. Chama a nota de “factoide de uma jornalista desaparecida”. A carta de repúdio vem assinada por três veículos. Ninguém pergunta pelo Galpão 7.',
        'Às 00h20, a conta de Lia é apagada. O endereço do Cais some do mapa. Duas semanas depois, o Instituto Aurora recebe uma medalha por “transparência no terceiro setor”. A sala 3 é esvaziada. Não há mais ninguém para resgatar.',
        'Você ainda tem o celular. A bateria acaba às 03h14. Na tela preta, resta uma dúvida: quantas provas faltaram para mudar aquela noite?'
      ]
    },
    {
      id: 'queima', number: 4, title: 'QUEIMA DE ARQUIVO', kicker: 'Você entregou a chave de casa.', tone: 'bad',
      headline: 'DELEGACIA DE PORTO CLARO: “CASO LIA MONTEIRO É ARQUIVADO”',
      paragraphs: [
        'Você disca para a delegacia e diz que tem o celular de Lia Monteiro. O delegado Rui Nogueira atende pessoalmente. Voz calma. “Ótimo trabalho. Fique onde está. Nós vamos buscar.”',
        'A viatura chega em quatro minutos. Não é uma equipe de resgate. São dois homens à paisana, sem identificação. Recolhem o aparelho com luvas, agradecem e pedem que você não fale com a imprensa. “É melhor para a sua segurança.”',
        'Às 00h15, o Galpão 7 pega fogo. O laudo sai no dia 26: curto-circuito. Não há registro de Lia Monteiro no local. Miguel Vilela é encontrado a duas quadras, baleado, com uma pistola sem procedência na mão. O caso é encerrado como “tentativa de assalto seguida de morte”.',
        'Uma semana depois, uma carta sem remetente chega à sua casa. Dentro, uma foto sua dormindo. E uma única frase digitada: “Obrigado por cooperar.”'
      ]
    },
    {
      id: 'encontro', number: 5, title: 'O HOMEM DE CAPUZ', kicker: 'Você olhou nos olhos de M.', tone: 'good',
      headline: 'O FAROL: “ELES ENTRARAM PELO PORTÃO LESTE”',
      paragraphs: [
        'Antes de sair, você agenda o envio do dossiê para 00h10. Se não cancelar, César recebe tudo. Depois caminha até o Cais com o celular de Lia no bolso interno. Você conhece a história de Miguel Vilela. Sabe por que ele usa as iniciais da irmã.',
        'Ele está atrás do contêiner azul, encharcado, com uma lanterna e um pé de cabra. “Você demorou”, diz, e quase sorri. Os dois entram pelo portão leste às 23h59. A câmera 07 apaga às 00h00.',
        'A sala 3 cheira a mofo e café frio. Lia levanta a cabeça quando ouve a própria voz saindo do celular: “M não é quem você pensa.” Marcelo Salles aparece no corredor. Miguel o derruba com o cabo da lanterna. Vocês correm para o portão enquanto as sirenes — chamadas pelo envio automático — fecham o Cais.',
        'Otávio e Nogueira são presos na semana seguinte, graças ao dossiê que saiu sem você precisar apertar o botão. Lia escreve a matéria de capa. Miguel não quer aparecer. “M” continua sendo só uma letra no rodapé. Você sabe exatamente quem ela representa.'
      ]
    },
    {
      id: 'sem_sinal', number: 6, title: 'SEM SINAL', kicker: 'A conexão caiu às 23h59.', tone: 'bad',
      headline: 'PLANTÃO: “JORNALISTA E DESCONHECIDO DESAPARECEM NA VÉSPERA DE NATAL”',
      paragraphs: [
        'Você vai até o Galpão 7 com o que tem: um celular e a certeza de que Lia está em algum lugar ali dentro. A chuva esconde os passos. O portão leste está aberto. Tarde demais, você percebe que está aberto demais.',
        'A mulher na cadeira é Lia. Ao lado dela, um homem de capuz segura uma lanterna. “Você trouxe o celular. Ótimo.” A voz não combina com as mensagens. Não é Miguel. É um dos homens de Marcelo Salles usando a linha clonada de M para atrair quem tivesse a gravação.',
        'Você tenta correr. O celular é tomado da sua mão. A última coisa que você vê na tela é a chamada de M sendo encerrada: 23h59. Depois, o sinal cai. O galpão fica em silêncio. Na manhã de Natal, ninguém encontra Lia. Nem você.',
        'O Instituto Aurora divulga uma nota de pesar pelo “desaparecimento de uma colaboradora”. A câmera 07 volta a funcionar às 06h00. Não há ninguém na sala 3.'
      ]
    },
    {
      id: 'silencio', number: 7, title: 'SILÊNCIO DE DEZEMBRO', kicker: 'Nenhum ruído. Nenhum rastro.', tone: 'dark',
      headline: 'SEM NOTA. SEM CORPO. SEM CASO.',
      paragraphs: [
        'Você desliga o celular, retira o chip e quebra o aparelho com o salto do sapato. Joga os pedaços em três bueiros diferentes da Praça da Estação. A chuva lava o resto. Ninguém vai rastrear nada. Nem você.',
        'Na manhã de Natal, os jornais noticiam que Lia Monteiro continua desaparecida. O Instituto Aurora abre o galpão para uma missa de Natal. A câmera 07 exibe uma sala vazia. A sala 3 foi pintada de novo.',
        'Ninguém liga. Não há prêmio, nem punição. Só o silêncio. Você troca de número, de bairro, de assunto. Às vezes sonha com uma cadeira de metal e uma chuva que não para.',
        'Na noite de 24 de dezembro do ano seguinte, um celular desconhecido vibra na sua mesa. A tela acende: “M: Se você está lendo isto, a Lia confiou em você.” Você não atende. O silêncio também é uma escolha. Só não é a única.'
      ]
    }
  ]
};
