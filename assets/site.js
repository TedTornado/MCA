(function () {
  var WP = (window.MCA_WP_URL || '').replace(/\/$/, ''), NUM = window.MCA_WHATSAPP || '5561996316324';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var wa = function (m) { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(m); };
  var strip = function (h) { var d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* menu mobile */
  var b = $('.burger'), m = $('.mob');
  if (b && m) b.addEventListener('click', function () { m.classList.toggle('open'); });

  /* widget WhatsApp */
  var ops = [['Abrir ou regularizar empresa', 'Quero abrir ou regularizar minha empresa.'], ['Contabilidade mensal', 'Quero saber mais sobre contabilidade para minha empresa.'], ['Imposto de Renda', 'Preciso de ajuda com o Imposto de Renda.'], ['Trocar de contador', 'Quero trocar de contador.'], ['Outro assunto', 'Gostaria de falar com a equipe.']];
  var w = document.createElement('div'); w.className = 'wa';
  w.innerHTML = '<div class="wa-panel" id="wa-panel"><div class="wa-h"><div class="av"><i class="ph ph-headset"></i></div><div class="t"><b>MCA Soluções Contábeis</b><small>Responde em poucos minutos</small></div><button type="button" aria-label="Fechar" data-wa="t"><i class="ph ph-x"></i></button></div><div class="wa-b"><div class="wa-msg">Olá! Sobre o que você quer falar com nossa equipe contábil?</div>' +
    ops.map(function (o) { return '<a href="' + wa('Olá! Vim pelo site da MCA. ' + o[1]) + '" target="_blank" rel="noopener">' + o[0] + '<i class="ph ph-arrow-up-right"></i></a>'; }).join('') + '</div></div>' +
    '<div class="wa-bub" id="wa-bub">Precisa de ajuda com sua contabilidade?<button type="button" aria-label="Dispensar" data-wa="d"><i class="ph ph-x"></i></button></div>' +
    '<button type="button" class="wa-fab" aria-label="Abrir conversa no WhatsApp" data-wa="t"><i class="ph-fill ph-whatsapp-logo"></i></button>';
  document.body.appendChild(w);
  var panel = $('#wa-panel'), bub = $('#wa-bub'), dis = false;
  w.addEventListener('click', function (e) {
    var t = e.target.closest('[data-wa]'); if (!t) return;
    if (t.dataset.wa === 't') { panel.classList.toggle('on'); bub.classList.remove('on'); }
    if (t.dataset.wa === 'd') { dis = true; bub.classList.remove('on'); }
  });
  setTimeout(function () { if (!dis && !panel.classList.contains('on')) bub.classList.add('on'); }, 4500);

  /* formulário de contato → WhatsApp */
  var f = $('#contact-form');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { return (f.elements[n] || {}).value || ''; };
    window.open(wa('Olá! Sou ' + v('nome') + (v('empresa') ? ' da ' + v('empresa') : '') + '. Assunto: ' + v('assunto') + '. ' + v('mensagem')), '_blank');
  });

  /* WordPress: lista */
  function norm(p) {
    var t = p._embedded && p._embedded['wp:term'], md = p._embedded && p._embedded['wp:featuredmedia'], txt = strip(p.content.rendered);
    return { slug: p.slug, titulo: strip(p.title.rendered), desc: strip(p.excerpt.rendered).slice(0, 180), cat: (t && t[0] && t[0][0] && t[0][0].name) || 'Blog', data: p.date.slice(0, 10), min: Math.max(1, Math.round(txt.split(' ').length / 200)), img: (md && md[0] && md[0].source_url) || '', html: p.content.rendered };
  }
  var list = $('[data-wp-list]');
  if (list && WP) {
    var lim = +list.dataset.limit || 12, base = list.dataset.postUrl, compact = list.dataset.compact === '1';
    fetch(WP + '/wp-json/wp/v2/posts?_embed=1&per_page=' + lim).then(function (r) { return r.json(); }).then(function (a) {
      if (!a.length) return;
      list.innerHTML = a.map(norm).map(function (p) {
        var href = base + '?slug=' + encodeURIComponent(p.slug);
        if (compact) return '<a href="' + href + '" class="card svc" style="min-height:0"><span class="tag tag-accent" style="align-self:flex-start">' + esc(p.cat) + '</span><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.desc) + '</p><span class="more">' + p.min + ' min de leitura</span></a>';
        return '<a href="' + href + '" class="card post-card">' + (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.titulo) + '" loading="lazy">' : '<div class="ph"></div>') + '<div class="b"><div class="row g12"><span class="tag tag-accent">' + esc(p.cat) + '</span><span class="muted" style="font-size:13px">' + p.min + ' min de leitura</span></div><h2>' + esc(p.titulo) + '</h2><p>' + esc(p.desc) + '</p></div></a>';
      }).join('');
    }).catch(function () {});
  }

  /* WordPress: artigo único */
  var one = $('[data-wp-post]');
  if (one) {
    var slug = new URLSearchParams(location.search).get('slug');
    if (slug && WP) fetch(WP + '/wp-json/wp/v2/posts?_embed=1&slug=' + encodeURIComponent(slug)).then(function (r) { return r.json(); }).then(function (a) {
      if (!a[0]) { one.innerHTML = '<p class="txt">Artigo não encontrado. <a href="../">Voltar ao blog</a></p>'; return; }
      var p = norm(a[0]), dt = new Date(p.data + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
      document.title = p.titulo + ' | Blog MCA';
      var set = function (sel, mk, k, val) { var e = $(sel); if (!e) { e = document.createElement(mk); document.head.appendChild(e); } e.setAttribute(k, val); return e; };
      set('meta[name="description"]', 'meta', 'name', 'description').setAttribute('content', p.desc);
      var ld = document.createElement('script'); ld.type = 'application/ld+json';
      ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.titulo, description: p.desc, datePublished: p.data, image: p.img || undefined, inLanguage: 'pt-BR', author: { '@type': 'Organization', name: 'MCA Soluções Contábeis' } });
      document.head.appendChild(ld);
      one.innerHTML = '<span class="tag tag-accent" style="align-self:flex-start">' + esc(p.cat) + '</span><h1 class="h1-s">' + esc(p.titulo) + '</h1><p class="lead">' + esc(p.desc) + '</p><div class="muted" style="font-size:13.5px">Por equipe MCA · ' + dt + ' · ' + p.min + ' min de leitura</div>' +
        (p.img ? '<img class="media" src="' + esc(p.img) + '" alt="' + esc(p.titulo) + '" style="aspect-ratio:2/1;border-radius:18px;margin-top:12px">' : '') +
        '<div class="wp-body" style="max-width:68ch;margin-top:32px">' + p.html + '</div>';
    });
  }
})();
