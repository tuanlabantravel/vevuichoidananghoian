/**
 * Zero-dependency static SEO blog generator for Decap CMS + Netlify.
 * Reads Markdown files from content/blog/*.md and generates:
 *  - blog/<slug>.html (full static SEO pages with Article Schema.org)
 *  - blog/index.html  (blog listing page)
 *  - blog/posts.json  (JSON feed for homepage)
 *  - sitemap.xml      (auto-updated XML sitemap)
 */
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://vevuichoidananghoian.netlify.app';
const CONTENT_DIR = path.join(__dirname, 'content', 'blog');
const BLOG_OUT_DIR = path.join(__dirname, 'blog');

fs.mkdirSync(CONTENT_DIR, { recursive: true });
fs.mkdirSync(BLOG_OUT_DIR, { recursive: true });

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: normalized };
  const data = {};
  const lines = match[1].split('\n');
  for (const line of lines) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return { data, body: match[2].trim() };
}

function inlineMarkdown(text) {
  let s = escapeHtml(text);
  // Images ![alt](url)
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="article-img" loading="lazy" />');
  // Links [text](url)
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  // Bold **text**
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  // Italic *text*
  s = s.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  // Inline code
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  return s;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let html = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) { html.push('</ul>'); inUl = false; }
    if (inOl) { html.push('</ol>'); inOl = false; }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      closeLists();
      continue;
    }
    if (line.startsWith('### ')) {
      closeLists();
      html.push(`<h3>${inlineMarkdown(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      closeLists();
      html.push(`<h2>${inlineMarkdown(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      closeLists();
      html.push(`<h2>${inlineMarkdown(line.slice(2))}</h2>`);
    } else if (line.startsWith('> ')) {
      closeLists();
      html.push(`<blockquote>${inlineMarkdown(line.slice(2))}</blockquote>`);
    } else if (/^[-*]\s+/.test(line)) {
      if (inOl) { html.push('</ol>'); inOl = false; }
      if (!inUl) { html.push('<ul>'); inUl = true; }
      html.push(`<li>${inlineMarkdown(line.replace(/^[-*]\s+/, ''))}</li>`);
    } else if (/^\d+\.\s+/.test(line)) {
      if (inUl) { html.push('</ul>'); inUl = false; }
      if (!inOl) { html.push('<ol>'); inOl = true; }
      html.push(`<li>${inlineMarkdown(line.replace(/^\d+\.\s+/, ''))}</li>`);
    } else {
      closeLists();
      html.push(`<p>${inlineMarkdown(line)}</p>`);
    }
  }
  closeLists();
  return html.join('\n');
}

function formatDateVi(iso) {
  if (!iso) return '';
  const parts = String(iso).slice(0, 10).split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function resolveImgPath(img, prefix = '../') {
  if (!img) return '';
  if (img.startsWith('http://') || img.startsWith('https://')) return img;
  if (img.startsWith('/')) return prefix + img.slice(1);
  return prefix + img;
}

const SHARED_STYLES = `
  :root {
    --ink: #0B192C; --ink-soft: #334155; --muted: #64748B;
    --navy: #072B49; --navy-deep: #041C32; --gold: #C8963E; --gold-light: #F3D999;
    --accent: #D95D16; --accent-hover: #BF4D0C;
    --surface: #FFFFFF; --sand: #F7F5F0; --border: #E5E7EB; --border-soft: #EFECE6;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: var(--ink); background: var(--surface); line-height: 1.75; }
  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }
  .container { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 24px; }
  .narrow { max-width: 820px; margin: 0 auto; padding: 0 24px; }
  header { position: sticky; top: 0; z-index: 100; background: rgba(255,255,255,0.96); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }
  .nav { display: flex; align-items: center; justify-content: space-between; height: 72px; gap: 16px; }
  .brand { display: flex; align-items: center; gap: 12px; }
  .brand img { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--gold); }
  .brand strong { display: block; font-size: 15px; font-weight: 800; color: var(--navy); line-height: 1.2; }
  .brand span { display: block; font-size: 11.5px; color: var(--muted); font-weight: 600; }
  .nav-links { display: flex; align-items: center; gap: 24px; font-size: 14px; font-weight: 600; color: var(--ink-soft); }
  .nav-links a:hover { color: var(--navy); }
  .btn-header { background: var(--navy); color: #fff; font-size: 13.5px; font-weight: 700; padding: 10px 18px; border-radius: 999px; white-space: nowrap; }
  .btn-header:hover { background: var(--accent); }
  .page-hero { background: var(--sand); border-bottom: 1px solid var(--border-soft); padding: 48px 0 42px; }
  .breadcrumb { font-size: 13px; color: var(--muted); margin-bottom: 14px; display: flex; flex-wrap: wrap; gap: 8px; }
  .breadcrumb a:hover { color: var(--navy); text-decoration: underline; }
  .cat-pill { display: inline-block; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--accent); margin-bottom: 10px; }
  h1 { font-family: 'Playfair Display', Georgia, serif; font-size: clamp(28px, 4vw, 42px); color: var(--navy); line-height: 1.22; margin-bottom: 14px; }
  .meta-line { font-size: 13.5px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 16px; }
  .article-wrap { padding: 44px 0 64px; }
  .cover-img { width: 100%; max-height: 440px; object-fit: cover; border-radius: 14px; margin-bottom: 32px; border: 1px solid var(--border-soft); }
  .prose h2 { font-family: 'Playfair Display', Georgia, serif; font-size: 26px; color: var(--navy); margin: 34px 0 12px; line-height: 1.3; }
  .prose h3 { font-size: 19px; font-weight: 800; color: var(--navy); margin: 24px 0 10px; }
  .prose p { margin-bottom: 16px; color: var(--ink-soft); font-size: 15.5px; }
  .prose ul, .prose ol { margin: 0 0 18px 22px; color: var(--ink-soft); font-size: 15.5px; }
  .prose li { margin-bottom: 8px; }
  .prose blockquote { border-left: 3px solid var(--accent); background: var(--sand); padding: 14px 20px; border-radius: 0 10px 10px 0; margin: 20px 0; color: var(--navy); font-weight: 500; }
  .prose a { color: var(--accent); font-weight: 600; text-decoration: underline; }
  .prose .article-img { border-radius: 12px; margin: 20px 0; }
  .cta-box { margin-top: 44px; background: var(--navy); color: #fff; border-radius: 16px; padding: 30px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; }
  .cta-box h3 { font-family: 'Playfair Display', Georgia, serif; font-size: 23px; margin-bottom: 6px; }
  .cta-box p { color: #CBD5E1; font-size: 14px; max-width: 480px; }
  .cta-btn { background: var(--accent); color: #fff; font-weight: 700; font-size: 15px; padding: 13px 24px; border-radius: 10px; white-space: nowrap; }
  .cta-btn:hover { background: var(--accent-hover); }
  .blog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 24px; padding: 48px 0 72px; }
  .post-card { background: #fff; border: 1px solid var(--border); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; transition: transform 0.16s ease, box-shadow 0.16s ease; }
  .post-card:hover { transform: translateY(-3px); box-shadow: 0 14px 30px rgba(7,43,73,0.08); }
  .post-card-img { height: 195px; background: var(--sand); overflow: hidden; }
  .post-card-img img { width: 100%; height: 100%; object-fit: cover; }
  .post-card-body { padding: 20px 22px; display: flex; flex-direction: column; flex: 1; }
  .post-card h2 { font-family: 'Playfair Display', Georgia, serif; font-size: 20px; color: var(--navy); line-height: 1.32; margin-bottom: 10px; }
  .post-card p { font-size: 14px; color: var(--muted); margin-bottom: 16px; flex: 1; }
  .post-card-foot { display: flex; align-items: center; justify-content: space-between; font-size: 13px; color: var(--muted); padding-top: 12px; border-top: 1px solid #F1F5F9; }
  .read-more { color: var(--navy); font-weight: 700; }
  footer { background: var(--navy-deep); color: #94A3B8; padding: 34px 0 84px; font-size: 13px; }
  .footer-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
  .footer-links { display: flex; flex-wrap: wrap; gap: 18px; }
  .footer-links a:hover { color: #fff; }
  .float-zalo { position: fixed; right: 20px; bottom: 20px; z-index: 200; background: #0068FF; color: #fff; font-weight: 700; font-size: 14px; padding: 12px 20px; border-radius: 999px; box-shadow: 0 12px 28px rgba(0,104,255,0.42); border: 2px solid #fff; }
  @media (max-width: 720px) { .nav-links { display: none; } }
`;

function renderHeader() {
  return `
  <header>
    <div class="container nav">
      <a href="../index.html" class="brand">
        <img src="../assets/logo.png" alt="Logo Vé Vui Chơi Đà Nẵng Hội An" />
        <div>
          <strong>Vé Vui Chơi Đà Nẵng – Hội An</strong>
          <span>@vevuichoidananghoian</span>
        </div>
      </a>
      <nav class="nav-links">
        <a href="../index.html#bang-gia">Bảng giá vé</a>
        <a href="../index.html#lich-trinh">Lịch trình 3N2Đ</a>
        <a href="index.html" style="color: var(--navy);">Cẩm nang</a>
        <a href="../index.html#kenh-chinh-thuc">Mạng xã hội</a>
      </nav>
      <a href="https://zalo.me/0329327491" target="_blank" rel="noopener" class="btn-header">Zalo: 0329 327 491</a>
    </div>
  </header>`;
}

function renderFooter() {
  return `
  <footer>
    <div class="container footer-inner">
      <div>© 2026 <strong>Vé Vui Chơi Đà Nẵng – Hội An</strong> (@vevuichoidananghoian) • Zalo: 0329 327 491</div>
      <div class="footer-links">
        <a href="../index.html">Trang chủ</a>
        <a href="index.html">Cẩm nang</a>
        <a href="https://www.facebook.com/vevuichoidananghoian" target="_blank" rel="noopener">Facebook</a>
        <a href="https://www.instagram.com/vevuichoidananghoian" target="_blank" rel="noopener">Instagram</a>
        <a href="https://www.threads.net/@vevuichoidananghoian" target="_blank" rel="noopener">Threads</a>
        <a href="https://www.tiktok.com/@vevuichoidananghoian" target="_blank" rel="noopener">TikTok</a>
      </div>
    </div>
  </footer>
  <a href="https://zalo.me/0329327491" target="_blank" rel="noopener" class="float-zalo">Zalo: 0329 327 491</a>`;
}

// 1. Read all markdown files
const files = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.md'));
const posts = files.map(file => {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const slug = (data.slug || file.replace(/\.md$/, '')).trim();
  return {
    slug,
    title: data.title || slug,
    date: data.date || '2026-12-30',
    category: data.category || 'Cẩm nang du lịch',
    description: data.description || '',
    image: data.image || 'assets/bana.jpg',
    body,
    htmlBody: markdownToHtml(body)
  };
}).sort((a, b) => (b.date || '').localeCompare(a.date || ''));

// 2. Generate individual static SEO HTML pages
for (const post of posts) {
  const imgSrc = resolveImgPath(post.image, '../');
  const canonicalUrl = `${SITE_URL}/blog/${post.slug}.html`;
  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Organization', name: 'Vé Vui Chơi Đà Nẵng - Hội An' },
    publisher: { '@type': 'Organization', name: 'Vé Vui Chơi Đà Nẵng - Hội An' },
    mainEntityOfPage: canonicalUrl
  });

  const postHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(post.title)} | Vé Vui Chơi Đà Nẵng – Hội An</title>
  <meta name="description" content="${escapeHtml(post.description)}" />
  <meta property="og:locale" content="vi_VN" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${escapeHtml(post.title)}" />
  <meta property="og:description" content="${escapeHtml(post.description)}" />
  <link rel="icon" type="image/png" href="../assets/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet" />
  <script type="application/ld+json">${schema}</script>
  <style>${SHARED_STYLES}</style>
</head>
<body>
  ${renderHeader()}
  <main>
    <div class="page-hero">
      <div class="narrow">
        <div class="breadcrumb">
          <a href="../index.html">Trang chủ</a><span>/</span>
          <a href="index.html">Cẩm nang</a><span>/</span>
          <span>${escapeHtml(post.category)}</span>
        </div>
        <div class="cat-pill">${escapeHtml(post.category)}</div>
        <h1>${escapeHtml(post.title)}</h1>
        <div class="meta-line">
          <span>Ngày cập nhật: ${formatDateVi(post.date)}</span>
          <span>Nguồn: @vevuichoidananghoian</span>
        </div>
      </div>
    </div>

    <article class="article-wrap">
      <div class="narrow">
        ${imgSrc ? `<img class="cover-img" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(post.title)}" />` : ''}
        <div class="prose">
          ${post.htmlBody}
        </div>
        <div class="cta-box">
          <div>
            <h3>Cần check giá vé QR ưu đãi theo ngày đi?</h3>
            <p>Nhắn ngay Zalo kèm ngày tham quan &amp; số lượng khách để nhận giá đại lý tốt hơn mua tại cổng và xuất vé QR trong 3 phút.</p>
          </div>
          <a href="https://zalo.me/0329327491" target="_blank" rel="noopener" class="cta-btn">Nhắn Zalo: 0329 327 491</a>
        </div>
      </div>
    </article>
  </main>
  ${renderFooter()}
</body>
</html>`;

  fs.writeFileSync(path.join(BLOG_OUT_DIR, `${post.slug}.html`), postHtml, 'utf8');
}

// 3. Generate blog/index.html
const cardsHtml = posts.map(post => {
  const imgSrc = resolveImgPath(post.image, '../');
  return `
  <article class="post-card">
    <a href="${post.slug}.html" class="post-card-img">
      <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(post.title)}" loading="lazy" />
    </a>
    <div class="post-card-body">
      <div class="cat-pill">${escapeHtml(post.category)}</div>
      <h2><a href="${post.slug}.html">${escapeHtml(post.title)}</a></h2>
      <p>${escapeHtml(post.description)}</p>
      <div class="post-card-foot">
        <span>${formatDateVi(post.date)}</span>
        <a href="${post.slug}.html" class="read-more">Đọc chi tiết →</a>
      </div>
    </div>
  </article>`;
}).join('\n');

const blogIndexHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cẩm Nang Du Lịch Đà Nẵng – Hội An | Kinh Nghiệm &amp; Mẹo Mua Vé Tiết Kiệm</title>
  <meta name="description" content="Tổng hợp kinh nghiệm đi Bà Nà Hills, Núi Thần Tài, Show Ký Ức Hội An, Rừng Dừa 7 Mẫu và lịch trình Đà Nẵng - Hội An tối ưu chi phí." />
  <link rel="icon" type="image/png" href="../assets/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>${SHARED_STYLES}</style>
</head>
<body>
  ${renderHeader()}
  <main>
    <div class="page-hero">
      <div class="container">
        <div class="breadcrumb"><a href="../index.html">Trang chủ</a><span>/</span><span>Cẩm nang du lịch</span></div>
        <div class="cat-pill">Cẩm nang &amp; Kinh nghiệm thực tế</div>
        <h1>Kinh Nghiệm Du Lịch Đà Nẵng – Hội An</h1>
        <p style="color: var(--ink-soft); max-width: 640px;">Chia sẻ mẹo chọn gói vé tiết kiệm, lịch trình tối ưu và những lưu ý quan trọng trước khi đến các điểm vui chơi nổi tiếng tại Đà Nẵng – Hội An.</p>
      </div>
    </div>
    <div class="container">
      <div class="blog-grid">
        ${cardsHtml}
      </div>
    </div>
  </main>
  ${renderFooter()}
</body>
</html>`;

fs.writeFileSync(path.join(BLOG_OUT_DIR, 'index.html'), blogIndexHtml, 'utf8');

// 4. Write blog/posts.json & statically inject latest 3 cards into index.html (for 100% SEO & local preview)
const postsFeed = posts.map(({ slug, title, date, category, description, image }) => ({
  slug,
  title,
  date,
  dateVi: formatDateVi(date),
  category,
  description,
  image: image.startsWith('/') ? image.slice(1) : image,
  url: `blog/${slug}.html`
}));
fs.writeFileSync(path.join(BLOG_OUT_DIR, 'posts.json'), JSON.stringify(postsFeed, null, 2), 'utf8');

const indexPath = path.join(__dirname, 'index.html');
if (fs.existsSync(indexPath)) {
  const homeCardsHtml = postsFeed.slice(0, 3).map(p => `
          <article class="blog-card">
            <a href="${p.url}" class="blog-card-thumb"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" /></a>
            <div class="blog-card-body">
              <div class="blog-cat">${escapeHtml(p.category)}</div>
              <h3><a href="${p.url}">${escapeHtml(p.title)}</a></h3>
              <p>${escapeHtml(p.description)}</p>
              <div class="blog-card-foot">
                <span>${escapeHtml(p.dateVi)}</span>
                <a href="${p.url}">Đọc chi tiết →</a>
              </div>
            </div>
          </article>`).join('\n');
  let indexHtml = fs.readFileSync(indexPath, 'utf8');
  indexHtml = indexHtml.replace(
    /<!-- BLOG_CARDS_START -->[\s\S]*?<!-- BLOG_CARDS_END -->/,
    `<!-- BLOG_CARDS_START -->\n${homeCardsHtml}\n        <!-- BLOG_CARDS_END -->`
  );
  fs.writeFileSync(indexPath, indexHtml, 'utf8');
}

// 5. Auto-update sitemap.xml
const sitemapUrls = [
  `  <url><loc>${SITE_URL}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
  `  <url><loc>${SITE_URL}/blog/</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>`,
  ...posts.map(p => `  <url><loc>${SITE_URL}/blog/${p.slug}.html</loc><lastmod>${p.date}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`)
].join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Built ${posts.length} blog post(s), blog/index.html, blog/posts.json, and sitemap.xml.`);
