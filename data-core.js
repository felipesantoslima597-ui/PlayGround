/* ÚLTIMA CONEXÃO — conteúdo base (apps, conversas, calendário, galeria, gravador) */
window.GAME_CORE = {
  apps: [
    { id: 'messages', name: 'Mensagens', short: 'Mensagens', icon: 'chat', c1: '#3fe0a0', c2: '#0b8f72' },
    { id: 'gallery', name: 'Galeria', short: 'Galeria', icon: 'photo', c1: '#ffbf63', c2: '#e5526c' },
    { id: 'recorder', name: 'Gravador', short: 'Gravador', icon: 'mic', c1: '#ff7188', c2: '#b5164a' },
    { id: 'files', name: 'Arquivos', short: 'Arquivos', icon: 'folder', c1: '#74d0ff', c2: '#1f6fa8' },
    { id: 'email', name: 'E-mail', short: 'E-mail', icon: 'mail', c1: '#ffd166', c2: '#e9762b' },
    { id: 'search', name: 'Bússola', short: 'Pesquisa', icon: 'compass', c1: '#8ee0f0', c2: '#1f82b8' },
    { id: 'maps', name: 'Mapas', short: 'Mapas', icon: 'pin', c1: '#7fe0a8', c2: '#1f7d58' },
    { id: 'calendar', name: 'Calendário', short: 'Calendário', icon: 'calendar', c1: '#fbfbf7', c2: '#d9dee4' },
    { id: 'diary', name: 'Diário', short: 'Diário', icon: 'book', c1: '#c39bff', c2: '#6442a8' },
    { id: 'phone', name: 'Telefone', short: 'Telefone', icon: 'phone', c1: '#62e68e', c2: '#128a4d' },
    { id: 'camera', name: 'Câmera 07', short: 'Câmera', icon: 'cam', c1: '#b4c0c9', c2: '#394954' },
    { id: 'notes', name: 'Notas', short: 'Notas', icon: 'note', c1: '#ffe17a', c2: '#d5971d' },
    { id: 'music', name: 'Música', short: 'Música', icon: 'music', c1: '#ff94bd', c2: '#a8197f' },
    { id: 'calculator', name: 'Calculadora', short: 'Calculadora', icon: 'calc', c1: '#b8c4c9', c2: '#3f4f5c' },
    { id: 'clock', name: 'Relógio', short: 'Relógio', icon: 'clock', c1: '#7fe7f2', c2: '#096a9a' },
    { id: 'weather', name: 'Clima', short: 'Clima', icon: 'weather', c1: '#9bd4ff', c2: '#3a66c4' },
    { id: 'settings', name: 'Configurações', short: 'Ajustes', icon: 'gear', c1: '#c4ccd4', c2: '#596571' }
  ],

  mHistory: [
    { from: 'm', text: 'Lia, eles levaram os cadernos. Você tem quarenta minutos.', time: '22:41', day: '18 dez' },
    { from: 'me', text: 'O backup está seguro?', time: '22:43', day: '18 dez' },
    { from: 'm', text: 'Na Pasta 07. A senha é a hora da nossa última chamada. Não anote nada.', time: '22:44', day: '18 dez' },
    { from: 'me', text: 'E o álbum?', time: '22:46', day: '18 dez' },
    { from: 'm', text: 'Trancado. A senha é o dia em que a Ala Sul virou cinza. Está no calendário.', time: '22:47', day: '18 dez' },
    { from: 'm', text: 'Se eu não aparecer, não venha me procurar. Publique.', time: '23:02', day: '18 dez' },
    { from: 'me', text: 'M, tem alguém batendo na porta.', time: '23:09', day: '18 dez' },
    { from: 'm', text: 'Não abra. Apague o histórico.', time: '23:10', day: '18 dez' }
  ],

  mStarters: [
    { id: 'who', q: 'Quem é você?', a: 'Alguém que trabalhou na Ala Sul tempo demais para acreditar em coincidências. Abra o álbum protegido. A data está no calendário.' },
    { id: 'what', q: 'O que aconteceu com a Lia?', a: 'Ela foi levar uma cópia do dossiê ao Galpão 7 e não voltou. O celular dela é a única coisa que eles não acharam. Use-o.' },
    { id: 'trust', q: 'Não confio em você.', a: 'Ótimo. Eu também não confio em quem atende um celular alheio às 23h47. Prove que está do nosso lado: abra o álbum e a Pasta 07.' }
  ],

  cesarHistory: [
    { from: 'them', text: 'Lia, a diretora quer a matéria do Orval até sexta. Sem laudo, não publico.', time: '19:02', day: '17 dez' },
    { from: 'me', text: 'Vou ter o laudo hoje. Se eu não aparecer amanhã, procure a Pasta 07.', time: '19:14', day: '18 dez' },
    { from: 'them', text: 'Você está me assustando. Onde você está?', time: '19:16', day: '18 dez' },
    { from: 'them', text: 'Lia, por favor. A polícia diz que você sumiu. Me mande qualquer coisa.', time: '10:30', day: '23 dez' }
  ],

  cesarNew: {
    from: 'them', text: 'Se alguém está com o celular dela: eu sou o editor da Lia. O Instituto ofereceu dinheiro para a redação engavetar a pauta. Eu recusei. Se tiver prova, envie. Ainda dá tempo de virar manchete.', time: '23:48', day: 'hoje'
  },

  calendar: {
    month: 11, year: 2026, monthName: 'Dezembro', today: 24,
    events: {
      8: { kind: 'memorial', title: 'Incêndio na Ala Sul — 4 anos', text: '14 nomes. Não deixar esquecer. O aniversário da noite em que o Projeto Aurora nasceu das cinzas.' },
      12: { kind: 'natal', title: 'Confraternização do Farol', text: '20h — Sorteio de amigo oculto. César vai reclamar do peru.' },
      15: { kind: 'task', title: 'Reunião com César', text: 'Pauta Orval. Ele quer o laudo antes de qualquer coisa.' },
      18: { kind: 'critical', title: 'ENTREGA — 23h30', text: 'Galpão 7. Não levar o celular pessoal. Levar o descartável e a cópia da gravação.' },
      21: { kind: 'task', title: 'Ligar para M — ramal seguro', text: 'Riscado. A linha não responde desde a noite do dia 18.' },
      24: { kind: 'critical', title: '23h55 — Última conexão', text: 'Tudo ou nada. Se eu não voltar, é hoje que a história sai.' },
      25: { kind: 'natal', title: 'Natal', text: 'Almoço na casa de César, 13h. (Se eu estiver viva.)' }
    }
  },

  photos: [
    { id: 'p_ponte', src: 'assets/photos/porto_ponte.svg', title: 'Ponte sobre o Rio Claro', date: '02 dez', protected: false, caption: 'A cidade fica mais honesta quando chove. Foto do arquivo pessoal.' },
    { id: 'p_redacao', src: 'assets/photos/porto_redacao.svg', title: 'Plantão no Farol', date: '09 dez', protected: false, caption: 'Mesas vazias às 23h. César diz que a redação é o melhor detector de mentiras da cidade.' },
    { id: 'p_chuva', src: 'assets/photos/porto_chuva.svg', title: 'Janela do 7º andar', date: '11 dez', protected: false, caption: 'Chuva de dezembro. As luzes do Cais parecem dados de um jogo que ninguém sabe as regras.' },
    { id: 'p_mercado', src: 'assets/photos/porto_mercado.svg', title: 'Feira de Natal', date: '12 dez', protected: false, caption: 'Comprei um cachecol vermelho e um caderno novo. O caderno durou três dias.' },
    { id: 'p_cafe', src: 'assets/photos/porto_cafe.svg', title: 'Café das 4 da manhã', date: '15 dez', protected: false, caption: 'Café, caneta e a mesma pergunta: por que ninguém ligou os pontos? Agora eu liguei.' },
    { id: 'p_gato', src: 'assets/photos/porto_gato.svg', title: 'Aurora (a gata)', date: '17 dez', protected: false, caption: 'A vizinha disse que ela some à noite. Sábia.' },

    { id: 'a_incendio', src: 'assets/photos/prova_incendio.svg', title: 'Incêndio na Ala Sul', date: '08 dez 2018', protected: true, caption: 'A fumaça começou às 02h10. O laudo oficial falou em curto-circuito. O vigia disse que viu luzes antes. 14 pessoas não saíram.' },
    { id: 'a_marta', src: 'assets/photos/prova_marta.svg', title: 'Marta Vilela, enfermeira', date: 'out 2026', protected: true, caption: 'Marta me procurou em outubro. Disse que guardou os frascos de Orval e que “o M sabe onde está o resto”. Ela já estava com medo quando tirou esta foto.' },
    { id: 'a_orval', src: 'assets/photos/prova_orval.svg', title: 'Ficha do ensaio Orval-7', date: '07 dez 2018', protected: true, caption: 'O primeiro teste foi em 07/12/2018, em 22 pacientes sem termo de consentimento. Quatro paradas cardíacas. Nenhuma linha no prontuário.' },
    { id: 'a_galpao', src: 'assets/photos/prova_galpao.svg', title: 'Galpão 7', date: '16 dez', protected: true, caption: 'O antigo depósito do Aurora, na Rua do Cais, 718. A câmera 07 ainda usa o sistema antigo. A guarda muda às 23h40.' },
    { id: 'a_encontro', src: 'assets/photos/prova_encontro.svg', title: 'Encontro na doca', date: '07 dez 2018', protected: true, caption: 'Otávio Salles e Marcelo Salles no Galpão 7, na véspera do incêndio. O envelope trocado nunca foi encontrado. O relógio de Otávio marca 22h48.' },
    { id: 'a_bilhete', src: 'assets/photos/prova_bilhete.svg', title: 'Recado no álbum', date: '18 dez', protected: true, caption: '“M não é quem você pensa. Ouça a gravação.” — L.' }
  ],

  recordings: [
    {
      id: 'rec1', title: 'Nota 01 — antes da entrega', short: 'Nota 01', date: '18 dez · 22h38', duration: '0:42', approx: 42, voice: 'Lia Monteiro',
      segments: [
        { speaker: 'Lia', text: 'Teste. Hoje é dezoito de dezembro. César queria a matéria pronta até sexta, mas eu não vou entregar nada sem o laudo do Orval.' },
        { speaker: 'Lia', text: 'O M marcou a entrega no Galpão 7 às onze e meia. Disse para eu não levar o celular pessoal. Este aqui é o descartável.' },
        { speaker: 'Lia', text: 'Se algo der errado, a cópia está na Pasta 07. A senha é a hora da nossa última chamada.' }
      ]
    },
    {
      id: 'rec2', title: 'Nota 02 — a ligação das 22h51', short: 'Nota 02', date: '18 dez · 22h51', duration: '0:26', approx: 26, voice: 'Lia Monteiro',
      segments: [
        { speaker: 'Lia', text: 'Liguei para o M. Quatro minutos. Ele parecia com pressa. Disse que a guarda do galpão muda às 23h40 e que a câmera 07 ainda está no sistema antigo.' },
        { speaker: 'Lia', text: 'Código? O número do imóvel. Sempre o número do imóvel.' }
      ]
    },
    {
      id: 'rec3', title: 'Última chamada — 23h07', short: 'Última chamada', date: '18 dez · 23h07', duration: '1:18', approx: 64, voice: 'Lia + voz não identificada',
      segments: [
        { speaker: 'Lia', text: 'Isto é o que eu consegui recuperar da ligação das 23h07. A voz não é da Marta. É de um homem.' },
        { speaker: 'Voz', text: 'A senhora vai entrar sozinha. O M não vem. A sala 3 é logo depois da doca.' },
        { speaker: 'Lia', text: 'Ele achou que eu tinha desligado. Ouvi quando falou com outra pessoa.' },
        { speaker: 'Voz', text: 'Marcelo, a isca está na sala 3. O Otávio quer a gravação antes da meia-noite.' },
        { speaker: 'Lia', text: 'M não é a Marta. A Marta Vilela morreu no incêndio da Ala Sul. Quem manda as mensagens é Miguel, o irmão dela. Ele era bombeiro. Foi ele quem tirou três pessoas de lá. E foi ele quem me achou.' },
        { speaker: 'Lia', text: 'Se eu não sair daqui, o que importa está no cofre da calculadora. Quatorze mortos. Oito de dezembro. Um, quatro, zero, oito.' }
      ]
    },
    {
      id: 'rec4', title: 'Áudio do cofre — Otávio Salles', short: 'Áudio do cofre', date: '07 dez 2018 · 21h56', duration: '0:11', approx: 16, voice: 'Otávio Salles',
      segments: [
        { speaker: 'Otávio', text: 'Rui, se a auditoria chegar à Ala Sul, queime tudo. Nada pode sobrar. Nem testemunha.' }
      ]
    }
  ]
};
