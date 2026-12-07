export function escape(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

const glyphs = {
  whatsapp: '<path d="M4 20l1.2-4A8 8 0 1 1 8 19z"/><path d="M9 8.5c-.7 0-1 1-.8 1.7.4 1.8 2.2 3.6 4 4.1.9.3 1.9-.2 2.1-.9.1-.3 0-.5-.2-.6l-1.6-.8-.8.8c-1-.4-1.8-1.2-2.2-2.1l.6-.8-.7-1.4z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>'
};

function icon(name) {
  return `<svg class="icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name]}</svg>`;
}

export function templates({ office, team, areas, guides, link, section }) {
  const brand = `<a class="brand" href="${link('')}" aria-label="Gargel &amp; Gargel Advogados, início"><span class="brand-mark" aria-hidden="true"></span><span class="brand-text">Gargel &amp; Gargel<small>Advogados</small></span></a>`;
  const wa = (item = office.whatsapp) => `https://wa.me/${item.numero}`;
  const whatsapp = (style = '') => `<a class="button ${style}" href="${wa()}">${icon('whatsapp')} WhatsApp do escritório</a>`;
  const navigation = [
    ['escritorio', 'quemsomos/', 'O escritório'],
    ['areas', 'areasdeatuacao/', 'Áreas de atuação'],
    ['equipe', 'advogados/', 'Equipe'],
    ['conteudos', 'artigos/', 'Conteúdos']
  ];
  const pageLinks = navigation.map(([id, route, label]) => `<a href="${link(route)}"${section === id ? ' aria-current="location"' : ''}>${label}</a>`).join('');
  const navContact = `<a class="button button-outline nav-contact" ${section === 'contato' ? 'aria-current="page" ' : ''}href="${link('contato/')}">Fale conosco</a>`;
  const list = (items) => items.map((item) => `<li>${escape(item)}</li>`).join('');
  const paragraphs = (items) => items.map((item) => `<p>${escape(item)}</p>`).join('');
  const portrait = (person, extra = '') => `<img class="portrait" src="${link(`assets/${person.id}.webp`)}" width="258" height="282" alt="Retrato de ${escape(person.nome)}" ${extra}>`;
  const personCard = (person) => `<a class="person" href="${link(person.rota)}">${portrait(person, 'loading="lazy" decoding="async"')}<span class="person-name">${escape(person.nome)}</span><span class="person-oab">OAB/RJ ${escape(person.oab)}</span></a>`;
  const kicker = (value) => `<p class="kicker"><span aria-hidden="true"></span>${escape(value)}</p>`;
  const textLink = (route, label) => `<a class="text-link" href="${link(route)}">${escape(label)}</a>`;
  const heading = (title, intro = '', parent = '') => `<section class="page-head dark"><div class="wrap page-head-inner">${parent}<h1>${escape(title)}</h1>${intro ? `<p class="page-intro">${escape(intro)}</p>` : ''}<span class="page-monogram" aria-hidden="true"></span></div></section>`;

  function contactEntries(includeAlternate = false) {
    return `<div class="contact-entries">
      <div class="contact-entry">${icon('whatsapp')}<div><h3>WhatsApp</h3><a href="${wa()}">${escape(office.whatsapp.rotulo)}</a>${includeAlternate ? `<a href="${wa(office.whatsappAlternativo)}">${escape(office.whatsappAlternativo.rotulo)}</a>` : ''}</div></div>
      <div class="contact-entry">${icon('mail')}<div><h3>E-mail</h3><a href="mailto:${escape(office.email)}">${escape(office.email)}</a></div></div>
      <div class="contact-entry">${icon('pin')}<div><h3>Endereço</h3><address>${escape(office.endereco)}<br>${escape(office.cidade)}<br>CEP ${escape(office.cep)}</address><a class="text-link" href="${escape(office.mapa)}">Ver no mapa</a></div></div>
    </div>`;
  }

  function areaIndex() {
    return `<div class="area-index" data-area-index>
      <div class="area-choices" data-area-choices>${areas.map((area) => `<a id="opcao-${area.id}" data-area-choice href="${link(area.rota)}">${escape(area.nome)}${icon('plus')}</a>`).join('')}</div>
      <div class="area-panels">${areas.map((area) => `<article class="area-panel" data-area-panel id="painel-${area.id}">
        <h3>${escape(area.nome)}</h3><p>${escape(area.resumo)}</p>${textLink(area.rota, 'Ver detalhes da área')}<span class="panel-mark" aria-hidden="true"></span>
      </article>`).join('')}</div>
    </div>`;
  }

  function guidePreview(guide) {
    return `<details class="guide-preview">
      <summary>${escape(guide.pergunta)}<span class="guide-toggle" aria-hidden="true"></span></summary>
      <div class="guide-preview-content">
        <p>${escape(guide.resumo)}</p>
        ${textLink(guide.rota, 'Ler o guia completo')}
      </div>
    </details>`;
  }

  function guideSection(part) {
    const checklist = part.itens ? `<ul class="guide-checklist">
      ${part.itens.map((item) => `<li><label><input type="checkbox"><span>${escape(item)}</span></label></li>`).join('')}
    </ul>` : '';
    return `<section><h2>${escape(part.titulo)}</h2>${paragraphs(part.paragrafos)}${checklist}</section>`;
  }

  return {
    shell({ title, description, content }) {
      return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#261a16">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${escape(office.nome)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <link rel="icon" href="${link('assets/icone.png')}" type="image/png">
  <link rel="preload" href="${link('assets/cormorant-garamond.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${link('assets/estilos.css')}">
  <script src="${link('assets/interacoes.js')}" defer></script>
</head>
<body>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="site-header dark">
    <div class="wrap header-layout">${brand}
      <button hidden class="menu-toggle" aria-controls="navegacao" aria-expanded="false" type="button">${icon('menu')} Menu</button>
      <nav class="header-nav" id="navegacao" aria-label="Navegação principal">${pageLinks}${navContact}</nav>
    </div>
  </header>
  <main id="conteudo" tabindex="-1">${content}</main>
  <footer class="site-footer dark">
    <div class="wrap">
      <div class="footer-main">${brand}<nav aria-label="Links do rodapé">${pageLinks}<a href="${link('contato/')}">Contato</a><a href="${link('lgpd/Politica-de-Privacidade.html')}">Privacidade</a></nav></div>
      <ul class="footer-oab" aria-label="Inscrições na OAB">${team.map((person) => `<li><a href="${link(person.rota)}">${escape(person.nome)} <span>OAB/RJ ${escape(person.oab)}</span></a></li>`).join('')}</ul>
    </div>
  </footer>
</body>
</html>
`;
    },

    home() {
      return `
    <section class="hero dark">
      <div class="wrap hero-layout">
        <div class="hero-copy">
          ${kicker(office.local)}
          <h1>Gargel &amp; Gargel <em>Advogados</em></h1>
          <p class="hero-intro">${escape(office.apresentacao)}</p>
          <div class="hero-actions">${whatsapp('button-copper')} ${textLink('#areas', 'Conheça nossa atuação')}</div>
        </div>
        <div class="hero-signature" aria-hidden="true">
          <div class="signature-frame"><span></span><span></span><span></span></div>
          <div class="signature-mark"></div>
        </div>
      </div>
    </section>
    <section class="section areas-section" id="areas" aria-labelledby="areas-titulo">
      <div class="wrap">
        <div class="section-heading"><h2 id="areas-titulo">Áreas de atuação</h2><p>Selecione uma área para conhecer a atuação do escritório.</p></div>
        ${areaIndex()}
      </div>
    </section>
    ${guides.length ? `<section class="section guide-section" id="guias" aria-labelledby="guias-titulo">
      <div class="wrap guide-layout">
        <div class="guide-intro">
          ${kicker('Guias jurídicos')}
          <h2 id="guias-titulo">Dúvidas do <em>dia a dia</em></h2>
          ${textLink('artigos/', 'Ver todos os conteúdos')}
        </div>
        <div class="guide-choices">${guides.map(guidePreview).join('')}</div>
      </div>
    </section>` : ''}
    <section class="section office-section" aria-labelledby="escritorio-titulo">
      <div class="wrap office-layout">
        <div>${kicker('O escritório')}<h2 id="escritorio-titulo">Técnica e <em>comprometimento</em></h2></div>
        <div class="office-copy">${paragraphs(office.sobre)}${textLink('quemsomos/', 'Conheça o escritório')}</div>
      </div>
    </section>
    <section class="section team-section" aria-labelledby="equipe-titulo">
      <div class="wrap"><div class="section-heading"><h2 id="equipe-titulo">Nossa equipe</h2><p>Conheça a trajetória e a formação dos advogados.</p></div>
      <div class="team-grid">${team.map(personCard).join('')}</div></div>
    </section>
    <section class="section contact-section dark" aria-labelledby="contato-titulo">
      <div class="wrap contact-layout"><div>${kicker(office.local)}<h2 id="contato-titulo">Fale conosco</h2>${textLink('contato/', 'Ver todos os contatos')}</div>${contactEntries()}</div>
    </section>`;
    },

    about() {
      return heading('O escritório', office.apresentacao) + `<section class="section">
      <div class="wrap office-layout"><h2>Como <em>atuamos</em></h2><div class="office-copy">${paragraphs(office.sobre)}${textLink('advogados/', 'Conheça a equipe')}</div></div>
    </section>`;
    },

    areas() {
      return heading('Áreas de atuação', 'Conheça as seis áreas em que atuamos no escritório.') +
        `<section class="section"><div class="wrap">${areaIndex()}</div></section>`;
    },

    area(area) {
      const relatedGuides = guides.filter((guide) => guide.area === area.id);
      return heading(area.nome, area.resumo, textLink('areasdeatuacao/', 'Áreas de atuação')) +
        `<section class="section"><div class="wrap details-layout">
        <div><h2>Temas de atuação</h2><ul class="topic-list">${list(area.topicos)}</ul></div>
        <aside class="related"><h2>Outras áreas</h2><ul>${areas.filter((item) => item !== area).map((item) => `<li>${textLink(item.rota, item.nome)}</li>`).join('')}</ul>
        ${relatedGuides.length ? `<h2 class="related-subheading">Conteúdos relacionados</h2><ul>${relatedGuides.map((guide) => `<li>${textLink(guide.rota, guide.titulo)}</li>`).join('')}</ul>` : ''}</aside>
        </div></section>`;
    },

    team() {
      return heading('Nossa equipe', 'Conheça os advogados da Gargel & Gargel, suas trajetórias e inscrições na OAB/RJ.') +
        `<section class="section"><div class="wrap team-grid">${team.map(personCard).join('')}</div></section>`;
    },

    person(person) {
      return heading(person.nome, `OAB/RJ ${person.oab}`, textLink('advogados/', 'Nossa equipe')) +
        `<section class="section"><div class="wrap profile-layout"><div>${portrait(person)}</div><div class="prose"><h2>Trajetória profissional</h2>${paragraphs(person.bio)}${textLink('advogados/', 'Ver toda a equipe')}</div></div></section>`;
    },

    contact() {
      return heading('Fale conosco', 'Canais de atendimento da Gargel & Gargel Advogados, em Realengo, Rio de Janeiro.') +
        `<section class="section"><div class="wrap office-layout"><div><h2>Canais de <em>atendimento</em></h2></div>${contactEntries(true)}</div></section>`;
    },

    guides() {
      return heading('Conteúdos jurídicos', 'Guias para entender termos e situações do dia a dia.') +
        `<section class="section"><div class="wrap guide-library">${guides.map((guide) => `<article class="guide-card">
          ${kicker(areas.find((area) => area.id === guide.area).nome)}
          <h2><a href="${link(guide.rota)}">${escape(guide.titulo)}</a></h2>
          <p>${escape(guide.resumo)}</p>
        </article>`).join('')}</div></section>`;
    },

    guide(guide) {
      const area = areas.find((item) => item.id === guide.area);
      return heading(guide.titulo, guide.resumo, textLink('artigos/', 'Todos os conteúdos')) +
        `<section class="section"><div class="wrap details-layout">
          <div class="prose guide-body">${guide.secoes.map(guideSection).join('')}
            <section class="guide-sources"><h2>Fontes oficiais</h2><ul>
              ${guide.fontes.map((source) => `<li><a href="${escape(source.url)}">${escape(source.titulo)}</a></li>`).join('')}
            </ul></section>
            <p class="guide-note">Este guia apresenta informações gerais. Cada situação pode exigir uma análise própria.</p>
          </div>
          <aside class="related guide-related" aria-label="Links relacionados">
            <h2>No site do escritório</h2>
            <ul><li>${textLink(area.rota, area.nome)}</li><li>${textLink('contato/', 'Canais de atendimento')}</li></ul>
          </aside>
        </div></section>`;
    },

    privacy() {
      return heading('Política de privacidade', 'Informações sobre navegação e contato com a Gargel & Gargel Advogados.') +
        `<section class="section"><div class="wrap prose">
        <h2>Navegação neste site</h2>
        <p>Esta versão do site não utiliza cookies próprios, ferramentas de análise de navegação ou formulários de coleta de dados. O provedor de hospedagem pode processar dados técnicos de acesso para operar o serviço.</p>
        <h2>Dados enviados pelo visitante</h2>
        <p>Ao seguir os links para WhatsApp, e-mail ou Google Maps, você acessa serviços externos que seguem suas próprias políticas. Usamos as informações que você nos envia para dar andamento ao seu contato.</p>
        <h2>Direitos e dúvidas</h2>
        <p>Para exercer seus direitos ou esclarecer dúvidas sobre o tratamento de dados pelo escritório, escreva para <a href="mailto:${escape(office.email)}">${escape(office.email)}</a> ou consulte os <a href="${link('contato/')}">canais de contato</a>.</p>
        </div></section>`;
    }
  };
}
