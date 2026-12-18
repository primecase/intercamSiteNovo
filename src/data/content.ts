// Todo o conteúdo do site vive aqui (textos extraídos do site atual da Intercam).
// Para editar textos, links ou páginas, altere este arquivo — as páginas são geradas a partir dele.

export const company = {
  name: 'Intercam',
  legalName: 'Intercam Corretora de Câmbio Ltda.',
  phone: '55 11 3291-3500',
  phoneHref: 'tel:+551132913500',
  emailDpo: 'dpo@intercam.com.br',
  emailCambio: 'cambio@intercam.com.br',
  ouvidoriaPhone: '0800 770-5422',
  linkedin: 'https://www.linkedin.com/company/intercam-corretora-de-c%C3%A2mbio-ltda/',
  whatsapp: '5511952331266',
  whatsappText: 'Olá! Vim pelo site da Intercam e gostaria de atendimento.',
  loginUrl: 'https://prd-ecommerce-int-web.primecase.com.br/Login',
  cadastroUrl: 'https://prd-ecommerce-int-web.primecase.com.br/Cadastro',
  playStore: 'https://play.google.com/store/apps/details?id=com.appintercam',
  appStore: 'https://apps.apple.com/br/app/intercam/id6743451045',
  bcb: 'https://www.bcb.gov.br/meubc/encontreinstituicao',
  ouvidoriaForm:
    'https://risc.advicetech.com.br/OUVIDORIA_FRONT/Paginas/RegistrarAtendimento/RegistrarAtendimento.aspx?CD_CHAVE=FAA30C07-25A6-40AE-A094-313906A86CD8',
  denunciaForm: 'https://www.finaudtec.com.br/Facti/?Key=3976E047ABBEFD4A40E44ED1265B3F0C',
  abracamCodigo: 'https://abracam.com/codigo-etica',
  tagline: 'Excelência em Câmbio, Confiabilidade em Cada Transação.',
}

export type Link = { label: string; to: string; external?: boolean; desc?: string }

export type Section = {
  title?: string
  paragraphs?: string[]
  bullets?: string[]
  links?: Link[]
  highlight?: { value: string; text: string }
}

export type Page = {
  slug: string
  eyebrow: string
  title: string
  subtitle?: string
  image?: string
  sections: Section[]
  cta?: Link
}

export const pages: Page[] = [
  {
    slug: 'cambio-turismo',
    eyebrow: 'Para você',
    title: 'Câmbio Turismo: experiência e confiança',
    subtitle:
      'Pioneira no segmento, a Intercam é credenciada no Banco Central do Brasil desde 11/05/1992, com taxas competitivas e total transparência no atendimento.',
    image: '/img/turismo.jpeg',
    sections: [
      {
        title: 'Variedade e conveniência para suas viagens',
        paragraphs: [
          'Você encontra a maior variedade de moedas estrangeiras para suas viagens e com muito mais comodidade.',
          'Ao chegar ao país de destino, não é necessário converter para a moeda local, evitando despesas financeiras com conversões.',
        ],
        highlight: { value: 'São Paulo', text: 'Nosso delivery atende São Paulo – Capital.' },
      },
    ],
  },
  {
    slug: 'transferencias-internacionais',
    eyebrow: 'Para você',
    title: 'Transferências internacionais seguras e eficientes',
    subtitle:
      'Transforme a forma como você realiza operações internacionais com um serviço especializado e confiável.',
    image: '/img/transferencias.png',
    sections: [
      {
        title: 'Seu parceiro confiável em transferências internacionais',
        paragraphs: [
          'Somos autorizados pelo Banco Central do Brasil para efetuar transferências internacionais de ingressos e remessas. Nosso objetivo é gerar uma experiência diferenciada, desde o cadastramento até a liquidação da operação.',
        ],
        bullets: [
          'Envie e receba dinheiro para sua conta ou conta de terceiros no exterior.',
          'Pague e receba qualquer tipo de serviço contratado no exterior.',
          'Realize suas importações e exportações conosco.',
        ],
        highlight: {
          value: 'USD 500 mil',
          text: 'Limite por operação, estabelecido pelo Banco Central do Brasil*',
        },
      },
    ],
  },
  {
    slug: 'intermediacao',
    eyebrow: 'Para sua empresa',
    title: 'Intermediação cambial segura e ágil para sua empresa',
    subtitle:
      'Conte com uma equipe experiente para maximizar seus resultados e garantir operações de câmbio eficientes e seguras.',
    image: '/img/intermediacao.jpeg',
    sections: [
      {
        title: 'Especialistas em câmbio',
        paragraphs: [
          'Estamos aptos a atender na intermediação de operações de câmbio, proporcionando agilidade e segurança e auxiliando nos controles cambiais da sua empresa.',
          'Nossa mesa de câmbio é composta por profissionais altamente gabaritados, com larga experiência no mercado, monitorando as variações das moedas estrangeiras minuto a minuto. A Intercam estará lado a lado para decidir o melhor momento para o fechamento de câmbio da sua empresa.',
        ],
      },
    ],
  },
  {
    slug: 'outsourcing',
    eyebrow: 'Para sua empresa',
    title: 'Excelência e transparência em câmbio corporativo',
    subtitle: 'Experiência e expertise para oferecer soluções personalizadas e completas para sua empresa.',
    image: '/img/outsourcing.png',
    sections: [
      {
        paragraphs: [
          'A Intercam está pronta para terceirizar parcialmente ou integralmente a área de câmbio da sua empresa, com pioneirismo e expertise há mais de 15 anos no segmento.',
        ],
      },
      {
        title: 'Controle e transparência para grandes empresas',
        paragraphs: [
          'Atendemos grandes empresas, proporcionando total controle e transparência nas operações internacionais, com conhecimento técnico em vários sistemas para lançamentos contábeis e auditorias físicas em nossas dependências. O atendimento é exclusivo e personalizado para cada cliente e suas necessidades específicas, quaisquer que sejam seus segmentos de atuação.',
        ],
      },
    ],
  },
  {
    slug: 'espp-stock-options',
    eyebrow: 'Para sua empresa',
    title: 'Assessoria completa em ESPP e Stock Options',
    subtitle:
      'Com 26 anos de experiência, oferecemos gestão total dos planos, da implementação à venda das ações, com suporte especializado e soluções tecnológicas.',
    image: '/img/parceria.jpg',
    sections: [
      {
        title: 'O que é ESPP?',
        paragraphs: [
          'Employee Stock Purchase Plan é um benefício oferecido por empresas multinacionais no qual, voluntariamente, os funcionários participam de um programa de compra de ações com desconto, negociadas em bolsas do exterior e intermediadas por um broker eleito pela matriz.',
          'As regras são específicas de cada plano, mas a sistemática é sempre a mesma: compra de ações com dedução na base salarial e/ou comissões.',
        ],
      },
      {
        title: 'Stock Options',
        paragraphs: [
          'São opções de compra de ações concedidas a título de bonificação individual ou coletiva. Diferentemente das ESPPs, possuem um prazo para serem exercidas (vesting), também por intermédio de um broker.',
        ],
        bullets: ['RSUs – Restricted Stock Units: as opções mais concedidas atualmente como bonificação.'],
      },
      {
        title: 'Especialistas em gestão de ESPP e Stock Options',
        paragraphs: [
          'A Intercam é pioneira na assessoria desses dois planos. Há 26 anos no mercado, desenvolvemos os planos e os gerenciamos em sua totalidade, da implementação ao auxílio na venda das ações junto aos funcionários.',
          'Possuímos um software desenvolvido exclusivamente para esse fim e nos amparamos sobre todas as leis que os regem. Confeccionamos os documentos necessários, orientamos as bases tributárias no Brasil e no exterior, auxiliamos no preenchimento do formulário W-8BEN dos Estados Unidos e intermediamos o contato entre funcionário e broker.',
        ],
      },
    ],
  },
  {
    slug: 'registros-eletronicos',
    eyebrow: 'Para sua empresa',
    title: 'Declarações e registros financeiros internacionais',
    subtitle:
      'Consultoria para emitir e atualizar registros e declarações junto ao Banco Central do Brasil, com ética e sigilo.',
    image: '/img/registros.png',
    sections: [
      {
        title: 'SCE – Crédito / IED',
        paragraphs: [
          'Prestação de informações de operações de crédito externo concedidas a pessoas físicas ou jurídicas residentes no País, como:',
        ],
        bullets: [
          'empréstimo direto;',
          'emissão de título no mercado internacional;',
          'emissão de títulos de colocação privada no mercado interno;',
          'financiamento;',
          'importação financiada de bens ou serviços;',
          'recebimento antecipado de exportação;',
          'arrendamento mercantil financeiro externo.',
        ],
      },
      {
        title: 'CDNR – Cadastro Declaratório de Não Residente',
        paragraphs: [
          'Cadastro de participantes de operações de crédito externo, pessoas físicas ou jurídicas, além da possibilidade de inscrição no CNPJ de pessoas jurídicas que pretendam se tornar investidoras diretas no capital de um receptor residente no País ou participar, como credoras, de alguns tipos de operações de crédito externo.',
        ],
      },
      {
        title: 'Declarações periódicas: trimestrais, anuais e quinquenais',
        paragraphs: ['Exigidas do receptor de investimento estrangeiro direto, da seguinte forma:'],
        bullets: [
          'TRIMESTRAL: receptora com ativos totais iguais ou superiores a R$ 300.000.000,00.',
          'ANUAL (data-base 31 de dezembro do ano anterior): receptora com ativos totais iguais ou superiores a R$ 100.000.000,00.',
          'QUINQUENAL (data-base 31 de dezembro de ano terminado em 0 ou 5): receptora com ativos totais iguais ou superiores a R$ 100.000,00.',
        ],
      },
      {
        title: 'CBE – Capitais Brasileiros no Exterior',
        paragraphs: [
          'Independentemente das declarações à Receita Federal, pessoas físicas ou jurídicas residentes ou com sede no País, detentoras de bens e direitos no exterior, devem informar ao Banco Central do Brasil os ativos em moeda e os bens e direitos possuídos fora do território nacional.',
        ],
        bullets: [
          'CBE Anual: obrigatória para quem detém no exterior ativos que totalizem US$ 1.000.000,00 (ou equivalente) em 31 de dezembro.',
          'CBE Trimestral: obrigatória para ativos de US$ 100.000.000,00 (ou equivalente) em 31 de março, 30 de junho e 30 de setembro.',
        ],
      },
      {
        title: 'Censo de Capitais Estrangeiros e DEF',
        paragraphs: [
          'Atenção: o Censo (última data-base 31/12/2023) e a DEF (válida até 30/09/2024) foram substituídos pela declaração periódica anual a partir da data-base de 31/12/2024. Confirme as regras vigentes com nossa equipe.',
        ],
      },
      {
        title: 'Atendimento personalizado, qualidade e ética',
        paragraphs: [
          'Efetuamos sua declaração, para pessoas físicas e jurídicas, com atendimento personalizado, qualidade e execução com responsabilidade, ética e sigilo.',
          'Dúvidas: rde-rof-ied@intercam.com.br ou consultoria@intercam.com.br',
        ],
      },
    ],
  },
  {
    slug: 'sobre',
    eyebrow: 'Sobre a Intercam',
    title: 'Conheça a corretora de câmbio Intercam',
    subtitle:
      'A corretora que te acompanha em cada transação, oferecendo as melhores taxas e suporte, onde quer que você esteja.',
    image: '/img/cidade.jpg',
    sections: [
      {
        title: 'Desde 1943',
        paragraphs: [
          'A Intercam tem orgulho de sempre ter tido o câmbio em seu DNA. Desde 1943, participa do desenvolvimento do Brasil facilitando negócios internacionais. Nosso sucesso se fundamenta em uma tradição de ética e confiabilidade no relacionamento com nossos clientes, com os quais formamos parcerias sólidas e duradouras.',
        ],
      },
      {
        title: 'Líder em qualidade e inovação',
        paragraphs: [
          'Como uma das corretoras mais atuantes do mercado, investimos continuamente para manter a liderança em modernidade e qualidade dos nossos serviços. Somos reconhecidos por formar profissionais altamente capacitados por meio de treinamentos internos e cursos externos.',
        ],
      },
      {
        title: 'Inovação tecnológica',
        paragraphs: [
          'Somos pioneiros no uso de recursos tecnológicos que proporcionam atendimento rápido, fluxo veloz das informações e integração aos sistemas dos nossos clientes.',
        ],
      },
      {
        title: 'Tradição e inovação',
        paragraphs: [
          'Visando perpetuar o desenvolvimento da empresa, a terceira geração já participa da direção, aliando a experiência e o pioneirismo dos fundadores ao dinamismo de hoje.',
        ],
      },
      {
        title: 'Profissionalismo e excelência',
        paragraphs: [
          'Esse padrão de profissionalismo permite controle rigoroso dos processos e o desenvolvimento de soluções completas em serviços de câmbio, que asseguram a satisfação dos nossos clientes.',
        ],
      },
    ],
  },
  {
    slug: 'selo-abracam',
    eyebrow: 'Sobre a Intercam',
    title: 'Selo Abracam de Conformidade',
    subtitle: 'Transparência e confiabilidade comprovadas por auditoria.',
    image: '/img/equipe.png',
    sections: [
      {
        paragraphs: [
          'Devido à sua transparência e atuação dentro de critérios legais estabelecidos pelo órgão regulamentador, foi conferido à Intercam o Selo Abracam de Conformidade, obtido após auditoria, que comprova integral alinhamento às exigências da Circular nº 3.978, de 23 de janeiro de 2020, do Banco Central do Brasil, sobre a prevenção à lavagem de dinheiro e ao financiamento do terrorismo (Lei nº 9.613/1998 e Lei nº 13.260/2016), e às normas cambiais.',
        ],
      },
      {
        title: 'Quais os objetivos do selo?',
        bullets: [
          'Alinhamento integral à Circular do Banco Central nº 3.978/2020;',
          'Estímulo à adoção de boas práticas nacionais e internacionais na prevenção à lavagem de dinheiro e ao financiamento do terrorismo;',
          'Robustez dos controles e procedimentos aplicados;',
          'Assessoramento para que todos estejam aderentes às normas;',
          'Economia na evidenciação e verificação de práticas e procedimentos aos órgãos fiscalizadores, parceiros comerciais e clientes.',
        ],
        // TODO(conteúdo): o PDF do selo no site antigo tinha validade até 18/09/2026 (vencido). Substituir por versão atual.
        links: [{ label: 'Visualizar certificado', to: '/docs/selo-abracam-certificado.pdf', external: true }],
      },
    ],
  },
  {
    slug: 'compliance',
    eyebrow: 'Segurança e atendimento',
    title: 'Compliance',
    subtitle: 'Políticas, códigos e regras que orientam a conduta da Intercam.',
    image: '/img/tela.jpg',
    sections: [
      {
        title: 'Documentos',
        links: [
          { label: 'Código de Ética da Intercam', to: '/docs/codigo-de-etica-intercam.pdf', external: true },
          { label: 'Código de Ética e Conduta – Abracam', to: 'https://abracam.com/codigo-etica', external: true },
          {
            label: 'Regras de conduta aplicadas diretamente à PLD/CFT',
            to: '/docs/regras-pld-cft.pdf',
            external: true,
          },
          { label: 'Certificado de autorização', to: '/docs/certificado-intercam.pdf', external: true },
          { label: 'Variações da marca Intercam', to: '/docs/marcas-intercam.pdf', external: true },
          { label: 'Política de privacidade e cookies', to: '/politica-de-privacidade' },
        ],
      },
      {
        title: 'Políticas',
        paragraphs: [
          'Política de Segurança e Sigilo de Dados (LGPD), Política de Segurança Cibernética e Política de PLD/CFT.',
          // TODO(conteúdo): textos completos dessas políticas estão em compliance.html do site antigo e devem ser migrados.
        ],
      },
    ],
  },
  {
    slug: 'ouvidoria',
    eyebrow: 'Segurança e atendimento',
    title: 'Ouvidoria',
    subtitle:
      'A Intercam integra o Sistema de Compartilhamento de Ouvidoria da Abracam – Associação Brasileira de Câmbio.',
    image: '/img/atendimento.jpg',
    sections: [
      {
        title: 'Quando utilizar o canal de ouvidoria?',
        paragraphs: [
          'A Ouvidoria deve ser acionada apenas quando os canais regulares de atendimento da Intercam não atenderem, ou atenderem de forma insatisfatória, suas necessidades, por qualquer motivo. Antes disso, entre em contato com a loja onde foi atendido e explique sua necessidade.',
          'Os contatos com a Ouvidoria são formalizados internamente e possuem prazos para atendimento e solução. Para que a demanda seja registrada, analisada e respondida, informe com clareza, no mínimo:',
        ],
        bullets: [
          'Nome da instituição ou empresa que lhe prestou o atendimento;',
          'Nome da pessoa com quem já se comunicou antes;',
          'Sua identificação e contato: nome completo, CPF/CNPJ ou passaporte, e e-mail ou endereço de correspondência (com CEP);',
          'O motivo do seu contato.',
        ],
      },
      {
        title: 'Como entrar em contato?',
        paragraphs: [
          'Ligue para 0800 770-5422 (somente chamadas realizadas no Brasil). O serviço é automático: fale com clareza as informações solicitadas. Disponível das 9h00 às 16h30, de segunda a sexta-feira, exceto feriados.',
        ],
        links: [
          {
            label: 'Registrar atendimento no formulário',
            to: company.ouvidoriaForm,
            external: true,
          },
        ],
      },
      {
        title: 'Relatórios da Ouvidoria',
        links: [
          { label: 'Relatório – 1º semestre de 2025 (30/06/2025)', to: '/docs/relatorio-ouvidoria-2025-06.pdf', external: true },
          { label: 'Relatório – 2º semestre de 2025 (31/12/2025)', to: '/docs/relatorio-ouvidoria-2025-12.pdf', external: true },
        ],
      },
    ],
  },
  {
    slug: 'canais',
    eyebrow: 'Segurança e atendimento',
    title: 'Canais de comunicação',
    subtitle: 'Aqui você encontra os canais para falar com a Intercam.',
    image: '/img/atendimento.jpg',
    sections: [
      {
        title: 'Câmbio',
        paragraphs: ['Como podemos te ajudar? Ligue para 55 11 3291-3500 ou escreva para cambio@intercam.com.br.'],
      },
      {
        title: 'Ouvidoria',
        paragraphs: [
          'Acione a Ouvidoria somente quando os canais regulares de atendimento não resolverem sua demanda.',
        ],
        links: [{ label: 'Ir para a Ouvidoria', to: '/ouvidoria' }],
      },
      {
        title: 'Canal de denúncia',
        paragraphs: [
          'Canal exclusivo para a comunicação de desvios de conduta ou atitudes antiéticas de colaboradores e representantes da Intercam Corretora. O registro pode ser feito de forma anônima ou identificada.',
        ],
        links: [{ label: 'Registre sua denúncia', to: company.denunciaForm, external: true }],
      },
    ],
  },
  {
    slug: 'dpo',
    eyebrow: 'Segurança e atendimento',
    title: 'Fale com o responsável de dados (DPO)',
    subtitle: 'O encarregado pela proteção de dados dentro da Intercam Corretora.',
    sections: [
      {
        paragraphs: [
          'O Responsável de Dados, ou DPO (Data Protection Officer), é o profissional encarregado pela proteção de dados dentro da Intercam, garantindo a segurança das informações tanto dos clientes quanto da própria organização.',
          'O DPO garante que as determinações da LGPD sejam cumpridas, evitando vazamentos e uso inadequado de dados.',
          'Você pode entrar em contato pelo e-mail dpo@intercam.com.br.',
        ],
        links: [{ label: 'Escrever para o DPO', to: 'mailto:dpo@intercam.com.br', external: true }],
      },
    ],
  },
  {
    slug: 'politica-de-privacidade',
    eyebrow: 'Segurança e atendimento',
    title: 'Política de privacidade e cookies',
    sections: [
      {
        paragraphs: [
          // TODO(conteúdo): migrar o texto integral de page2.html do site antigo.
          'Texto em migração. Em caso de dúvidas sobre o tratamento de dados pessoais, fale com nosso DPO em dpo@intercam.com.br.',
        ],
      },
    ],
  },
]

export const pageBySlug = (slug: string) => pages.find((p) => p.slug === slug)

export type NavGroup = {
  label: string
  items: Link[]
  promo: { title: string; text: string; cta: Link; image: string }
}

const p = (slug: string, label: string, desc?: string): Link => ({ label, to: `/${slug}`, desc })

export const nav: NavGroup[] = [
  {
    label: 'Para você',
    items: [
      p('cambio-turismo', 'Câmbio Turismo', 'Moedas para suas viagens'),
      p('transferencias-internacionais', 'Transferências Internacionais', 'Envie e receba no exterior'),
    ],
    promo: {
      title: 'Câmbio com tradição desde 1943',
      text: 'Taxas competitivas e atendimento personalizado.',
      cta: { label: 'Saiba mais', to: '/sobre' },
      image: '/img/turismo.jpeg',
    },
  },
  {
    label: 'Para sua empresa',
    items: [
      p('intermediacao', 'Intermediação', 'Mesa de câmbio especializada'),
      p('outsourcing', 'Outsourcing', 'Terceirize sua área de câmbio'),
      p('espp-stock-options', 'ESPP / Stock Options', 'Gestão completa dos planos'),
      p('registros-eletronicos', 'Registros Eletrônicos', 'Declarações ao Banco Central'),
    ],
    promo: {
      title: 'Câmbio corporativo sob medida',
      text: 'Controle e transparência em operações internacionais.',
      cta: { label: 'Fale com a gente', to: '/canais' },
      image: '/img/outsourcing.png',
    },
  },
  {
    label: 'Sobre a Intercam',
    items: [
      p('sobre', 'Nossa história', 'Desde 1943'),
      p('selo-abracam', 'Selo Abracam', 'Conformidade auditada'),
      { label: 'Demonstrações financeiras', to: company.bcb, external: true, desc: 'Banco Central do Brasil' },
    ],
    promo: {
      title: 'Selo Abracam de Conformidade',
      text: 'Alinhamento integral à Circular BCB nº 3.978/2020.',
      cta: { label: 'Conheça o selo', to: '/selo-abracam' },
      image: '/img/equipe.png',
    },
  },
  {
    label: 'Segurança',
    items: [
      p('compliance', 'Compliance', 'Códigos e políticas'),
      p('ouvidoria', 'Ouvidoria', 'Quando os canais não resolvem'),
      p('canais', 'Canais de comunicação', 'Câmbio e denúncia'),
      p('dpo', 'Fale com o DPO', 'Proteção de dados (LGPD)'),
    ],
    promo: {
      title: 'Canal de denúncia',
      text: 'Anônimo ou identificado, sempre com sigilo.',
      cta: { label: 'Ver canais', to: '/canais' },
      image: '/img/tela.jpg',
    },
  },
]

export const home = {
  heroTitle: ['Câmbio inteligente,', 'rápido e confiável'],
  heroText: 'Garanta operações seguras e ágeis com soluções inovadoras para todas as suas necessidades cambiais.',
  services: [
    {
      title: 'Moeda Estrangeira',
      text: 'Facilidade e segurança para adquirir ou vender moedas estrangeiras com as melhores taxas do mercado.',
      to: '/cambio-turismo',
      image: '/img/turismo.jpeg',
    },
    {
      title: 'Intermediação',
      text: 'Conte com nossa equipe experiente para maximizar seus resultados e garantir operações de câmbio eficientes e seguras.',
      to: '/intermediacao',
      image: '/img/intermediacao.jpeg',
    },
    {
      title: 'Transferências Internacionais',
      text: 'Envie dinheiro para qualquer lugar do mundo com rapidez, segurança e as melhores tarifas.',
      to: '/transferencias-internacionais',
      image: '/img/transferencias.png',
    },
  ],
  benefits: [
    {
      title: 'Taxas competitivas e transparência',
      text: 'Taxas de câmbio altamente competitivas, garantindo o melhor valor em suas transações, sempre com total transparência nos custos.',
    },
    {
      title: 'Atendimento personalizado',
      text: 'Suporte especializado e dedicado, pronto para oferecer soluções rápidas e eficazes em compra de moeda, transferências internacionais ou cartões pré-pagos.',
    },
    {
      title: 'Segurança e confiabilidade',
      text: 'Priorizamos a segurança em todas as transações, com tecnologias avançadas de proteção de dados para a tranquilidade do cliente.',
    },
  ],
  history:
    'A Intercam, com câmbio em seu DNA desde 1943, é referência em soluções cambiais no Brasil. Com uma tradição de ética, investimos em tecnologia de ponta e capacitação contínua para garantir atendimento ágil e serviços de alta qualidade. Nossa experiência e pioneirismo, agora liderados pela terceira geração, asseguram parcerias sólidas e clientes satisfeitos.',
}
