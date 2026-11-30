(function () {
  "use strict";

  const cases = [
    {
      slug: "terra-na-parada",
      title: "Terra na Parada LGBTQIA+",
      client: "Terra",
      nucleus: "eventos",
      nucleusLabel: "Ativação",
      type: "Ativação cultural",
      location: "São Paulo",
      lead: "Diversidade, inclusão e marca em um encontro na Parada LGBTQIA+ de São Paulo.",
      body: ["O Terra participou da Parada LGBTQIA+ em São Paulo com uma ativação que aproximou a marca do público do evento."],
      facts: [],
      images: ["/assets/images/cases/terra-na-parada.webp"]
    },
    {
      slug: "lancamento-itaipava-premium",
      title: "Itaipava Premium",
      client: "Grupo Petrópolis",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Lançamento de produto",
      location: "Casa das Caldeiras, São Paulo",
      lead: "Um lançamento que reuniu a equipe de vendas e seus clientes na Casa das Caldeiras.",
      body: ["A Expertise criou um evento para apresentar a Itaipava Premium e aproximar o time comercial do Grupo Petrópolis dos proprietários de bares. A programação reuniu cenografia, show e coquetel."],
      facts: [{ value: "200", label: "proprietários de bares, além de seus acompanhantes" }],
      images: ["/assets/images/cases/itaipava-lancamento.webp"]
    },
    {
      slug: "vivo-rio-pro-wsl",
      title: "Vivo Rio Pro / WSL",
      client: "Vivo",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Estande e ativação esportiva",
      year: "2023–2025",
      location: "Saquarema, Rio de Janeiro",
      lead: "Um espaço proprietário que levou a Vivo e a OVVI para dentro do lifestyle do surfe.",
      body: [
        "Para a etapa da Liga Mundial de Surfe em Saquarema, a Expertise criou e produziu o Parador Vivo: uma experiência de marca com mais de 115 m², linguagem rústica e soluções contemporâneas para aproximar a Vivo e a OVVI do público do esporte.",
        "Loja OVVI, lounge de carregamento, jogos, brindes e encontros com Ítalo Ferreira e Gabriel Medina transformaram o espaço em ponto de convivência para os fãs. O projeto recebeu Ouro no Prêmio Caio 2023 na categoria Estandes e Ambientes Cenográficos de médio porte."
      ],
      facts: [
        { value: "115+ m²", label: "espaço exclusivo da marca" },
        { value: "Ouro", label: "Prêmio Caio 2023" }
      ],
      images: [
        "/assets/images/cases/material/vivo-rio-pro-wsl/gallery-03.webp",
        "/assets/images/cases/material/vivo-rio-pro-wsl/gallery-02.webp",
        "/assets/images/cases/material/vivo-rio-pro-wsl/cover.webp"
      ],
      presentation: {
        mode: "pair",
        hero: [
          { index: 2, fit: "contain", ratio: "1 / 1", position: "50% 50%" }
        ],
        gallery: [
          { index: 1, fit: "contain", span: "half", ratio: "3 / 4", position: "50% 50%" },
          { index: 0, fit: "contain", span: "half", ratio: "3 / 4", position: "50% 50%" }
        ]
      },
      video: "oQvpN2TA3cg"
    },
    {
      slug: "convencao-adium",
      title: "Convenção Adium",
      client: "Adium",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Convenção",
      lead: "Uma convenção de vendas inspirada no esporte e na força das conquistas coletivas.",
      body: [
        "A Expertise concebeu e executou a Convenção de Vendas Adium a partir do conceito “Imparáveis”, construído sobre união, confiança e energia coletiva.",
        "Durante cinco dias, 550 participantes viveram uma programação que combinou plenária principal, conteúdos estratégicos, treinamentos, dinâmicas interativas e seis oficinas com cenografia própria, além do lançamento dos desafios para 2026."
      ],
      facts: [
        { value: "5 dias", label: "de imersão" },
        { value: "550", label: "participantes" },
        { value: "6", label: "oficinas de treinamento" }
      ],
      images: [
        "/assets/images/cases/material/adium/cover.webp",
        "/assets/images/cases/material/adium/gallery-02.webp",
        "/assets/images/cases/material/adium/gallery-03.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "3 / 2", position: "50% 50%" }
        ],
        gallery: [
          { index: 1, fit: "cover", span: "half", ratio: "5 / 4", position: "50% 50%" },
          { index: 2, fit: "cover", span: "wide", ratio: "3 / 2", position: "50% 50%" }
        ]
      },
      video: "dU75t8lX1rM"
    },
    {
      slug: "convencao-pepsico",
      title: "Convenção PepsiCo",
      client: "PepsiCo",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Convenção",
      location: "Hotel Jequitimar, Guarujá",
      lead: "Estratégia, engajamento e entretenimento no ritmo de uma grande competição.",
      body: [
        "Inspirada no conceito “Gigantes pelo Hexa”, a convenção levou o universo do futebol ao Hotel Jequitimar Guarujá Resort & Spa. A experiência conectou conteúdo corporativo e entretenimento em uma ambientação imersiva.",
        "A entrega incluiu 14 estandes de produtos, cada um com identidade visual e ativações específicas para representar as diferentes marcas do portfólio PepsiCo."
      ],
      facts: [
        { value: "14", label: "estandes de produtos" }
      ],
      images: [
        "/assets/images/cases/material/pepsico/cover.webp",
        "/assets/images/cases/material/pepsico/gallery-02.webp",
        "/assets/images/cases/material/pepsico/gallery-03.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "3 / 2", position: "50% 50%" }
        ],
        gallery: [
          { index: 1, fit: "cover", span: "half", ratio: "3 / 2", position: "50% 50%" },
          { index: 2, fit: "cover", span: "half", ratio: "3 / 2", position: "50% 50%" }
        ]
      },
      credit: "Fotos: Aivan Moura / Casa 4 Estúdio"
    },
    {
      slug: "encontro-stryker",
      title: "Encontro de Vendas Stryker",
      client: "Stryker",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Encontro de vendas",
      location: "Cancún, México",
      lead: "Uma jornada latino-americana que conectou estratégia, relacionamento e celebração.",
      body: [
        "A Expertise realizou o Encontro de Vendas da Stryker América Latina em Cancún, reunindo cerca de 260 líderes e profissionais comerciais.",
        "A agência conduziu a operação completa, da logística à produção, para entregar uma experiência integrada e coerente com o posicionamento premium da marca."
      ],
      facts: [
        { value: "≈260", label: "participantes da América Latina" }
      ],
      images: [
        "/assets/images/cases/material/stryker/gallery-02.webp",
        "/assets/images/cases/material/stryker/cover.webp",
        "/assets/images/cases/material/stryker/gallery-03.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 1, fit: "cover", ratio: "3 / 2", position: "50% 50%" }
        ],
        gallery: [
          { index: 0, fit: "cover", span: "half", ratio: "3 / 2", position: "50% 50%" },
          { index: 2, fit: "cover", span: "wide", ratio: "3 / 2", position: "50% 50%" }
        ]
      }
    },
    {
      slug: "vivo-lollapalooza",
      title: "Vivo no Lollapalooza",
      client: "Vivo",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Ativação em festival",
      year: "2023",
      location: "Autódromo de Interlagos, São Paulo",
      lead: "A estreia da Vivo no festival ganhou dois espaços feitos para viver, registrar e compartilhar.",
      body: [
        "Na primeira participação da Vivo no Lollapalooza Brasil, a Expertise traduziu a presença da marca em experiências criativas, imersivas e pensadas para gerar conteúdo espontâneo.",
        "Dois espaços exclusivos dentro do Autódromo de Interlagos criaram pontos de contato autênticos entre a Vivo e o público do festival."
      ],
      facts: [
        { value: "2", label: "espaços exclusivos" }
      ],
      images: [
        "/assets/images/cases/material/vivo-lollapalooza/cover.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "4 / 3", position: "50% 50%" }
        ],
        gallery: []
      },
      video: "WsBdFXxtwXg"
    },
    {
      slug: "vivo-super-crown-sls",
      title: "Vivo no Super Crown SLS",
      client: "Vivo",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Ativação esportiva",
      location: "Ginásio do Ibirapuera, São Paulo",
      lead: "Uma ativação que virou pista e colocou o público perto do skate street.",
      body: [
        "Para o Super Crown SLS, a Expertise transformou uma megaestrutura de 5 × 5 metros em pista de skate, criando um espaço de experimentação para o público no Ginásio do Ibirapuera.",
        "Promotores, brigadistas e monitores profissionais acompanharam a experiência. A ativação também recebeu Rayssa Leal, atleta patrocinada pela Vivo, para uma sessão de autógrafos e fotos."
      ],
      facts: [
        { value: "5 × 5 m", label: "de estrutura transformada em pista" }
      ],
      images: [
        "/assets/images/cases/material/skate-rayssa/cover.webp"
      ],
      presentation: {
        mode: "contained",
        hero: [
          { index: 0, fit: "contain", ratio: "1 / 1", position: "50% 50%" }
        ],
        gallery: []
      }
    },
    {
      slug: "trio-vivo-parada",
      title: "Trio Vivo na Parada LGBTQIAPN+",
      client: "Vivo",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Ativação cultural",
      location: "Avenida Paulista, São Paulo",
      lead: "Música, representatividade e presença de marca em uma das maiores celebrações do país.",
      body: [
        "A Expertise criou e executou o projeto completo do trio elétrico da Vivo na 28ª Parada LGBTQIAPN+ de São Paulo.",
        "Com Pabllo Vittar como atração principal, o trio levou a marca para a Avenida Paulista e distribuiu mais de mil brindes personalizados ao público, reforçando mensagens de inclusão, respeito e diversidade."
      ],
      facts: [
        { value: "1.000+", label: "brindes personalizados" },
        { value: "28ª", label: "edição da Parada de São Paulo" }
      ],
      images: [
        "/assets/images/cases/material/trio-vivo/gallery-02.webp",
        "/assets/images/cases/material/trio-vivo/cover.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 1, fit: "cover", ratio: "3 / 2", position: "50% 50%" }
        ],
        gallery: [
          { index: 0, fit: "cover", span: "wide", ratio: "10 / 9", position: "50% 50%" }
        ]
      }
    },
    {
      slug: "firestone-agrishow",
      title: "Estande Firestone na Agrishow",
      client: "Firestone",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Estande em feira",
      year: "2024",
      lead: "Um showroom aberto que reuniu produto, hospitalidade e interação em plena Agrishow.",
      body: [
        "A Expertise criou um espaço personalizado para a Firestone na Agrishow 2024. Pneus expostos ao redor formaram um showroom ao ar livre, enquanto a área interna recebeu público, gerentes e revendedores com sala de reuniões, climatização e paisagismo.",
        "A experiência incluiu um pneu instagramável, quiz, brindes e uma equipe dedicada à recepção e condução das atividades. Em quatro dias, mais de 400 pessoas passaram pelo estande."
      ],
      facts: [
        { value: "400+", label: "visitantes" },
        { value: "4 dias", label: "de evento" }
      ],
      images: [
        "/assets/images/cases/material/firestone-agrishow/cover.webp"
      ],
      presentation: {
        mode: "contained",
        hero: [
          { index: 0, fit: "contain", ratio: "3 / 4", position: "50% 50%" }
        ],
        gallery: []
      },
      video: "y6i2y2uPXbE"
    },
    {
      slug: "terra-verao",
      title: "Terra Verão",
      client: "Terra",
      nucleus: "eventos",
      nucleusLabel: "Eventos",
      type: "Ativação de marca",
      year: "2025",
      location: "Parque Villa-Lobos, São Paulo",
      lead: "Os pilares editoriais do Terra transformados em um circuito gratuito de experiências reais.",
      body: [
        "Nos dias 8 e 9 de fevereiro de 2025, o Terra Verão reuniu saúde, beleza, esportes, culinária e entretenimento no Parque Villa-Lobos. Amazon, Bluefit, Sabesp, Vida nos 30 e Arno participaram da programação, que começou com oficina de corrida e terminou com um sunset ao som do DJ Sabota.",
        "A Expertise conduziu o projeto do briefing à operação: escolha do local, mecânicas de ativação, cenografia, inscrições, logística e comunicação com público e parceiros. O circuito recebeu Prata no Prêmio Caio 2025, na categoria Evento Esportivo."
      ],
      facts: [
        { value: "2 dias", label: "de programação" },
        { value: "Prata", label: "Prêmio Caio 2025" }
      ],
      images: [
        "/assets/images/cases/material/terra-verao/cover.webp",
        "/assets/images/cases/material/terra-verao/gallery-02.webp",
        "/assets/images/cases/material/terra-verao/gallery-03.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "3 / 2", position: "50% 50%" }
        ],
        gallery: [
          { index: 1, fit: "cover", span: "half", ratio: "3 / 2", position: "50% 50%" },
          { index: 2, fit: "cover", span: "half", ratio: "3 / 2", position: "50% 50%" }
        ]
      },
      credit: "Fotos: Jonatas Marques"
    },
    {
      slug: "liga-nescau",
      title: "Liga Esportiva Nescau",
      client: "Nescau",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Ativação no ponto de venda",
      lead: "O esporte saiu das quadras e chegou aos pontos de venda com experimentação e movimento.",
      body: [
        "Durante a Liga Esportiva Nescau, a Expertise criou estruturas personalizadas nos pontos de venda das cidades que receberam a competição.",
        "Chute a gol, basquete e simulador de skate aproximaram o público do universo esportivo, enquanto a degustação de Nescau completou a experiência."
      ],
      facts: [],
      images: [
        "/assets/images/cases/material/liga-nescau/cover.webp",
        "/assets/images/cases/material/liga-nescau/gallery-02.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 1, fit: "cover", ratio: "4 / 3", position: "50% 50%" }
        ],
        gallery: [
          { index: 0, fit: "contain", span: "detail", ratio: "3 / 4", position: "50% 50%" }
        ]
      },
      video: "KKmvEBmATBob"
    },
    {
      slug: "portal-leve-mais-nestle",
      title: "Portal Leve Mais Nestlé",
      client: "Nestlé",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Ativação no ponto de venda",
      location: "Brasil",
      lead: "Uma entrada de alto impacto para organizar o portfólio e convidar o shopper à descoberta.",
      body: [
        "O Portal Leve Mais Nestlé foi criado para ampliar o reconhecimento da marca e estimular o ticket médio. A estrutura simulava uma entrada para o universo Nestlé, com iluminação em LED, comunicação promocional e exposição de diferentes categorias do portfólio.",
        "Produzido em polionda modular e replicável, o portal tinha leitura em 360° e foi instalado em 600 lojas pelo país, garantindo escala e consistência visual à campanha."
      ],
      facts: [
        { value: "600", label: "lojas ativadas" },
        { value: "360°", label: "de visibilidade do portal no PDV" }
      ],
      images: [
        "/assets/images/cases/material/portal-leve-mais/gallery-02.webp",
        "/assets/images/cases/material/portal-leve-mais/cover.webp"
      ],
      presentation: {
        mode: "pair",
        hero: [
          { index: 1, fit: "contain", ratio: "4 / 5", position: "50% 50%" },
          { index: 0, fit: "contain", ratio: "3 / 4", position: "50% 50%" }
        ],
        gallery: []
      },
      video: "O-ludql-V3c"
    },
    {
      slug: "mega-exposicao-nestle",
      title: "Mega Exposição Nestlé",
      client: "Nestlé",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Ativação no ponto de venda",
      location: "Sul e Minas Gerais",
      lead: "A temporada de inverno virou uma grande vitrine temática dentro do varejo.",
      body: [
        "A Mega Exposição “Arraiá de Ofertas — O Maior São João da Nestlé” levou cenografia temática, bandeirolas e referências de barracas típicas aos pontos de venda durante as festas juninas e o inverno.",
        "Com estrutura padronizada, identidade visual vibrante e alta densidade de produtos, a ação foi implementada em 500 lojas das regiões Sul e de Minas Gerais."
      ],
      facts: [
        { value: "500", label: "lojas ativadas" }
      ],
      images: [
        "/assets/images/cases/material/mega-exposicao/gallery-03.webp",
        "/assets/images/cases/material/mega-exposicao/cover.webp",
        "/assets/images/cases/material/mega-exposicao/gallery-02.webp",
        "/assets/images/cases/material/mega-exposicao/gallery-04.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "3 / 2", position: "50% 50%" }
        ],
        gallery: [
          { index: 1, fit: "cover", span: "half", ratio: "6 / 5", position: "50% 50%" },
          { index: 3, fit: "contain", span: "half", ratio: "3 / 4", position: "50% 50%" }
        ]
      }
    },
    {
      slug: "sis-guanabara",
      title: "SIS Guanabara",
      client: "Nestlé",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Experiência premium no varejo",
      location: "Rio de Janeiro",
      lead: "Um espaço imersivo para transformar visibilidade e experimentação em presença premium.",
      body: [
        "Dentro do Supermercado Guanabara, a Expertise desenvolveu um ambiente Nestlé com desenho robusto, iluminação no piso, testeira e mobiliário, além de acabamentos em MDF e fórmica marmorizada.",
        "O espaço recebeu um painel aéreo de LED com mais de 200 kg e 105 módulos, além de uma estação funcional com pia e torneira gourmet para demonstrações e degustações."
      ],
      facts: [
        { value: "200+ kg", label: "de peso no painel aéreo de LED" },
        { value: "105", label: "módulos de LED" }
      ],
      images: [
        "/assets/images/cases/material/sis-guanabara/cover.webp",
        "/assets/images/cases/material/sis-guanabara/gallery-02.webp",
        "/assets/images/cases/material/sis-guanabara/gallery-03.webp",
        "/assets/images/cases/material/sis-guanabara/gallery-04.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "3 / 2", position: "50% 50%" }
        ],
        gallery: [
          { index: 2, fit: "cover", span: "wide", ratio: "3 / 2", position: "50% 50%" },
          { index: 3, fit: "contain", span: "detail", ratio: "1 / 1", position: "50% 50%" }
        ]
      },
      video: "pUZKAsUgEBQ"
    },
    {
      slug: "tuk-tuk-maggi",
      title: "Tuk Tuk Maggi",
      client: "Maggi",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Ativação itinerante",
      year: "2025",
      lead: "Uma ação de inverno sobre rodas, feita de degustação, conversa e afeto.",
      body: [
        "Para apresentar a linha Meu Segredo Maggi no inverno, a marca levou às ruas o conceito “Sabor que aquece o inverno”. O Tuk Tuk Maggi combinou degustação, distribuição de brindes e interação com a mascote Galinha Maggi.",
        "A ativação itinerante gerou mais de 20 mil degustações e alcançou 25 mil consumidores, aproximando a comunicação da marca do momento de compra."
      ],
      facts: [
        { value: "20 mil+", label: "degustações" },
        { value: "25 mil", label: "consumidores impactados" }
      ],
      images: [
        "/assets/images/cases/material/tuk-tuk-maggi/gallery-02.webp",
        "/assets/images/cases/material/tuk-tuk-maggi/cover.webp",
        "/assets/images/cases/material/tuk-tuk-maggi/gallery-03.webp"
      ],
      presentation: {
        mode: "pair",
        hero: [
          { index: 0, fit: "cover", ratio: "6 / 5", position: "50% 50%" }
        ],
        gallery: [
          { index: 1, fit: "cover", span: "half", ratio: "1 / 1", position: "50% 50%" },
          { index: 2, fit: "contain", span: "half", ratio: "3 / 4", position: "50% 50%" }
        ]
      },
      video: "Awvd2faEDNs"
    },
    {
      slug: "maggi-no-pdv",
      title: "Maggi no PDV",
      client: "Maggi",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Promoção no ponto de venda",
      year: "2026",
      lead: "Uma mecânica simples de compra e brinde para apoiar a conversão no varejo.",
      body: [
        "A campanha de Maggi no ponto de venda combinou abordagem de promotores, degustação e troca de brindes para apoiar o impulso de vendas.",
        "Na mecânica promocional, compras a partir de R$ 15 em produtos Maggi, incluindo uma unidade de Meu Segredo, davam direito a um Pote da Galinha ou a um porta-tempero."
      ],
      facts: [
        { value: "R$ 15", label: "de compra mínima para participar" }
      ],
      images: [
        "/assets/images/cases/material/maggi-pdv/cover.webp",
        "/assets/images/cases/material/maggi-pdv/gallery-02.webp"
      ],
      presentation: {
        mode: "pair",
        hero: [
          { index: 0, fit: "contain", ratio: "3 / 4", position: "50% 50%" },
          { index: 1, fit: "contain", ratio: "3 / 4", position: "50% 50%" }
        ],
        gallery: []
      },
      video: "dK6NhHKoNsY"
    },
    {
      slug: "goodyear-promotores",
      title: "Promotores de Venda Goodyear",
      client: "Goodyear",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Operação de promotores",
      year: "2026",
      location: "Brasil",
      lead: "Uma operação de campo dedicada à execução, ao relacionamento e à inteligência no PDV.",
      body: [
        "A Expertise estruturou para a Goodyear uma equipe responsável por abastecimento, exposição, materiais de ponto de venda, atendimento, relacionamento com as lojas, facing, planograma e coleta diária de dados.",
        "A operação reúne um coordenador interno, um supervisor de campo, dez promotores fixos e sete promotores compartilhados, atendendo 219 lojas em nove estados das regiões Sul, Sudeste, Nordeste e Centro-Oeste."
      ],
      facts: [
        { value: "219", label: "lojas atendidas" },
        { value: "9", label: "estados" }
      ],
      images: [
        "/assets/images/cases/material/goodyear-promotores/cover.webp",
        "/assets/images/cases/material/goodyear-promotores/gallery-02.webp"
      ],
      presentation: {
        mode: "panorama",
        hero: [
          { index: 0, fit: "cover", ratio: "2 / 1", position: "50% 50%" }
        ],
        gallery: [
          { index: 1, fit: "contain", span: "detail", ratio: "7 / 6", position: "50% 50%" }
        ]
      }
    },
    {
      slug: "barilla-promozione-dolce-lar",
      title: "Promozione Dolce Lar",
      client: "Barilla",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Promoção",
      lead: "Design brasileiro e afeto à mesa em uma promoção criada para ganhar visibilidade no PDV.",
      body: [
        "A Promozione Dolce Lar inseriu vales-brinde nas caixas de massas Barilla, dando aos consumidores a chance de receber jogos de seis pratos exclusivos desenhados por Marcelo Rosenbaum.",
        "A campanha terminou com o sorteio de uma reforma completa de cozinha, também projetada e assinada pelo arquiteto e designer."
      ],
      facts: [
        { value: "6", label: "pratos em cada jogo exclusivo" },
        { value: "1", label: "reforma completa de cozinha sorteada" }
      ],
      images: [
        "/assets/images/cases/material/barilla/cover.webp"
      ],
      presentation: {
        mode: "contained",
        hero: [
          { index: 0, fit: "contain", ratio: "16 / 9", position: "50% 50%" }
        ],
        gallery: []
      }
    },
    {
      slug: "volkswagen-promocoes-cbf",
      title: "Volkswagen: Promoções CBF",
      client: "Volkswagen",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Campanhas promocionais",
      location: "Brasil",
      lead: "Duas campanhas nacionais conectadas ao futebol, com participação integral pelo WhatsApp.",
      body: [
        "A Expertise desenvolveu e operou duas campanhas para clientes e reparadores Volkswagen, com números da sorte gerados a partir das compras e uma jornada realizada pelo WhatsApp.",
        "Para clientes, a premiação reuniu um Volkswagen T-Cross e prêmios instantâneos. Para reparadores, a ação ofereceu ingressos para jogos da Seleção Brasileira, camisetas autografadas e reconhecimento aos vendedores de destaque por região."
      ],
      facts: [
        { value: "2", label: "campanhas nacionais" },
        { value: "100%", label: "da jornada promocional pelo WhatsApp" }
      ],
      images: [
        "/assets/images/cases/material/promocao-cbf/cover.webp",
        "/assets/images/cases/material/promocao-cbf/gallery-02.webp",
        "/assets/images/cases/material/promocao-cbf/gallery-03.webp"
      ],
      presentation: {
        mode: "pair",
        hero: [
          { index: 0, fit: "contain", ratio: "5 / 7", position: "50% 50%" },
          { index: 2, fit: "contain", ratio: "5 / 7", position: "50% 50%" }
        ],
        gallery: []
      }
    },
    {
      slug: "amizade-que-vale",
      title: "Amizade que Vale+",
      client: "Volkswagen",
      nucleus: "trade",
      nucleusLabel: "Trade marketing",
      type: "Campanha promocional",
      year: "2025",
      location: "Brasil",
      lead: "Uma promoção nacional de pós-vendas que transformou compras em chances de ganhar junto.",
      body: [
        "A campanha Amizade que Vale+ foi criada para a área de Pós-Vendas da Volkswagen, com foco em engajamento e incremento de vendas nas concessionárias. A Expertise respondeu pela criação e gestão do hotsite e pela operação promocional.",
        "Sorteios diários distribuíram prêmios temáticos a 59 clientes. No encerramento, dois Volkswagen Tera foram destinados ao vencedor e a um amigo indicado."
      ],
      facts: [
        { value: "18 mil+", label: "participantes" },
        { value: "26 mil", label: "números da sorte" },
        { value: "R$ 37 mi", label: "em notas cadastradas" },
        { value: "59", label: "clientes premiados" },
        { value: "2", label: "Volkswagen Tera sorteados" }
      ],
      images: [
        "/assets/images/cases/material/amizade-que-vale/cover.webp",
        "/assets/images/cases/material/amizade-que-vale/gallery-02.webp"
      ],
      presentation: {
        mode: "pair",
        hero: [
          { index: 0, fit: "contain", ratio: "5 / 7", position: "50% 50%" },
          { index: 1, fit: "contain", ratio: "4 / 5", position: "50% 50%" }
        ],
        gallery: []
      }
    },
    {
      slug: "adrenalina-japao",
      title: "Adrenalina Japão",
      client: "Volkswagen",
      nucleus: "viagens",
      nucleusLabel: "Viagens de incentivo",
      type: "Viagem internacional",
      year: "2025",
      location: "Kyoto e Tóquio, Japão",
      lead: "Uma premiação que atravessou o Japão entre tradição, inovação e cuidado em cada etapa.",
      body: [
        "Como premiação da campanha Adrenalina, da Volkswagen Pós-Vendas, os ganhadores viveram uma experiência exclusiva entre Kyoto e Tóquio.",
        "A Expertise desenvolveu o roteiro e realizou a operação completa da viagem, incluindo hospedagem premium e experiências icônicas nas duas cidades."
      ],
      facts: [],
      images: [
        "/assets/images/cases/material/japao/cover.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "16 / 9", position: "50% 50%" }
        ],
        gallery: []
      },
      video: "MN0C1LR3tY0"
    },
    {
      slug: "adrenalina-ushuaia",
      title: "Adrenalina Ushuaia",
      client: "Volkswagen",
      nucleus: "viagens",
      nucleusLabel: "Viagens de incentivo",
      type: "Viagem internacional",
      year: "2024",
      location: "Ushuaia, Argentina",
      lead: "Reconhecimento e aventura em uma jornada desenhada para o fim do mundo.",
      body: [
        "A campanha Adrenalina levou seus ganhadores a Ushuaia para uma experiência de incentivo na Patagônia.",
        "Com hospedagem premium e roteiros exclusivos, a Expertise cuidou da operação completa para unir reconhecimento, aventura e encantamento ao longo da viagem."
      ],
      facts: [],
      images: [
        "/assets/images/cases/material/ushuaia/cover.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "7 / 5", position: "50% 50%" }
        ],
        gallery: []
      },
      video: "zHLF2OIFNos"
    },
    {
      slug: "adrenalina-egito",
      title: "VW Oásis de Campeões",
      client: "Volkswagen",
      nucleus: "viagens",
      nucleusLabel: "Viagens de incentivo",
      type: "Viagem internacional",
      year: "2023",
      location: "Egito",
      lead: "História, deserto e Rio Nilo em uma experiência de reconhecimento de grande escala simbólica.",
      body: [
        "A premiação da campanha Adrenalina Volkswagen Pós-Vendas levou os ganhadores ao Egito para uma imersão em história, cultura e paisagens monumentais.",
        "A Expertise desenvolveu o roteiro e operou toda a viagem, com experiências no deserto e no Rio Nilo para transformar o reconhecimento em uma jornada marcante."
      ],
      facts: [],
      images: [
        "/assets/images/cases/material/egito/cover.webp",
        "/assets/images/cases/material/egito/gallery-02.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "16 / 9", position: "50% 50%" }
        ],
        gallery: [
          { index: 1, fit: "contain", span: "wide", ratio: "5 / 3", position: "50% 50%" }
        ]
      },
      video: "XsU_8ynaabQ"
    },
    {
      slug: "adrenalina-chapada-dos-guimaraes",
      title: "Adrenalina Chapada dos Guimarães",
      client: "Volkswagen",
      nucleus: "viagens",
      nucleusLabel: "Viagens de incentivo",
      type: "Viagem nacional",
      year: "2025",
      location: "Chapada dos Guimarães, Mato Grosso",
      lead: "Uma imersão em natureza para reconhecer conquistas e criar vínculos entre os participantes.",
      body: [
        "Como premiação da campanha Adrenalina Volkswagen Pós-Vendas, os convidados exploraram a Chapada dos Guimarães em um roteiro criado pela Expertise.",
        "A programação combinou trilhas, paisagens naturais, mergulho em águas cristalinas no Aquário Encantado e momentos de integração."
      ],
      facts: [],
      images: [
        "/assets/images/cases/material/chapada-dos-guimaraes/cover.webp"
      ],
      presentation: {
        mode: "panorama",
        hero: [
          { index: 0, fit: "cover", ratio: "5 / 2", position: "50% 50%" }
        ],
        gallery: []
      }
    },
    {
      slug: "adrenalina-balneario-camboriu",
      title: "Adrenalina Balneário Camboriú",
      client: "Volkswagen",
      nucleus: "viagens",
      nucleusLabel: "Viagens de incentivo",
      type: "Viagem nacional",
      year: "2024",
      location: "Balneário Camboriú, Santa Catarina",
      lead: "Alta energia, celebração e paisagens de Santa Catarina em uma viagem de reconhecimento.",
      body: [
        "A campanha Adrenalina levou os ganhadores a Balneário Camboriú em um roteiro que reuniu entretenimento, aventura e integração.",
        "A programação passou pelo Beto Carrero World e pelo Parque Unipraias e terminou com uma festa exclusiva na roda-gigante da cidade."
      ],
      facts: [],
      images: [
        "/assets/images/cases/material/balneario-camboriu/cover.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "4 / 3", position: "50% 50%" }
        ],
        gallery: []
      },
      video: "MkU0X0N5iWA"
    },
    {
      slug: "adrenalina-amazonia",
      title: "Adrenalina Amazônia",
      client: "Volkswagen",
      nucleus: "viagens",
      nucleusLabel: "Viagens de incentivo",
      type: "Viagem nacional",
      year: "2023",
      location: "Amazônia, Brasil",
      lead: "Uma jornada de reconhecimento navegando por um dos cenários mais extraordinários do Brasil.",
      body: [
        "Na premiação da campanha Adrenalina Volkswagen Pós-Vendas, os participantes embarcaram no cruzeiro Iberostar Grand Amazon para navegar pelo Rio Solimões.",
        "Trilhas pela floresta, encontros com comunidades locais e contato com a fauna e a flora fizeram parte da experiência, planejada e operada integralmente pela Expertise."
      ],
      facts: [],
      images: [
        "/assets/images/cases/material/amazonia/cover.webp",
        "/assets/images/cases/material/amazonia/gallery-02.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 1, fit: "cover", ratio: "5 / 3", position: "50% 50%" }
        ],
        gallery: [
          { index: 0, fit: "cover", span: "wide", ratio: "5 / 3", position: "40% 50%" }
        ]
      },
      video: "hxHD4ThY330"
    },
    {
      slug: "campanha-elite-orlando",
      title: "Campanha Elite Orlando",
      client: "Volkswagen",
      nucleus: "viagens",
      nucleusLabel: "Viagens de incentivo",
      type: "Viagem internacional",
      year: "2025",
      location: "Orlando, Estados Unidos",
      lead: "Capacitação, entretenimento e reconhecimento em uma jornada completa por Orlando.",
      body: [
        "Como premiação da Campanha Elite, 40 participantes viajaram a Orlando para uma programação que uniu desenvolvimento e celebração.",
        "O roteiro incluiu o curso “Estratégia da Magia”, inspirado nos pilares da Disney, experiências no EPCOT e no Universal Orlando Resort e uma festa de encerramento. A Expertise cuidou da comunicação, logística, receptivo e produção."
      ],
      facts: [
        { value: "40", label: "participantes" }
      ],
      images: [
        "/assets/images/cases/material/orlando/cover.webp"
      ],
      presentation: {
        mode: "standard",
        hero: [
          { index: 0, fit: "cover", ratio: "3 / 2", position: "50% 50%" }
        ],
        gallery: []
      },
      video: "ZucmZRd7e5k"
    },
    {
      slug: "mohawk-experiencia-paris",
      title: "Mohawk: Experiência Paris",
      client: "Mohawk",
      nucleus: "viagens",
      nucleusLabel: "Viagens de incentivo",
      type: "Viagem internacional",
      location: "Paris, França",
      lead: "Arquitetura, tendências e conexão em uma experiência desenhada para profissionais criativas.",
      body: [
        "O ConnectArch, programa de incentivo da Mohawk, levou arquitetas e designers a Paris para uma jornada de inspiração, relacionamento e reconhecimento.",
        "A Expertise planejou o roteiro, a visita à Maison & Objet, a exploração de referências da arquitetura mundial, os gifts e o acompanhamento dedicado durante toda a viagem."
      ],
      facts: [],
      images: [
        "/assets/images/cases/material/mohawk-paris/cover.webp?v=20260922-2"
      ],
      presentation: {
        mode: "contained",
        hero: [
          { index: 0, fit: "contain", ratio: "1 / 1", position: "50% 50%" }
        ],
        gallery: []
      }
    },
    {
      slug: "festival-de-conquistas",
      title: "Festival de Conquistas",
      client: "",
      nucleus: "incentivo",
      nucleusLabel: "Campanhas de incentivo",
      type: "Campanha de incentivo",
      lead: "Uma jornada motivacional que fez da participação contínua parte do resultado.",
      body: [
        "O Festival de Conquistas marcou a primeira campanha desenvolvida para uma área de cobrança, criando um ambiente de engajamento sustentado por ações ao longo da jornada.",
        "Foram realizadas 25 ações. A participação contribuiu para superar os resultados esperados da primeira edição e a campanha registrou redução de 7% no turnover."
      ],
      facts: [
        { value: "25", label: "ações realizadas" },
        { value: "−7%", label: "no turnover da campanha" }
      ],
      images: [
        "/assets/images/cases/material/festival-de-conquistas/cover.webp"
      ],
      presentation: {
        mode: "contained",
        hero: [
          { index: 0, fit: "contain", ratio: "9 / 10", position: "50% 50%" }
        ],
        gallery: []
      }
    },
    {
      slug: "missao-possivel-bradesco",
      title: "Missão Possível",
      client: "Bradesco",
      nucleus: "incentivo",
      nucleusLabel: "Campanhas de incentivo",
      type: "Campanha de incentivo",
      year: "2025",
      location: "Brasil",
      lead: "Metas viraram missões em uma narrativa gamificada com impacto direto no desempenho.",
      body: [
        "Criada para o departamento de cobrança do Bradesco, a Missão Possível 2025 engajou mais de 5 mil participantes de 44 assessorias em todo o Brasil.",
        "Durante quatro meses, a campanha combinou narrativa gamificada, comunicação e acompanhamento de performance. Mais de 25 ações e mais de 2 mil prêmios contribuíram para elevar em 12% os acordos realizados e superar a meta em 7%."
      ],
      facts: [
        { value: "5 mil+", label: "participantes" },
        { value: "44", label: "assessorias" },
        { value: "25+", label: "ações de engajamento" },
        { value: "2 mil+", label: "prêmios distribuídos" },
        { value: "+12%", label: "nos acordos realizados" },
        { value: "+7%", label: "acima da meta" }
      ],
      images: [
        "/assets/images/cases/material/missao-possivel/cover.webp"
      ],
      presentation: {
        mode: "contained",
        hero: [
          { index: 0, fit: "contain", ratio: "16 / 9", position: "50% 50%" }
        ],
        gallery: []
      }
    }
  ];

  if (typeof window !== "undefined") window.EXPERTISE_CASES = cases;
  if (typeof module !== "undefined" && module.exports) module.exports = cases;
})();
