# MCA Soluções Contábeis — site estático

HTML/CSS/JS puro, sem build. Pronto para GitHub Pages (ou qualquer hospedagem estática).

## Publicar no GitHub Pages
1. Crie um repositório e envie o conteúdo desta pasta (`index.html` na raiz).
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Domínio próprio: crie um arquivo `CNAME` com o domínio e aponte o DNS.
4. Troque `https://www.mcasolucoescontabeis.com.br` pelo domínio real (busque e substitua em todos os arquivos) e confira CNPJ, CRC, e-mail e endereço no rodapé.

## Blog com WordPress
Edite `assets/config.js` e preencha `window.MCA_WP_URL` com a URL do WordPress (ex.: https://blog.seudominio.com.br).
A lista do blog, os destaques da home e a página `/blog/post/?slug=...` passam a ler `/wp-json/wp/v2/posts`.
Use o sitemap do WordPress (`/wp-sitemap.xml`) para indexar os artigos.

## Imagens
Em `assets/` (WebP otimizado). Falta o espaço de fundo da chamada final (opcional).
