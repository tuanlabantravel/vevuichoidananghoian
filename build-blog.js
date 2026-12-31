/**
 * Multi-page Static OTA Site & SEO Blog Generator (Zero dependencies)
 * Modeled on modern Vietnamese OTA UX (two-tier header, hero carousel, lead card,
 * dedicated attraction pages, dynamic Decap CMS blog, and auto-sitemap).
 */
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://vevuichoidananghoian.netlify.app';
const CONTENT_DIR = path.join(__dirname, 'content', 'blog');
const BLOG_OUT_DIR = path.join(__dirname, 'blog');
fs.mkdirSync(CONTENT_DIR, { recursive: true });
fs.mkdirSync(BLOG_OUT_DIR, { recursive: true });

const SOCIALS = {
  zalo: 'https://zalo.me/0329327491',
  phoneDisplay: '0329 327 491',
  phoneHref: 'tel:0329327491',
  facebook: 'https://www.facebook.com/vevuichoidananghoian',
  instagram: 'https://www.instagram.com/vevuichoidananghoian',
  threads: 'https://www.threads.net/@vevuichoidananghoian',
  tiktok: 'https://www.tiktok.com/@vevuichoidananghoian',
  handle: '@vevuichoidananghoian'
};

// Complete 5-attraction catalog (100% verified from Vntix Đà Nẵng – Hội An price sheet)
const ATTRACTIONS = [
  {
    slug: 've-ba-na-hills',
    shortName: 'Bà Nà Hills',
    title: 'Vé Sun World Bà Nà Hills',
    city: 'Đà Nẵng',
    tag: 'Vé QR · Xác nhận tức thì',
    saveBadge: 'Tiết kiệm tới 60k/vé',
    priceOld: '1.000.000đ',
    priceFrom: '960.000đ',
    heroImg: 'assets/photos/bana-golden-clouds.jpg',
    galleryImg: 'assets/photos/bana-french-village.jpg',
    address: 'Hòa Phú, Hòa Vang, Đà Nẵng',
    hours: '08:00 – 22:00 hàng ngày (tùy thời tiết)',
    summary: 'Tổ hợp vui chơi trên đỉnh núi Chúa với Cầu Vàng biểu tượng, Làng Pháp cổ kính, vườn hoa Le Jardin, công viên Fantasy Park và hệ thống buffet quốc tế.',
    seoDesc: 'Đặt vé cáp treo & Combo Buffet trưa Sun World Bà Nà Hills giá đại lý ưu đãi. Nhận vé điện tử QR chính hãng trong 3 phút qua Zalo 0329 327 491.',
    packages: [
      { name: 'Vé cáp treo khách ngoại tỉnh', sub: 'Cáp treo khứ hồi + Cầu Vàng + Làng Pháp + Fantasy Park', target: 'Người lớn / Trẻ em', old: '1.000.000đ / 800.000đ', deal: 'Từ 960.000đ / 775.000đ' },
      { name: 'Combo Cáp treo + Buffet trưa ngoại tỉnh', sub: 'Nhà hàng Bốn Mùa (10h30 / 12h30) hoặc Bharata', target: 'Người lớn / Trẻ em', old: '1.300.000đ / 1.000.000đ', deal: 'Từ 1.240.000đ / 950.000đ' },
      { name: 'Combo Cáp treo + Voucher ẩm thực ngoại tỉnh', sub: 'Voucher ăn uống dùng khung 09:00–16:00', target: 'Người lớn', old: '1.250.000đ', deal: 'Từ 1.190.000đ' },
      { name: 'Combo Bà Nà by Night (từ 15h00)', sub: 'Cáp treo + Buffet tối Beer Plaza (17h30–21h00) + xe bus ĐN 14h00', target: 'Người lớn / Trẻ em', old: '1.050.000đ / 850.000đ', deal: 'Từ 990.000đ / 805.000đ' },
      { name: 'Vé cáp treo khách Đà Nẵng (thường trú ĐN)', sub: 'Bắt buộc xuất trình CCCD gốc có ảnh tại cổng', target: 'Người lớn / Trẻ em', old: '650.000đ / 550.000đ', deal: 'Từ 625.000đ / 525.000đ' },
      { name: 'Combo Cáp treo + Buffet khách Đà Nẵng', sub: 'Nhà hàng Bốn Mùa (10h30 / 12h30)', target: 'Người lớn / Trẻ em', old: '1.000.000đ / 750.000đ', deal: 'Từ 955.000đ / 730.000đ' },
      { name: 'Gói FIRST 18–25 (sinh từ 2001)', sub: 'Cáp treo lẻ hoặc Combo Cáp + Buffet trưa', target: 'Khách ≤ 25 tuổi', old: '500.000đ / 800.000đ', deal: 'Từ 485.000đ / 765.000đ' },
      { name: 'Dịch vụ bổ sung (Wowpass / Máng trượt / Hầm rượu)', sub: 'Wowpass Silver 275k, Máng trượt 1–3 lượt, Hầm rượu Debay', target: 'Theo nhu cầu', old: 'Từ 100.000đ', deal: 'Từ 95.000đ' }
    ],
    notes: [
      'Vé cáp treo dùng 1 lần trong hạn in trên vé; nếu muốn dùng nhiều ngày theo chương trình cần đến Phòng Vé lấy Face ID trước lần đi đầu.',
      'Không bao gồm trong vé cáp treo: Bảo tàng sáp, Hầm rượu Debay, máng trượt, phim 10D, leo núi và trò chơi có thưởng.',
      'Khách Đà Nẵng bắt buộc xuất trình CCCD bản gốc có ảnh (trẻ em mang giấy khai sinh gốc).',
      'Voucher ẩm thực chỉ dùng từ 09:00–16:00, 1 lần/ngày, không hoàn hủy và không hoàn tiền thừa.',
      'Máng trượt hoạt động 08:30–17:30 tùy thời tiết; trẻ dưới 120cm không được chơi, 120–140cm phải đi cùng người lớn.'
    ]
  },
  {
    slug: 've-nui-than-tai',
    shortName: 'Núi Thần Tài',
    title: 'Vé Công Viên Suối Khoáng Nóng Núi Thần Tài',
    city: 'Đà Nẵng',
    tag: 'Vé QR · Ưu đãi sâu',
    saveBadge: 'Tiết kiệm tới 65k/vé',
    priceOld: '490.000đ',
    priceFrom: '440.000đ',
    heroImg: 'assets/photos/vietnam-hot-spring-mud.jpg',
    galleryImg: 'assets/photos/danang-aerial-coast.jpg',
    address: 'Khu bảo tồn Bà Nà Núi Chúa, thôn Phú Túc, Hòa Phú, Hòa Vang, Đà Nẵng',
    hours: '08:30 – 17:30 hàng ngày',
    summary: 'Khu du lịch suối khoáng nóng tự nhiên lớn nhất Đà Nẵng: tắm khoáng, Onsen chuẩn Nhật, công viên nước, công viên khủng long, tắm bùn và ẩm thực Lẩu/BBQ.',
    seoDesc: 'Đặt vé Suối Khoáng Nóng Núi Thần Tài Đà Nẵng giá đại lý: Vé vào cổng từ 440k, Gói Tích Lộc từ 690k, Gói Nạp Khí tắm bùn. Xuất vé QR nhanh 3 phút.',
    packages: [
      { name: 'Vé vào cổng tiêu chuẩn', sub: 'Đền Thần Tài, tắm khoáng, Onsen, xông hơi, công viên nước, phim 9D–12D, kayak', target: 'Người lớn / Trẻ em', old: '490.000đ / 245.000đ', deal: 'Từ 440.000đ / 215.000đ' },
      { name: 'Gói Tích Lộc (Vào cổng + Ăn trưa)', sub: 'Gói bán chạy & tiết kiệm nhất cho gia đình đi cả ngày', target: 'Người lớn / Trẻ em', old: '755.000đ / 378.000đ', deal: 'Từ 690.000đ / 340.000đ' },
      { name: 'Gói Nạp Khí (Vào cổng + Tắm bùn)', sub: 'Thư giãn bùn khoáng tự nhiên (tối thiểu 2 khách/bồn)', target: 'Người lớn / Trẻ em', old: '670.000đ / 335.000đ', deal: 'Từ 625.000đ / 315.000đ' },
      { name: 'Vé vào cổng + Tắm bùn + Ăn trưa', sub: 'Trải nghiệm trọn vẹn nhất trong ngày', target: 'Người lớn / Trẻ em', old: '935.000đ / 468.000đ', deal: 'Từ 880.000đ / 440.000đ' },
      { name: 'Gói Phát Lộc (Vào cổng + Lẩu/BBQ 405k)', sub: 'Phục vụ tại nhà hàng Phượng Hoàng', target: 'Người lớn / Trẻ em', old: '865.000đ / 433.000đ', deal: 'Từ 810.000đ / 408.000đ' },
      { name: 'Vé vào cổng sau 14h00', sub: 'Phù hợp lịch trình chiều thư giãn', target: 'Người lớn / Trẻ em', old: '390.000đ / 195.000đ', deal: 'Từ 350.000đ / 178.000đ' },
      { name: 'Thuê Bungalow nghỉ riêng', sub: 'Trước 14h00 / Sau 14h00', target: 'Theo căn', old: '800.000đ / 500.000đ', deal: 'Từ 740.000đ / 465.000đ' }
    ],
    notes: [
      'Dịch vụ tắm bùn áp dụng tối thiểu 2 khách/bồn; nếu sử dụng 1 khách/bồn phụ thu 100.000đ/khách.',
      'Combo Lẩu/BBQ phục vụ tại nhà hàng Phượng Hoàng trong khuôn viên khu du lịch.',
      'Nên mang theo đồ bơi, khăn tắm cá nhân, kem chống nắng và túi chống nước điện thoại.'
    ]
  },
  {
    slug: 've-ky-uc-hoi-an',
    shortName: 'Ký Ức Hội An',
    title: 'Vé Show Ký Ức Hội An & Công Viên Ấn Tượng',
    city: 'Hội An',
    tag: 'Vé QR · Chiết khấu cao',
    saveBadge: 'Tiết kiệm tới 80k/vé',
    priceOld: '600.000đ',
    priceFrom: '530.000đ',
    heroImg: 'assets/photos/hoian-lantern-festival.jpg',
    galleryImg: 'assets/photos/hoian-boat-night.jpg',
    address: 'Cồn Hến, 200 Nguyễn Tri Phương (rẽ trái), Cẩm Nam, Hội An',
    hours: 'Công viên mở 16:00 – 22:00 • Show chính 20:00 – 21:00',
    summary: 'Chương trình biểu diễn nghệ thuật thực cảnh ngoài trời quy mô hàng đầu Việt Nam với 500 diễn viên, tặng kèm vé vào Công viên Ấn Tượng Hội An.',
    seoDesc: 'Đặt vé Show Ký Ức Hội An giá đại lý ưu đãi: Ghế ECO từ 530k, HIGH từ 680k, VIP từ 1.120k (đã gồm Công viên Ấn Tượng). Xuất vé QR nhanh qua Zalo.',
    packages: [
      { name: 'Ghế hạng ECO (Show + Công viên Ấn Tượng)', sub: 'Vị trí dễ tiếp cận, tiết kiệm nhất', target: 'Người lớn / Trẻ em', old: '600.000đ / 300.000đ', deal: 'Từ 530.000đ / 275.000đ' },
      { name: 'Ghế hạng HIGH (Show + Công viên Ấn Tượng)', sub: 'Khán đài cao, bao quát trọn sân khấu thực cảnh', target: 'Người lớn / Trẻ em', old: '750.000đ / 375.000đ', deal: 'Từ 680.000đ / 350.000đ' },
      { name: 'Ghế hạng VIP (Show + Công viên Ấn Tượng)', sub: 'Khu trung tâm có mái che, tầm nhìn đẹp nhất', target: 'Người lớn / Trẻ em', old: '1.200.000đ / 600.000đ', deal: 'Từ 1.120.000đ / 575.000đ' },
      { name: 'Buffet Gánh (Ẩm thực phố cổ)', sub: 'Thưởng thức trước giờ diễn chính', target: 'Người lớn / Trẻ em', old: '250.000đ / 100.000đ', deal: 'Từ 230.000đ / 95.000đ' },
      { name: 'Buffet BBQ', sub: 'Thực đơn nướng phong phú tại công viên', target: 'Người lớn / Trẻ em', old: '350.000đ / 150.000đ', deal: 'Từ 330.000đ / 142.000đ' }
    ],
    notes: [
      'Vé Show đã bao gồm vé vào cổng Công viên Ấn Tượng Hội An — nên đến từ 17:30–18:00 để xem các minishow và chụp ảnh.',
      'Hạng ghế HIGH có góc nhìn bao quát hiệu ứng ánh sáng và đội hình 500 diễn viên rất đẹp theo tầm giá.',
      'Nên nhắn Zalo check lịch diễn theo ngày (show thường nghỉ định kỳ 1 ngày trong tuần tùy mùa).'
    ]
  },
  {
    slug: 've-rung-dua-7-mau',
    shortName: 'Rừng Dừa 7 Mẫu',
    title: 'Vé Thuyền Thúng Rừng Dừa 7 Mẫu Hội An',
    city: 'Hội An',
    tag: 'Vé QR · Trải nghiệm miền sông nước',
    saveBadge: 'Tiết kiệm 40k/thúng',
    priceOld: '200.000đ',
    priceFrom: '160.000đ',
    heroImg: 'assets/photos/basket-hd.jpg',
    galleryImg: 'assets/photos/hoian-street-color.jpg',
    address: 'Thôn Vạn Lăng, xã Cẩm Thanh, Hội An (cách Phố Cổ 4km)',
    hours: '07:30 – 17:30 hàng ngày (đẹp nhất 15:00 – 17:00)',
    summary: 'Trải nghiệm chèo thuyền thúng len lỏi trong rừng dừa nước xanh mát 20–30 phút, xem nghệ nhân biểu diễn múa thúng xoay vòng và quăng chài bắt cá.',
    seoDesc: 'Đặt vé thuyền thúng Rừng Dừa 7 Mẫu Hội An trọn gói chỉ từ 160k/thúng (tối đa 2 người lớn + 1 bé dưới 5 tuổi), gồm vé cổng, múa thúng và quăng chài.',
    packages: [
      { name: 'Vé thuyền thúng trọn gói (Mọi quốc tịch)', sub: 'Bao gồm vé vào cổng, đi thúng 20–30 phút, xem múa thúng & quăng chài', target: '1 Thúng (tối đa 2 NL + 1 bé < 5t)', old: '200.000đ / thúng', deal: 'Từ 160.000đ / thúng' }
    ],
    notes: [
      'Quy định an toàn: Tối đa 2 người lớn, hoặc 2 người lớn + 1 trẻ em dưới 5 tuổi trên 1 thuyền thúng.',
      'Điểm đón khách: Thôn Vạn Lăng, xã Cẩm Thanh, Hội An — có hỗ trợ gửi định vị chính xác qua Zalo.',
      'Khung giờ mát và lên ảnh đẹp nhất là 08:00–10:00 sáng hoặc 15:00–17:00 chiều (kết hợp dạo Phố Cổ & Show Ký Ức buổi tối).'
    ]
  },
  {
    slug: 've-mikazuki-365',
    shortName: 'Mikazuki 365',
    title: 'Vé Công Viên Nước Mikazuki 365 Đà Nẵng',
    city: 'Đà Nẵng',
    tag: 'Vé QR · Công viên nước 4 mùa',
    saveBadge: 'Giá đại lý ưu đãi',
    priceOld: '350.000đ',
    priceFrom: '335.000đ',
    heroImg: 'assets/photos/danang-coastal-city.jpg',
    galleryImg: 'assets/photos/danang-thuan-phuoc.jpg',
    address: 'Khu du lịch Xuân Thiều, Nguyễn Tất Thành, Liên Chiểu, Đà Nẵng',
    hours: '09:00 – 19:00 hàng ngày',
    summary: 'Công viên nước trong nhà & ngoài trời 4 mùa chuẩn Nhật Bản, tích hợp suối khoáng nóng Onsen (khu chung & khu riêng nam/nữ) cùng khu vui chơi trẻ em Ninja Kids Park.',
    seoDesc: 'Đặt vé Công Viên Nước Mikazuki 365 Đà Nẵng giá đại lý: Vé khách Việt Nam, ưu đãi địa phương Đà Nẵng/Huế/Quảng Ngãi, vé khách quốc tế & combo ăn trưa/tối.',
    packages: [
      { name: 'Vé vui chơi khách Việt Nam', sub: 'Công viên nước trong nhà & ngoài trời + Onsen + Ninja Kids Park', target: 'Người lớn / Trẻ em', old: '350.000đ / 200.000đ', deal: 'Từ 335.000đ / 192.000đ' },
      { name: 'Vé vui chơi kèm ăn trưa (Khách VN)', sub: 'Tiện lợi vui chơi trọn ngày tại resort', target: 'Người lớn / Trẻ em', old: '510.000đ / 325.000đ', deal: 'Từ 485.000đ / 310.000đ' },
      { name: 'Vé vui chơi kèm ăn tối (Khách VN)', sub: 'Thưởng thức ẩm thực Nhật Bản buổi tối', target: 'Người lớn / Trẻ em', old: '850.000đ / 580.000đ', deal: 'Từ 810.000đ / 555.000đ' },
      { name: 'Ưu đãi người địa phương (Đà Nẵng, Huế, Quảng Ngãi)', sub: 'Cần mang CCCD bản gốc khi check-in', target: 'Người lớn / Trẻ em', old: '175.000đ / 100.000đ', deal: 'Từ 160.000đ / 92.000đ' },
      { name: 'Vé vui chơi khách Quốc tế', sub: 'Có sẵn gói lẻ, kèm ăn trưa (545k) & ăn tối (860k)', target: 'Người lớn / Trẻ em', old: '430.000đ / 250.000đ', deal: 'Từ 395.000đ / 232.000đ' }
    ],
    notes: [
      'Giờ hoạt động: 09:00 – 19:00 tất cả các ngày trong tuần (giá cuối tuần có thể thay đổi so với ngày thường).',
      'Rất phù hợp cho gia đình có trẻ nhỏ hoặc những ngày thời tiết nắng gắt / mưa nhẹ nhờ khu bể tạo sóng và trượt nước trong nhà có mái che.',
      'Đã bao gồm trải nghiệm tắm khoáng nóng Onsen chuẩn Nhật (khu ngoài trời và khu riêng nam/nữ trong nhà).'
    ]
  }
];

function escapeHtml(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: normalized };
  const data = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) val = val.slice(1, -1);
    data[key] = val;
  }
  return { data, body: match[2].trim() };
}

function inlineMd(text) {
  let s = escapeHtml(text);
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" style="border-radius:12px;margin:18px 0;" loading="lazy" />');
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:var(--blue);font-weight:700;text-decoration:underline;">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  return s;
}

function slugifyHeading(str) {
  return String(str)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function mdToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let out = [], toc = [], inUl = false, inOl = false;
  const close = () => { if (inUl) { out.push('</ul>'); inUl = false; } if (inOl) { out.push('</ol>'); inOl = false; } };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) { close(); continue; }
    // Standalone image -> SEO figure + figcaption
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      close();
      const alt = escapeHtml(imgMatch[1]);
      let src = imgMatch[2].trim();
      if (src.startsWith('/')) src = '..' + src;
      out.push(`<figure style="margin:24px 0;"><img src="${escapeHtml(src)}" alt="${alt}" loading="lazy" style="width:100%;max-height:460px;object-fit:cover;border-radius:12px;border:1px solid var(--border);" /><figcaption style="text-align:center;font-size:13px;color:var(--muted);margin-top:8px;font-style:italic;">${alt}</figcaption></figure>`);
      continue;
    }
    // Markdown table support (| A | B |)
    if (line.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      close();
      const splitRow = (r) => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const headers = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i].trim()));
        i++;
      }
      i--;
      out.push(`<div class="table-card" style="margin:20px 0;"><table><thead><tr>${headers.map(h => `<th>${inlineMd(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inlineMd(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (line.startsWith('### ')) { close(); out.push(`<h3 style="font-size:18.5px;font-weight:800;color:var(--navy);margin:22px 0 8px;">${inlineMd(line.slice(4))}</h3>`); }
    else if (line.startsWith('## ')) {
      close();
      const text = line.slice(3).trim();
      const id = slugifyHeading(text);
      toc.push({ id, text });
      out.push(`<h2 id="${id}" style="font-size:23px;font-weight:900;color:var(--navy);margin:34px 0 12px;scroll-margin-top:135px;">${inlineMd(text)}</h2>`);
    }
    else if (line.startsWith('> ')) { close(); out.push(`<blockquote style="border-left:4px solid var(--amber);background:var(--ice);padding:14px 18px;border-radius:0 12px 12px 0;margin:18px 0;color:var(--navy);font-weight:600;">${inlineMd(line.slice(2))}</blockquote>`); }
    else if (/^[-*]\s+/.test(line)) { if (inOl) { out.push('</ol>'); inOl = false; } if (!inUl) { out.push('<ul style="margin:0 0 16px 22px;">'); inUl = true; } out.push(`<li style="margin-bottom:6px;">${inlineMd(line.replace(/^[-*]\s+/, ''))}</li>`); }
    else if (/^\d+\.\s+/.test(line)) { if (inUl) { out.push('</ul>'); inUl = false; } if (!inOl) { out.push('<ol style="margin:0 0 16px 22px;">'); inOl = true; } out.push(`<li style="margin-bottom:6px;">${inlineMd(line.replace(/^\d+\.\s+/, ''))}</li>`); }
    else { close(); out.push(`<p style="margin-bottom:15px;color:var(--text);font-size:15.5px;">${inlineMd(line)}</p>`); }
  }
  close();
  const tocHtml = toc.length >= 3 ? `
    <nav aria-label="Mục lục bài viết" style="background:var(--ice);border:1px solid #d5e7f7;border-radius:14px;padding:18px 22px;margin-bottom:26px;">
      <strong style="display:block;font-size:15px;color:var(--navy);margin-bottom:10px;">Mục lục nội dung chính</strong>
      <ol style="margin-left:20px;font-size:14px;line-height:1.85;color:var(--blue);font-weight:600;">
        ${toc.map(t => `<li><a href="#${t.id}">${escapeHtml(t.text)}</a></li>`).join('')}
      </ol>
    </nav>` : '';
  return tocHtml + out.join('\n');
}

function extractFaqSchema(md) {
  const idx = md.search(/^##\s+.*(câu hỏi thường gặp|faq)/im);
  if (idx === -1) return null;
  const faqPart = md.slice(idx);
  const items = [];
  const regex = /^###\s+(.+)\n+([\s\S]*?)(?=\n###\s+|\n##\s+|$)/gm;
  let m;
  while ((m = regex.exec(faqPart)) !== null) {
    const q = m[1].trim();
    const a = m[2].replace(/\*\*|\*/g, '').replace(/\n+/g, ' ').trim();
    if (q && a) {
      items.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
    }
  }
  return items.length ? { '@type': 'FAQPage', mainEntity: items } : null;
}

function formatDateVi(iso) {
  const p = String(iso || '').slice(0, 10).split('-');
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
}

function renderSiteHeader(prefix = '', active = 'home') {
  const a = (k) => active === k ? ' class="active"' : '';
  return `
  <header class="site-header">
    <div class="header-top">
      <div class="container header-top-inner">
        <a href="${prefix}index.html" class="brand">
          <img src="${prefix}assets/logo.png" alt="Logo Vé Vui Chơi Đà Nẵng Hội An" />
          <div class="brand-name">
            <strong>Vé Vui Chơi Đà Nẵng – Hội An</strong>
            <span>Vé QR Chính Hãng · ${SOCIALS.handle}</span>
          </div>
        </a>

        <div class="header-search">
          <input id="siteSearchInput" data-prefix="${prefix}" type="search" placeholder="Tìm vé Bà Nà Hills, Núi Thần Tài, Ký Ức Hội An..." autocomplete="off" />
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <div id="siteSearchResults" class="search-results"></div>
        </div>

        <div class="header-hotlines">
          <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="hotline-item">
            <small>Zalo tư vấn &amp; xuất vé 24/7</small>
            <strong>${SOCIALS.phoneDisplay}</strong>
          </a>
          <div class="header-socials">
            <a class="social-dot" href="${SOCIALS.facebook}" target="_blank" rel="noopener" title="Facebook Fanpage" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a class="social-dot" href="${SOCIALS.instagram}" target="_blank" rel="noopener" title="Instagram" aria-label="Instagram">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/></svg>
            </a>
            <a class="social-dot" href="${SOCIALS.threads}" target="_blank" rel="noopener" title="Threads" aria-label="Threads">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>
            </a>
            <a class="social-dot" href="${SOCIALS.tiktok}" target="_blank" rel="noopener" title="TikTok" aria-label="TikTok">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
          </div>
        </div>

        <button id="hamburgerBtn" class="hamburger" aria-label="Mở menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>

    <nav class="header-nav" aria-label="Điều hướng chính">
      <div class="container header-nav-inner">
        <ul class="nav-menu">
          <li><a href="${prefix}index.html"${a('home')}>Trang chủ</a></li>
          <li><a href="${prefix}tour-du-lich.html"${a('tours')}>Tour du lịch</a></li>
          <li><a href="${prefix}ve-vui-choi.html"${a('catalog')}>Vé vui chơi</a></li>
          <li><a href="${prefix}blog/index.html"${a('blog')}>Cẩm nang</a></li>
          <li><a href="${prefix}cam-nang-an-sap-da-nang-hoi-an.html"${a('gift')}>Bản đồ Ăn Sập</a></li>
          <li><a href="${prefix}gioi-thieu.html"${a('about')}>Giới thiệu</a></li>
        </ul>
        <div class="nav-actions">
          <a href="${prefix}lien-he.html" class="btn-nav-outline">Liên hệ</a>
          <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="btn-nav-amber">Đặt vé QR nhanh</a>
        </div>
      </div>
    </nav>

    <div id="mobileDrawer" class="mobile-drawer">
      <a href="${prefix}index.html">Trang chủ</a>
      <a href="${prefix}tour-du-lich.html">Tour du lịch Đà Nẵng – Hội An</a>
      <a href="${prefix}ve-vui-choi.html">Tất cả vé vui chơi QR</a>
      <a href="${prefix}ve-ba-na-hills.html">Vé Sun World Bà Nà Hills</a>
      <a href="${prefix}ve-nui-than-tai.html">Vé Suối Khoáng Núi Thần Tài</a>
      <a href="${prefix}ve-ky-uc-hoi-an.html">Vé Show Ký Ức Hội An</a>
      <a href="${prefix}blog/index.html">Cẩm nang du lịch (Blog)</a>
      <a href="${prefix}cam-nang-an-sap-da-nang-hoi-an.html">Quà tặng: Bản đồ Ăn Sập &amp; 3N2Đ</a>
      <a href="${prefix}gioi-thieu.html">Giới thiệu</a>
      <a href="${prefix}lien-he.html">Liên hệ &amp; Mạng xã hội</a>
    </div>
  </header>`;
}

function renderSiteFooter(prefix = '') {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <a href="${prefix}index.html" class="brand" style="margin-bottom:14px;">
            <img src="${prefix}assets/logo.png" alt="Logo" />
            <div class="brand-name">
              <strong style="color:#fff;">Vé Vui Chơi Đà Nẵng – Hội An</strong>
              <span style="color:rgba(255,255,255,0.75);">${SOCIALS.handle}</span>
            </div>
          </a>
          <p style="font-size:13.5px;margin-bottom:12px;">Hệ thống tư vấn lịch trình và cung cấp vé điện tử QR chính hãng giá đại lý ưu đãi tại Đà Nẵng &amp; Hội An. Xuất vé nhanh 3 phút, hỗ trợ tận tâm 24/7.</p>
          <p style="font-size:13.5px;"><strong>Zalo / Hotline:</strong> <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" style="color:#fde047;font-weight:800;">${SOCIALS.phoneDisplay}</a></p>
        </div>

        <div class="footer-col">
          <h4>Tour &amp; Vé vui chơi</h4>
          <ul>
            <li><a href="${prefix}tour-du-lich.html">Tour Đà Nẵng – Hội An</a></li>
            <li><a href="${prefix}ve-vui-choi.html">Tất cả vé vui chơi QR</a></li>
            <li><a href="${prefix}ve-ba-na-hills.html">Vé Sun World Bà Nà Hills</a></li>
            <li><a href="${prefix}ve-nui-than-tai.html">Vé Suối Khoáng Núi Thần Tài</a></li>
            <li><a href="${prefix}ve-ky-uc-hoi-an.html">Vé Show Ký Ức Hội An</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Thông tin &amp; Chính sách</h4>
          <ul>
            <li><a href="${prefix}gioi-thieu.html">Giới thiệu @vevuichoidananghoian</a></li>
            <li><a href="${prefix}cam-nang-an-sap-da-nang-hoi-an.html">Quà tặng: Bản đồ Ăn Sập 3N2Đ</a></li>
            <li><a href="${prefix}blog/index.html">Cẩm nang du lịch (Blog)</a></li>
            <li><a href="${prefix}dieu-khoan-dat-ve.html">Điều khoản đặt vé &amp; Hoàn hủy</a></li>
            <li><a href="${prefix}chinh-sach-bao-mat.html">Chính sách bảo mật</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Hệ thống kênh chính thức</h4>
          <ul>
            <li><a href="${SOCIALS.zalo}" target="_blank" rel="noopener">Zalo: ${SOCIALS.phoneDisplay}</a></li>
            <li><a href="${SOCIALS.facebook}" target="_blank" rel="noopener">Facebook: /vevuichoidananghoian</a></li>
            <li><a href="${SOCIALS.instagram}" target="_blank" rel="noopener">Instagram: @vevuichoidananghoian</a></li>
            <li><a href="${SOCIALS.threads}" target="_blank" rel="noopener">Threads: @vevuichoidananghoian</a></li>
            <li><a href="${SOCIALS.tiktok}" target="_blank" rel="noopener">TikTok: @vevuichoidananghoian</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 Vé Vui Chơi Đà Nẵng – Hội An (${SOCIALS.handle}). Vé QR chính hãng &amp; Tư vấn tour Đà Nẵng – Hội An.</span>
        <span><a href="${prefix}dieu-khoan-dat-ve.html">Điều khoản</a> · <a href="${prefix}chinh-sach-bao-mat.html">Bảo mật</a> · <a href="${prefix}lien-he.html">Liên hệ</a></span>
      </div>
    </div>
  </footer>

  <div class="float-actions">
    <button type="button" id="backToTopBtn" class="back-top-btn" aria-label="Lên đầu trang">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m18 15-6-6-6 6"/></svg>
    </button>
    <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="float-zalo-btn">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      Zalo: ${SOCIALS.phoneDisplay}
    </a>
  </div>

  <div class="mobile-bottom-bar">
    <a href="${SOCIALS.phoneHref}" class="m-btn m-call">Gọi ngay</a>
    <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="m-btn m-zalo">Zalo</a>
    <a href="${prefix}index.html#tu-van-nhanh" class="m-btn m-quote">Check giá ưu đãi</a>
  </div>`;
}

function renderLeadForm(defaultDest = 'Sun World Bà Nà Hills', title = 'Lên lịch trình & Check giá miễn phí') {
  const opts = [
    'Sun World Bà Nà Hills',
    'Suối Khoáng Nóng Núi Thần Tài',
    'Show Ký Ức Hội An',
    'Thuyền Thúng Rừng Dừa 7 Mẫu',
    'Công Viên Nước Mikazuki 365',
    'Combo nhiều điểm Đà Nẵng – Hội An'
  ].map(o => `<option value="${o}"${o === defaultDest ? ' selected' : ''}>${o}</option>`).join('');

  return `
  <div class="lead-card" id="tu-van-nhanh">
    <h2>${title}</h2>
    <p class="sub">Nhận báo giá vé QR đại lý chính xác theo ngày đi trong 3 phút.</p>
    <form class="js-zalo-form">
      <div class="seg-pills">
        <button type="button" class="seg-pill active">Gia đình</button>
        <button type="button" class="seg-pill">Cặp đôi</button>
        <button type="button" class="seg-pill">Nhóm bạn</button>
        <button type="button" class="seg-pill">Công ty</button>
      </div>
      <div class="form-field">
        <label>Chọn điểm vui chơi</label>
        <select name="dest">${opts}</select>
      </div>
      <div class="form-field">
        <label>Ngày dự kiến đi</label>
        <input type="date" name="date" />
      </div>
      <div class="form-2col">
        <div class="form-field">
          <label>Người lớn</label>
          <input type="number" name="adults" min="1" value="2" />
        </div>
        <div class="form-field">
          <label>Trẻ em</label>
          <input type="number" name="kids" min="0" value="0" />
        </div>
      </div>
      <button type="submit" class="lead-submit">Gửi yêu cầu qua Zalo (${SOCIALS.phoneDisplay})</button>
      <div class="toast-msg">Đã sao chép sẵn nội dung hỏi giá! Bạn chỉ cần bấm Dán (Paste) vào khung chat Zalo đang mở nhé.</div>
      <div class="lead-foot">Hoặc nhắn trực tiếp Zalo: <strong>${SOCIALS.phoneDisplay}</strong> (24/7)</div>
    </form>
  </div>`;
}

function wrapPage({ title, description, prefix = '', active = 'home', schemaJson = '', bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow" />
  <meta name="google-site-verification" content="xTYMDUC3BtiU8q-MUzbVx0GCi58MXo-ahHYopIDMV6g" />
  <meta name="msvalidate.01" content="3B251C4B87A3FD02F4690F726B2E402F" />
  <meta property="og:locale" content="vi_VN" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${prefix}assets/photos/bana-hd.jpg" />
  <link rel="icon" type="image/png" href="${prefix}assets/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${prefix}assets/style.css" />
  ${prefix === '' ? '<script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>' : ''}
  ${schemaJson ? `<script type="application/ld+json">${schemaJson}</script>` : ''}
</head>
<body>
  ${renderSiteHeader(prefix, active)}
  <main>${bodyHtml}</main>
  ${renderSiteFooter(prefix)}
  <script src="${prefix}assets/app.js"></script>
</body>
</html>`;
}

// =========================================================================
// 1. PARSE BLOG MARKDOWN FILES (content/blog/*.md)
// =========================================================================
const mdFiles = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.md'));
const posts = mdFiles.map(file => {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const slug = (data.slug || file.replace(/\.md$/, '')).trim();
  const img = (data.image || '/assets/photos/bana-hd.jpg').replace(/^\//, '');
  return {
    slug,
    title: data.title || slug,
    date: data.date || '2026-12-30',
    dateVi: formatDateVi(data.date || '2026-12-30'),
    category: data.category || 'Cẩm nang du lịch',
    description: data.description || '',
    image: img,
    rawBody: body,
    htmlBody: mdToHtml(body)
  };
}).sort((a, b) => b.date.localeCompare(a.date));

// Build blog/posts.json
fs.writeFileSync(path.join(BLOG_OUT_DIR, 'posts.json'), JSON.stringify(posts.map(p => ({
  slug: p.slug, title: p.title, date: p.date, dateVi: p.dateVi, category: p.category,
  description: p.description, image: p.image, url: `blog/${p.slug}.html`
})), null, 2), 'utf8');

// Build each blog/<slug>.html
for (const post of posts) {
  const graph = [{
    '@type': 'Article',
    headline: post.title, description: post.description, datePublished: post.date,
    author: { '@type': 'Organization', name: 'Vé Vui Chơi Đà Nẵng - Hội An' },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}.html`
  }];
  const faqSchema = extractFaqSchema(post.rawBody);
  if (faqSchema) graph.push(faqSchema);
  const schema = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  const wordCount = (post.rawBody || '').split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(2, Math.round(wordCount / 220));
  const bodyHtml = `
    <section class="detail-hero" style="min-height:300px;">
      <img class="bg" src="../${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" />
      <div class="container detail-hero-inner">
        <div class="breadcrumb"><a href="../index.html">Trang chủ</a> / <a href="index.html">Cẩm nang</a> / <span>${escapeHtml(post.category)}</span></div>
        <h1>${escapeHtml(post.title)}</h1>
        <p style="color:rgba(255,255,255,0.88);font-size:14px;">Cập nhật: ${post.dateVi} · ~${wordCount} từ (${readMins} phút đọc) · Tác giả: Đội ngũ tư vấn ${SOCIALS.handle}</p>
      </div>
    </section>
    <div class="container detail-layout">
      <article style="background:#fff;border:1px solid var(--border);border-radius:16px;padding:30px;">
        <img src="../${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" style="width:100%;max-height:420px;object-fit:cover;border-radius:12px;margin-bottom:26px;" />
        ${post.htmlBody}
        <div style="margin-top:32px;padding:18px 20px;background:var(--ice);border:1px solid #d5e7f7;border-radius:12px;display:flex;gap:14px;align-items:center;">
          <img src="../assets/logo.png" alt="Đội ngũ Vé Vui Chơi Đà Nẵng Hội An" style="width:52px;height:52px;border-radius:50%;flex-shrink:0;" />
          <div style="font-size:13.5px;color:var(--text);">
            <strong style="color:var(--navy);">Biên tập bởi Đội ngũ Vé Vui Chơi Đà Nẵng – Hội An (${SOCIALS.handle})</strong><br/>
            Chuyên cập nhật giá vé đại lý thực tế từ hệ thống xuất vé QR chính hãng và tư vấn lịch trình Đà Nẵng – Hội An tối ưu chi phí mỗi ngày.
          </div>
        </div>
        <div class="amber-cta" style="margin-top:26px;padding:24px 26px;">
          <div>
            <h2 style="font-size:20px;">Đặt vé QR chính hãng rẻ hơn mua tại cổng</h2>
            <p style="font-size:13.5px;">Nhắn Zalo kèm ngày đi &amp; số lượng người để nhận báo giá đại lý ưu đãi ngay.</p>
          </div>
          <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="btn-navy">Zalo: ${SOCIALS.phoneDisplay}</a>
        </div>
      </article>
      <aside class="detail-sticky">
        ${renderLeadForm('Sun World Bà Nà Hills', 'Check giá vé nhanh')}
      </aside>
    </div>`;
  fs.writeFileSync(path.join(BLOG_OUT_DIR, `${post.slug}.html`), wrapPage({
    title: `${post.title} | Vé Vui Chơi Đà Nẵng – Hội An`,
    description: post.description, prefix: '../', active: 'blog', schemaJson: schema, bodyHtml
  }), 'utf8');
}

// Build blog/index.html
const blogListHtml = `
  <section class="sec sec-ice" style="padding:44px 0;">
    <div class="container">
      <div class="sec-eyebrow">Cẩm nang &amp; Kinh nghiệm thực tế</div>
      <h1 style="font-size:clamp(28px,3.6vw,38px);font-weight:900;color:var(--navy);margin-bottom:8px;">Kinh Nghiệm Du Lịch Đà Nẵng – Hội An</h1>
      <p style="color:var(--muted);max-width:650px;">Mẹo chọn gói vé tiết kiệm, lịch trình tối ưu và những lưu ý quan trọng tại Bà Nà Hills, Núi Thần Tài, Ký Ức Hội An, Rừng Dừa 7 Mẫu và Mikazuki 365.</p>
    </div>
  </section>
  <section class="sec">
    <div class="container">
      <div class="blog-grid">
        ${posts.map(p => `
        <article class="blog-card">
          <a href="${p.slug}.html" class="blog-thumb"><img src="../${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" /></a>
          <div class="blog-body">
            <div class="blog-meta">${escapeHtml(p.category)} · ${p.dateVi}</div>
            <h3><a href="${p.slug}.html">${escapeHtml(p.title)}</a></h3>
            <p>${escapeHtml(p.description)}</p>
            <div class="blog-foot"><span>${SOCIALS.handle}</span><a href="${p.slug}.html">Đọc chi tiết →</a></div>
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>`;
fs.writeFileSync(path.join(BLOG_OUT_DIR, 'index.html'), wrapPage({
  title: 'Cẩm Nang Du Lịch Đà Nẵng – Hội An | Vé Vui Chơi QR Giá Đại Lý',
  description: 'Tổng hợp kinh nghiệm đi Bà Nà Hills, Núi Thần Tài, Show Ký Ức Hội An, Rừng Dừa 7 Mẫu và lịch trình Đà Nẵng – Hội An tiết kiệm nhất.',
  prefix: '../', active: 'blog', bodyHtml: blogListHtml
}), 'utf8');

// =========================================================================
// 2. BUILD DEDICATED TICKET CATALOG PAGE (ve-vui-choi.html)
// =========================================================================
const catalogCardsHtml = ATTRACTIONS.map(a => `
  <article class="ticket-card" data-city="${escapeHtml(a.city)}">
    <a href="${a.slug}.html" class="ticket-thumb">
      <img src="${a.heroImg}" alt="${escapeHtml(a.title)}" loading="lazy" />
      <span class="ticket-save">${escapeHtml(a.saveBadge)}</span>
    </a>
    <div class="ticket-body">
      <span class="lbt-tag">Vé QR · ${escapeHtml(a.city)}</span>
      <h3><a href="${a.slug}.html">${escapeHtml(a.title)}</a></h3>
      <p class="ticket-meta">Nhận mã QR qua Zalo trong 3 phút · Quét thẳng qua cổng</p>
      <div class="ticket-price-row">
        <div class="price-from"><small>Giá từ</small><span class="old">${a.priceOld}</span><strong>${a.priceFrom}</strong></div>
        <a href="${a.slug}.html" class="btn-card-sm">Xem chi tiết →</a>
      </div>
    </div>
  </article>`).join('');

const catalogBody = `
  <section class="hero-ota" style="min-height:420px;">
    <div class="hero-slides"><div class="hero-slide active"><img src="assets/photos/bana-aerial.jpg" alt="Vé vui chơi Đà Nẵng Hội An" /></div></div>
    <div class="hero-overlay"></div>
    <div class="container hero-inner" style="padding:40px 0;">
      <div class="hero-copy">
        <div class="breadcrumb" style="color:rgba(255,255,255,0.82);"><a href="index.html">Trang chủ</a> / <span>Vé vui chơi</span></div>
        <h1 style="font-size:clamp(28px,3.6vw,44px);">Vé Vui Chơi QR Đà Nẵng – Hội An</h1>
        <p>Đặt trước vé điện tử QR chính hãng cho 5 khu vui chơi nổi bật nhất miền Trung. Rẻ hơn mua tại cổng 30k–80k/vé, không cần xếp hàng.</p>
      </div>
      ${renderLeadForm('Sun World Bà Nà Hills', 'Tìm & Check giá vé theo ngày')}
    </div>
  </section>

  <section class="sec">
    <div class="container">
      <div class="sec-header" style="margin-bottom:20px;">
        <div>
          <div class="sec-eyebrow">Danh mục vé điện tử QR</div>
          <h2>Tất Cả Vé Vui Chơi Đà Nẵng – Hội An</h2>
        </div>
        <span style="font-size:14px;color:var(--muted);font-weight:600;">${ATTRACTIONS.length} điểm đến nổi bật</span>
      </div>

      <div class="filter-pills" id="catalogFilter">
        <button type="button" class="filter-pill active" data-city="ALL">Tất cả (${ATTRACTIONS.length})</button>
        <button type="button" class="filter-pill" data-city="Đà Nẵng">Đà Nẵng (3)</button>
        <button type="button" class="filter-pill" data-city="Hội An">Hội An (2)</button>
      </div>

      <div class="ticket-grid" id="catalogGrid">${catalogCardsHtml}</div>
    </div>
  </section>

  <section class="sec sec-ice">
    <div class="container">
      <div class="sec-header">
        <div>
          <div class="sec-eyebrow">Nhanh gọn – Minh bạch</div>
          <h2>Mua Vé QR Trong 3 Bước</h2>
        </div>
      </div>
      <div class="steps-3">
        <div class="step-card"><div class="step-num">1</div><h3>Chọn điểm &amp; ngày đi</h3><p>Nhắn Zalo ${SOCIALS.phoneDisplay} điểm vui chơi, ngày tham quan và số lượng người lớn / trẻ em.</p></div>
        <div class="step-card"><div class="step-num">2</div><h3>Nhận báo giá đại lý</h3><p>Kiểm tra đúng giá ngày đi trên hệ thống đại lý, tư vấn gói combo tiết kiệm nhất cho đoàn.</p></div>
        <div class="step-card"><div class="step-num">3</div><h3>Nhận mã QR sau 3 phút</h3><p>Xác nhận xong nhận ngay vé QR chính hãng qua Zalo, tới cổng quét thẳng lên cáp / vào khu vui chơi.</p></div>
      </div>
    </div>
  </section>
  <script>
    document.querySelectorAll('#catalogFilter .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#catalogFilter .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const city = btn.dataset.city;
        document.querySelectorAll('#catalogGrid .ticket-card').forEach(card => {
          card.style.display = (city === 'ALL' || card.dataset.city === city) ? '' : 'none';
        });
      });
    });
  </script>`;

fs.writeFileSync(path.join(__dirname, 've-vui-choi.html'), wrapPage({
  title: 'Vé Vui Chơi Đà Nẵng – Hội An | Đặt Vé QR Chính Hãng Giá Đại Lý',
  description: 'Danh mục đầy đủ vé vui chơi QR Đà Nẵng – Hội An: Sun World Bà Nà Hills, Núi Thần Tài, Show Ký Ức Hội An, Rừng Dừa 7 Mẫu, Mikazuki 365. Xuất nhanh 3 phút.',
  prefix: '', active: 'catalog', bodyHtml: catalogBody
}), 'utf8');

// =========================================================================
// 2B. BUILD 5 DEDICATED ATTRACTION DETAIL PAGES (LABANTOUR BENTO UX)
// =========================================================================
const BENTO_GALLERIES = {
  've-ba-na-hills': ['assets/photos/bana-golden-clouds.jpg', 'assets/photos/bana-aerial.jpg', 'assets/photos/bana-french-village.jpg', 'assets/photos/bana-golden-walkway.jpg', 'assets/photos/danang-dragon-street.jpg'],
  've-nui-than-tai': ['assets/photos/vietnam-hot-spring-mud.jpg', 'assets/photos/danang-aerial-coast.jpg', 'assets/photos/danang-coastal-city.jpg', 'assets/photos/danang-thuan-phuoc.jpg', 'assets/photos/danang-dragon-blue.jpg'],
  've-ky-uc-hoi-an': ['assets/photos/hoian-lantern-festival.jpg', 'assets/photos/hoian-boat-night.jpg', 'assets/photos/hoian-street-color.jpg', 'assets/photos/hoian-yellow-lanterns.jpg', 'assets/photos/basket-hd.jpg'],
  've-rung-dua-7-mau': ['assets/photos/basket-hd.jpg', 'assets/photos/hoian-street-color.jpg', 'assets/photos/hoian-yellow-lanterns.jpg', 'assets/photos/hoian-boat-night.jpg', 'assets/photos/hoian-lantern-festival.jpg'],
  've-mikazuki-365': ['assets/photos/danang-coastal-city.jpg', 'assets/photos/danang-thuan-phuoc.jpg', 'assets/photos/vietnam-hot-spring-mud.jpg', 'assets/photos/danang-dragon-street.jpg', 'assets/photos/danang-aerial-coast.jpg']
};

for (const item of ATTRACTIONS) {
  const photos = BENTO_GALLERIES[item.slug] || [item.heroImg, item.galleryImg, item.heroImg, item.galleryImg, item.heroImg];
  const schema = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Product',
    name: item.title, description: item.seoDesc,
    offers: { '@type': 'Offer', priceCurrency: 'VND', availability: 'https://schema.org/InStock', url: `${SITE_URL}/${item.slug}.html` }
  });
  const rows = item.packages.map(pkg => `
    <tr>
      <td><span class="pkg-t">${escapeHtml(pkg.name)}</span><span class="pkg-d">${escapeHtml(pkg.sub)}</span></td>
      <td>${escapeHtml(pkg.target)}</td>
      <td class="p-old">${escapeHtml(pkg.old)}</td>
      <td class="p-new">${escapeHtml(pkg.deal)}</td>
      <td><a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="btn-table">Đặt Zalo</a></td>
    </tr>`).join('');

  const otherCards = ATTRACTIONS.filter(a => a.slug !== item.slug).slice(0, 3).map(a => `
    <article class="ticket-card">
      <a href="${a.slug}.html" class="ticket-thumb">
        <img src="${a.heroImg}" alt="${escapeHtml(a.title)}" loading="lazy" />
        <span class="ticket-save">${escapeHtml(a.saveBadge)}</span>
      </a>
      <div class="ticket-body">
        <span class="lbt-tag">Vé QR · ${escapeHtml(a.city)}</span>
        <h3><a href="${a.slug}.html">${escapeHtml(a.title)}</a></h3>
        <p class="ticket-meta">Nhận mã QR qua Zalo · Quét vào cổng nhanh</p>
        <div class="ticket-price-row">
          <div class="price-from"><small>Giá từ</small><strong>${a.priceFrom}</strong></div>
          <a href="${a.slug}.html" class="btn-card-sm">Xem chi tiết →</a>
        </div>
      </div>
    </article>`).join('');

  const detailBody = `
    <div class="container">
      <div class="sp-head">
        <div class="breadcrumb"><a href="index.html">Trang chủ</a> / <a href="ve-vui-choi.html">Vé vui chơi</a> / <span>${escapeHtml(item.shortName)}</span></div>
        <h1>${escapeHtml(item.title)}</h1>
        <div class="sp-meta">
          <span class="lbt-tag" style="margin:0;">Vé QR, vào cổng nhanh</span>
          <span class="rating"><span>★</span> 4,9/5</span>
          <span>Địa chỉ: ${escapeHtml(item.address)}</span>
          <span>Giờ mở cửa: ${escapeHtml(item.hours)}</span>
        </div>
      </div>

      <div class="bento-gallery">
        <div class="bento-main"><img src="${photos[0]}" alt="${escapeHtml(item.title)}" /></div>
        <div class="bento-sub">
          <img src="${photos[1]}" alt="${escapeHtml(item.shortName)} góc 2" loading="lazy" />
          <img src="${photos[2]}" alt="${escapeHtml(item.shortName)} góc 3" loading="lazy" />
          <img src="${photos[3]}" alt="${escapeHtml(item.shortName)} góc 4" loading="lazy" />
          <img src="${photos[4]}" alt="${escapeHtml(item.shortName)} góc 5" loading="lazy" />
        </div>
      </div>

      <div class="sp-layout">
        <div>
          <nav class="sp-tabs" aria-label="Mục lục sản phẩm">
            <a href="#noi-bat" class="active">Nổi bật</a>
            <a href="#bang-gia">Bảng giá</a>
            <a href="#luu-y">Lưu ý</a>
            <a href="#cach-su-dung">Cách sử dụng</a>
            <a href="#hoi-dap">Hỏi đáp</a>
          </nav>

          <section id="noi-bat" class="sp-block">
            <h2>Có gì nổi bật</h2>
            <p style="font-size:15px;color:var(--text);margin-bottom:16px;">${escapeHtml(item.summary)}</p>
            <div class="highlight-grid">
              <div class="highlight-item"><b>✓</b><span>Vé điện tử QR chính hãng — quét thẳng qua cổng không xếp hàng</span></div>
              <div class="highlight-item"><b>✓</b><span>Giá đại lý ưu đãi — ${escapeHtml(item.saveBadge)} so với mua tại quầy</span></div>
              <div class="highlight-item"><b>✓</b><span>Nhận mã QR nhanh trong 3 phút qua Zalo ${SOCIALS.phoneDisplay}</span></div>
              <div class="highlight-item"><b>✓</b><span>Hỗ trợ tư vấn chọn gói tiết kiệm &amp; lịch trình Đà Nẵng – Hội An miễn phí</span></div>
            </div>
          </section>

          <section id="bang-gia" class="sp-block">
            <h2>Bảng giá vé ${escapeHtml(item.shortName)} 2027</h2>
            <div class="table-card">
              <table>
                <thead><tr><th>Gói dịch vụ</th><th>Đối tượng</th><th>Giá niêm yết</th><th>Giá vé QR đại lý</th><th></th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
            <p style="font-size:13px;color:var(--muted);margin-top:10px;">Giá tham khảo theo ngày thường; cuối tuần hoặc Lễ Tết có thể điều chỉnh theo khu du lịch. Nhắn Zalo để nhận báo giá chính xác theo ngày đi.</p>
          </section>

          <section id="luu-y" class="sp-block">
            <h2>Lưu ý quan trọng trước khi đi</h2>
            <div class="info-box">
              <ul>${item.notes.map(n => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
            </div>
          </section>

          <section id="cach-su-dung" class="sp-block">
            <h2>Cách đặt và sử dụng vé QR</h2>
            <div class="steps-3">
              <div class="step-card"><div class="step-num">1</div><h3>Gửi ngày đi &amp; số vé</h3><p>Nhắn Zalo ${SOCIALS.phoneDisplay} hoặc điền form bên phải để kiểm tra đúng giá ngày tham quan.</p></div>
              <div class="step-card"><div class="step-num">2</div><h3>Xác nhận &amp; nhận QR</h3><p>Sau khi xác nhận, mã QR chính hãng được gửi trực tiếp về Zalo trong 3 phút.</p></div>
              <div class="step-card"><div class="step-num">3</div><h3>Quét thẳng qua cổng</h3><p>Mở ảnh mã QR trên điện thoại và quét trực tiếp tại cổng kiểm soát, không cần đổi vé giấy.</p></div>
            </div>
          </section>

          <section id="hoi-dap" class="sp-block">
            <h2>Hỏi đáp nhanh về ${escapeHtml(item.shortName)}</h2>
            <div class="faq-list">
              <details open><summary>Vé QR đặt trước có cần đổi sang vé giấy tại cổng không?</summary><p>Không cần. Bạn chỉ cần lưu ảnh mã QR trên điện thoại, tăng độ sáng màn hình và quét thẳng qua cổng kiểm soát.</p></details>
              <details><summary>Nên đặt vé ${escapeHtml(item.shortName)} trước bao lâu?</summary><p>Vé QR được xuất trong 3 phút nên bạn có thể đặt trước 1 ngày hoặc trước giờ đến cổng 30 phút. Dịp cuối tuần/Lễ Tết nên đặt trước 1–2 ngày để giữ suất buffet/ghế đẹp.</p></details>
              <details><summary>Đi nhóm gia đình hoặc công ty có được giảm thêm không?</summary><p>Có. Đặt gộp từ 4 khách trở lên hoặc gộp 2–3 khu vui chơi tại Đà Nẵng – Hội An sẽ nhận mức ưu đãi đoàn tốt hơn qua Zalo ${SOCIALS.phoneDisplay}.</p></details>
            </div>
          </section>
        </div>

        <aside class="sp-aside">
          <div class="aside-price-box">
            <small>Giá vé QR ưu đãi từ</small>
            <div class="big-price">${item.priceFrom}<span class="old-p">${item.priceOld}</span></div>
            <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="lead-submit" style="display:flex;align-items:center;justify-content:center;">Đặt vé QR nhanh qua Zalo</a>
            <p style="font-size:12.5px;color:var(--muted);margin-top:10px;text-align:center;">Nhận mã QR trong 3 phút · Quét thẳng qua cổng</p>
          </div>
          <h3 style="font-size:16px;font-weight:800;color:var(--navy);margin-bottom:4px;">Cần tư vấn trước khi mua vé?</h3>
          <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">Điền nhanh thông tin để nhận báo giá chính xác theo ngày đi.</p>
          <form class="js-zalo-form">
            <input type="hidden" name="dest" value="${escapeHtml(item.title)}" />
            <div class="form-field"><label>Ngày dùng vé</label><input type="date" name="date" /></div>
            <div class="form-2col">
              <div class="form-field"><label>Người lớn</label><input type="number" name="adults" min="1" value="2" /></div>
              <div class="form-field"><label>Trẻ em</label><input type="number" name="kids" min="0" value="0" /></div>
            </div>
            <button type="submit" class="lead-submit-blue">Gửi yêu cầu tư vấn qua Zalo</button>
            <div class="toast-msg">Đã sao chép sẵn nội dung hỏi giá! Bạn chỉ cần bấm Dán vào khung chat Zalo đang mở nhé.</div>
            <div class="lead-foot">Hotline / Zalo trực tiếp: <strong>${SOCIALS.phoneDisplay}</strong></div>
          </form>
        </aside>
      </div>
    </div>

    <section class="sec sec-ice">
      <div class="container">
        <div class="sec-header">
          <div><div class="sec-eyebrow">Đi kèm vé này</div><h2>Kết hợp thêm điểm vui chơi tại Đà Nẵng – Hội An</h2></div>
          <a href="ve-vui-choi.html" class="btn-pill-outline">Xem tất cả vé →</a>
        </div>
        <div class="ticket-grid">${otherCards}</div>
      </div>
    </section>`;

  fs.writeFileSync(path.join(__dirname, `${item.slug}.html`), wrapPage({
    title: `${item.title} Giá Đại Lý 2027 | Vé QR Chính Hãng Đà Nẵng – Hội An`,
    description: item.seoDesc, prefix: '', active: item.slug, schemaJson: schema, bodyHtml: detailBody
  }), 'utf8');
}

// =========================================================================
// 3. BUILD DEDICATED CONTACT & SOCIAL PAGE (lien-he.html)
// =========================================================================
const contactBody = `
  <section class="sec sec-ice" style="padding:48px 0;">
    <div class="container">
      <div class="sec-eyebrow">Hỗ trợ nhanh 24/7</div>
      <h1 style="font-size:clamp(28px,3.6vw,40px);font-weight:900;color:var(--navy);margin-bottom:8px;">Liên Hệ Đặt Vé &amp; Hệ Thống Kênh Chính Thức</h1>
      <p style="color:var(--muted);max-width:650px;">Nhắn tin trực tiếp qua Zalo hoặc bất kỳ kênh chính thức <strong>${SOCIALS.handle}</strong> nào bên dưới để được check giá đại lý theo ngày đi và tư vấn lịch trình Đà Nẵng – Hội An miễn phí.</p>
    </div>
  </section>
  <section class="sec">
    <div class="container detail-layout" style="padding:0;">
      <div>
        <div class="why-grid" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));margin-bottom:28px;">
          <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="why-card">
            <div class="why-icon" style="background:#e6f0ff;color:#0068ff;font-weight:900;">Zalo</div>
            <h3>Zalo Đặt Vé Nhanh</h3>
            <p><strong>${SOCIALS.phoneDisplay}</strong> — Phản hồi 2–3 phút, xuất vé QR trực tiếp.</p>
          </a>
          <a href="${SOCIALS.facebook}" target="_blank" rel="noopener" class="why-card">
            <div class="why-icon">FB</div>
            <h3>Facebook Fanpage</h3>
            <p>fb.com/vevuichoidananghoian — Cập nhật ưu đãi &amp; review thực tế.</p>
          </a>
          <a href="${SOCIALS.instagram}" target="_blank" rel="noopener" class="why-card">
            <div class="why-icon">IG</div>
            <h3>Instagram</h3>
            <p>@vevuichoidananghoian — Góc check-in đẹp &amp; mẹo đi chơi.</p>
          </a>
          <a href="${SOCIALS.threads}" target="_blank" rel="noopener" class="why-card">
            <div class="why-icon">@</div>
            <h3>Threads</h3>
            <p>@vevuichoidananghoian — Hỏi đáp nhanh lịch trình &amp; giá vé.</p>
          </a>
          <a href="${SOCIALS.tiktok}" target="_blank" rel="noopener" class="why-card">
            <div class="why-icon">TT</div>
            <h3>TikTok</h3>
            <p>@vevuichoidananghoian — Clip review nhanh 30s các khu vui chơi.</p>
          </a>
        </div>
        <div class="info-box">
          <h3>Cam kết khi đặt vé qua @vevuichoidananghoian</h3>
          <ul>
            <li>100% vé điện tử QR chính hãng, tới nơi quét thẳng qua cổng không xếp hàng.</li>
            <li>Báo giá rõ ràng trước khi thanh toán, không phát sinh phụ phí ẩn.</li>
            <li>Hỗ trợ tư vấn ghép lịch trình Đà Nẵng – Hội An hợp lý hoàn toàn miễn phí.</li>
          </ul>
        </div>
      </div>
      <aside>${renderLeadForm('Combo nhiều điểm Đà Nẵng – Hội An', 'Gửi yêu cầu báo giá nhanh')}</aside>
    </div>
  </section>`;

fs.writeFileSync(path.join(__dirname, 'lien-he.html'), wrapPage({
  title: 'Liên Hệ Đặt Vé QR Đà Nẵng – Hội An | Zalo 0329 327 491',
  description: 'Liên hệ đặt vé vui chơi Đà Nẵng – Hội An giá đại lý qua Zalo 0329 327 491 hoặc hệ thống kênh chính thức @vevuichoidananghoian.',
  prefix: '', active: 'contact', bodyHtml: contactBody
}), 'utf8');

// =========================================================================
// 3B. BUILD LEAD MAGNET PAGE: CẨM NANG ĂN SẬP & LỊCH TRÌNH 3N2Đ
// =========================================================================
const foodGuideBody = `
  <section class="detail-hero" style="min-height:330px;">
    <img class="bg" src="assets/photos/vietnam-noodle-bowl.jpg" alt="Cẩm nang Ăn Sập và Lịch trình Đà Nẵng Hội An 3N2Đ" />
    <div class="container detail-hero-inner">
      <div class="breadcrumb"><a href="index.html">Trang chủ</a> / <span>Quà tặng miễn phí</span></div>
      <div class="hero-pill"><span class="dot"></span>Quà tặng độc quyền từ ${SOCIALS.handle}</div>
      <h1>Cẩm Nang Ăn Sập Đà Nẵng – Hội An &amp; Lịch Trình 3N2Đ</h1>
      <p style="max-width:720px;color:rgba(255,255,255,0.92);font-size:15.5px;">Tổng hợp các tọa độ ăn ngon chuẩn vị bản địa (giá bình dân, không chặt chém), lịch trình đi chơi không ngược đường và bảng tiết kiệm tiền vé QR cho nhóm bạn &amp; gia đình.</p>
      <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" onclick="window.print()" class="btn-amber" style="padding:10px 22px;font-size:14px;">Lưu / In thành file PDF</button>
        <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="btn-glass" style="padding:10px 20px;font-size:14px;">Nhắn Zalo check giá vé QR</a>
      </div>
    </div>
  </section>

  <div class="container detail-layout">
    <div>
      <h2 style="font-size:24px;font-weight:900;color:var(--navy);margin-bottom:14px;">1. Danh sách 12 món ngon PHẢI THỬ tại Đà Nẵng – Hội An</h2>
      <p style="color:var(--muted);font-size:14.5px;margin-bottom:18px;">Lưu sẵn bảng này vào điện thoại để đi tới quận nào có ngay quán ngon gần nhất, không mất công tìm kiếm giữa trời nắng.</p>

      <div class="table-card" style="margin-bottom:28px;">
        <table>
          <thead><tr><th>Món đặc sản</th><th>Khu vực / Gợi ý nổi tiếng</th><th>Giá tham khảo</th><th>Khung giờ ngon nhất</th></tr></thead>
          <tbody>
            <tr><td><span class="pkg-t">Mì Quảng (tôm thịt / ếch / gà)</span><span class="pkg-d">Nước dùng đậm đà, ăn kèm bánh tráng nướng &amp; rau sống</span></td><td>Mì Quảng 1A (Hải Phòng), Mì Quảng Bà Mua, Mì Quảng ếch Bếp Trang</td><td class="p-new">35k – 55k</td><td>Ăn sáng 07h–10h</td></tr>
            <tr><td><span class="pkg-t">Bánh xèo – Nem lụi</span><span class="pkg-d">Vỏ giòn rụm, nước chấm tương đậu phộng béo ngậy</span></td><td>Bánh xèo Bà Dưỡng (Hoàng Diệu), Bánh xèo Cô Mười</td><td class="p-new">60k – 90k/người</td><td>Chiều tối 16h–21h</td></tr>
            <tr><td><span class="pkg-t">Bánh tráng cuốn thịt heo 2 đầu da</span><span class="pkg-d">Thịt luộc mềm, mắm nêm chuẩn vị Đà Nẵng</span></td><td>Bà Mua, Đại Lộc, Quán Mậu (Đỗ Thúc Tịnh)</td><td class="p-new">80k – 120k/phần</td><td>Ăn trưa / tối</td></tr>
            <tr><td><span class="pkg-t">Hải sản tươi sống ven biển</span><span class="pkg-d">Nên chọn quán niêm yết giá rõ ràng trên bể</span></td><td>Hải sản Năm Đảnh, Bé Mặn, Mộc Quán (khu Mỹ Khê)</td><td class="p-new">200k – 350k/người</td><td>Ăn tối 18h–21h</td></tr>
            <tr><td><span class="pkg-t">Ăn vặt Chợ Cồn &amp; Kem bơ</span><span class="pkg-d">Bánh bèo, nậm, lọc, ốc hút, bánh tráng kẹp, kem bơ</span></td><td>Khu ẩm thực Chợ Cồn, Kem bơ Cô Vân (Chợ Bắc Mỹ An)</td><td class="p-new">15k – 35k/món</td><td>14h30 – 17h30</td></tr>
            <tr><td><span class="pkg-t">Chè sầu Liên</span><span class="pkg-d">Món tráng miệng "quốc dân" của khách du lịch Đà Nẵng</span></td><td>Hệ thống Chè Liên (Hoàng Diệu, Hải Phòng, Lê Thanh Nghị)</td><td class="p-new">30k – 40k/ly</td><td>Cả ngày</td></tr>
            <tr><td><span class="pkg-t">Cao lầu Hội An</span><span class="pkg-d">Sợi mì vàng dai, thịt xá xíu thơm, tóp mỡ giòn</span></td><td>Cao lầu Không Gian Xanh, Thanh (Thái Phiên), Chợ Hội An</td><td class="p-new">40k – 55k/tô</td><td>Trưa / Chiều</td></tr>
            <tr><td><span class="pkg-t">Cơm gà Hội An</span><span class="pkg-d">Cơm nấu nước luộc gà vàng óng, gà xé trộn rau răm</span></td><td>Cơm gà Bà Buội (Phan Châu Trinh), Cơm gà Xi, Bà Nga</td><td class="p-new">45k – 65k/đĩa</td><td>Trưa / Tối</td></tr>
            <tr><td><span class="pkg-t">Bánh mì Phố Cổ</span><span class="pkg-d">Vỏ giòn rụm, nhân pate &amp; sốt gia truyền</span></td><td>Bánh mì Phượng (Phan Châu Trinh), Madam Khánh</td><td class="p-new">25k – 40k/ổ</td><td>Sáng / Chiều</td></tr>
            <tr><td><span class="pkg-t">Nước Mót thảo mộc</span><span class="pkg-d">Trà sả chanh lá sen giải nhiệt cực đã + check-in Phố Cổ</span></td><td>150 Trần Phú, Phố Cổ Hội An</td><td class="p-new">18k – 20k/ly</td><td>15h00 – 21h00</td></tr>
          </tbody>
        </table>
      </div>

      <h2 style="font-size:24px;font-weight:900;color:var(--navy);margin-bottom:14px;">2. Lịch trình 3 Ngày 2 Đêm Đà Nẵng – Hội An tối ưu đường đi</h2>
      <div class="info-box">
        <h3>Ngày 1: Sun World Bà Nà Hills → Biển Mỹ Khê → Hải sản tối</h3>
        <ul>
          <li><strong>07h30:</strong> Ăn sáng Mì Quảng rồi xuất phát lên <a href="ve-ba-na-hills.html" style="color:var(--blue);font-weight:700;">Sun World Bà Nà Hills</a> (chọn Combo Cáp + Buffet từ 1.240k tiết kiệm 140k so với mua lẻ).</li>
          <li><strong>08h30 – 15h30:</strong> Check-in Cầu Vàng sáng sớm vắng người, ăn Buffet Bốn Mùa, dạo Làng Pháp, chơi Fantasy Park.</li>
          <li><strong>17h00 – 21h00:</strong> Về tắm biển Mỹ Khê, ăn hải sản tối, dạo Cầu Rồng &amp; Cầu Tình Yêu.</li>
        </ul>
      </div>
      <div class="info-box">
        <h3>Ngày 2: Núi Thần Tài → Rừng Dừa 7 Mẫu → Phố Cổ &amp; Show Ký Ức Hội An</h3>
        <ul>
          <li><strong>08h00 – 14h00:</strong> Vui chơi tắm khoáng, Onsen, công viên nước &amp; ăn trưa tại <a href="ve-nui-than-tai.html" style="color:var(--blue);font-weight:700;">Núi Thần Tài (Gói Tích Lộc từ 690k)</a>.</li>
          <li><strong>15h30 – 16h30:</strong> Di chuyển về Cẩm Thanh chèo <a href="ve-rung-dua-7-mau.html" style="color:var(--blue);font-weight:700;">Thuyền thúng Rừng Dừa 7 Mẫu (từ 160k/thúng 2 NL)</a>.</li>
          <li><strong>17h00 – 18h30:</strong> Dạo Phố Cổ Hội An, uống nước Mót, ăn Cao lầu / Cơm gà.</li>
          <li><strong>18h45 – 21h00:</strong> Tham quan Công viên Ấn Tượng &amp; xem <a href="ve-ky-uc-hoi-an.html" style="color:var(--blue);font-weight:700;">Show Ký Ức Hội An (từ 530k)</a> rồi về lại Đà Nẵng.</li>
        </ul>
      </div>
      <div class="info-box">
        <h3>Ngày 3: Chùa Linh Ứng / Mikazuki 365 → Chợ Hàn mua quà → Ra sân bay</h3>
        <ul>
          <li><strong>08h30 – 12h30:</strong> Nếu đi gia đình có trẻ nhỏ hoặc trời nắng/mưa, ghé <a href="ve-mikazuki-365.html" style="color:var(--blue);font-weight:700;">Công viên nước trong nhà Mikazuki 365 (từ 335k)</a> — chỉ cách sân bay 15 phút.</li>
          <li><strong>13h00 – 15h00:</strong> Ăn bánh tráng cuốn thịt heo, ghé Chợ Hàn / Chợ Cồn mua chả bò, mực rim me rồi ra sân bay.</li>
        </ul>
      </div>

      <div class="amber-cta" style="margin-top:24px;padding:24px 28px;">
        <div>
          <h2 style="font-size:21px;">Đi nhóm 4 người tiết kiệm ngay 400k – 800k tiền vé!</h2>
          <p style="font-size:14px;">Nhắn Zalo kèm ngày đi &amp; số lượng người để nhận bảng báo giá gộp vé QR chính hãng rẻ hơn mua tại cổng.</p>
        </div>
        <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="btn-navy">Zalo: ${SOCIALS.phoneDisplay}</a>
      </div>
    </div>

    <aside class="detail-sticky">
      ${renderLeadForm('Combo nhiều điểm Đà Nẵng – Hội An', 'Nhận báo giá gộp 3N2Đ')}
    </aside>
  </div>`;

fs.writeFileSync(path.join(__dirname, 'cam-nang-an-sap-da-nang-hoi-an.html'), wrapPage({
  title: 'Cẩm Nang Ăn Sập Đà Nẵng – Hội An & Lịch Trình 3N2Đ | Quà Tặng Miễn Phí',
  description: 'Lưu ngay bản đồ 12 món ngon phải thử tại Đà Nẵng – Hội An (Mì Quảng, Bánh xèo, Cao lầu, Cơm gà, Nước Mót) kèm lịch trình 3N2Đ và mẹo đặt vé QR tiết kiệm.',
  prefix: '', active: 'gift', bodyHtml: foodGuideBody
}), 'utf8');

// =========================================================================
// 3C. BUILD TOURS CATALOG + 4 DEDICATED TOUR DETAIL PAGES
// =========================================================================
const TOURS = [
  {
    slug: 'tour-ba-na-hills-1-ngay',
    type: 'Tour 1 ngày',
    badge: 'Hằng ngày · Tour ghép',
    title: 'Tour Bà Nà Hills 1 Ngày Từ Đà Nẵng (Đưa Đón + Buffet)',
    duration: '1 ngày (07:30 – 16:30)',
    transport: 'Xe du lịch đưa đón tận khách sạn Đà Nẵng',
    summary: 'Hành trình trọn gói khám phá Cầu Vàng, Làng Pháp, vườn hoa Le Jardin, Fantasy Park và thưởng thức Buffet trưa hơn 80 món trên đỉnh núi Chúa mà không cần lo tự đặt xe hay xếp hàng.',
    seoDesc: 'Đặt Tour Bà Nà Hills 1 ngày khởi hành hằng ngày từ Đà Nẵng: xe đưa đón tận khách sạn, hướng dẫn viên, vé cáp treo khứ hồi và buffet trưa. Nhận báo giá tốt qua Zalo.',
    photos: ['assets/photos/bana-aerial.jpg', 'assets/photos/bana-golden-clouds.jpg', 'assets/photos/bana-french-village.jpg', 'assets/photos/bana-golden-walkway.jpg', 'assets/photos/danang-dragon-street.jpg'],
    timeline: [
      { time: '07:30 – 08:00', title: 'Đón khách tại khách sạn trung tâm Đà Nẵng', desc: 'Xe du lịch đời mới và hướng dẫn viên đón đoàn khởi hành đi khu du lịch Sun World Bà Nà Hills.' },
      { time: '09:00 – 11:30', title: 'Lên cáp treo · Check-in Cầu Vàng & Vườn hoa', desc: 'Đi tuyến cáp treo đạt kỷ lục thế giới, chụp ảnh Cầu Vàng, dạo vườn hoa Le Jardin D\'Amour, Chùa Linh Ứng và Hầm rượu Debay (tự túc vé hầm rượu).' },
      { time: '11:30 – 13:00', title: 'Dùng Buffet trưa tại nhà hàng trên đỉnh Bà Nà', desc: 'Thưởng thức thực đơn buffet phong phú Á – Âu và nghỉ ngơi thư giãn.' },
      { time: '13:00 – 15:30', title: 'Khám phá Làng Pháp & Fantasy Park', desc: 'Tự do vui chơi các trò chơi trong nhà tại Fantasy Park, tham quan Quảng trường Nhật Thực và Làng Pháp cổ kính.' },
      { time: '15:30 – 16:30', title: 'Xuống cáp treo · Trả khách về Đà Nẵng', desc: 'Xe đưa đoàn về lại khách sạn trung tâm Đà Nẵng, kết thúc chương trình.' }
    ],
    included: ['Xe du lịch máy lạnh đưa đón 2 chiều tại trung tâm Đà Nẵng', 'Hướng dẫn viên nhiệt tình theo suốt hành trình', 'Vé cáp treo khứ hồi Sun World Bà Nà Hills', 'Buffet trưa theo chương trình (nếu chọn gói có ăn)', 'Nước suối & bảo hiểm du lịch theo tour'],
    excluded: ['Chi phí cá nhân, đồ uống gọi thêm ngoài chương trình', 'Vé Bảo tàng sáp, Hầm rượu Debay, Máng trượt, trò chơi có thưởng', 'Thuế VAT (nếu xuất hóa đơn theo yêu cầu)']
  },
  {
    slug: 'tour-nui-than-tai-1-ngay',
    type: 'Tour 1 ngày',
    badge: 'Hằng ngày · Gia đình yêu thích',
    title: 'Tour Suối Khoáng Nóng Núi Thần Tài 1 Ngày Từ Đà Nẵng',
    duration: '1 ngày (08:00 – 16:30)',
    transport: 'Xe du lịch đưa đón tận khách sạn Đà Nẵng',
    summary: 'Ngày nghỉ dưỡng trọn vẹn giữa thiên nhiên Bà Nà Núi Chúa: tắm khoáng nóng, Onsen chuẩn Nhật, công viên nước, công viên khủng long Jura Park và ăn trưa ngon miệng.',
    seoDesc: 'Tour Núi Thần Tài 1 ngày khởi hành hằng ngày từ Đà Nẵng gồm xe đưa đón, hướng dẫn viên, vé vào cổng trọn gói tắm khoáng Onsen, công viên nước và ăn trưa.',
    photos: ['assets/photos/vietnam-hot-spring-mud.jpg', 'assets/photos/danang-aerial-coast.jpg', 'assets/photos/danang-coastal-city.jpg', 'assets/photos/danang-thuan-phuoc.jpg', 'assets/photos/danang-dragon-blue.jpg'],
    timeline: [
      { time: '08:00 – 08:30', title: 'Đón khách tại Đà Nẵng khởi hành đi Hòa Vang', desc: 'Xe đón tận khách sạn, di chuyển khoảng 45 phút đến khu bảo tồn thiên nhiên Bà Nà Núi Chúa.' },
      { time: '09:15 – 11:30', title: 'Công viên nước · Đền Thần Tài · Công viên Khủng Long', desc: 'Di chuyển bằng xe điện nội khu, vui chơi đường trượt nước, dòng sông lười và chụp ảnh tại Jura Park.' },
      { time: '11:30 – 13:30', title: 'Ăn trưa & Nghỉ ngơi tại nhà hàng', desc: 'Thưởng thức bữa trưa nóng hổi theo gói tour đã chọn.' },
      { time: '13:30 – 15:30', title: 'Tắm khoáng nóng · Tháp Onsen Nhật Bản · Tắm bùn', desc: 'Thư giãn ngâm khoáng nóng, xông hơi khô/ướt, thưởng thức trứng trường thọ (tắm bùn nâng cấp theo nhu cầu).' },
      { time: '15:30 – 16:30', title: 'Tắm tráng · Xe đưa về lại Đà Nẵng', desc: 'Kết thúc ngày thư giãn nhẹ nhàng, trả khách tại khách sạn.' }
    ],
    included: ['Xe du lịch đưa đón 2 chiều tận nơi tại Đà Nẵng', 'Hướng dẫn viên hỗ trợ check-in và chăm sóc đoàn', 'Vé vào cổng Núi Thần Tài (khoáng nóng, Onsen, công viên nước, khủng long, phim 9D–12D)', 'Bữa trưa theo chương trình tour', 'Nước suối & bảo hiểm du lịch'],
    excluded: ['Dịch vụ tắm bùn khoáng, tắm trà/sữa/rượu vang (có thể đăng ký thêm giá ưu đãi)', 'Thuê Bungalow nghỉ riêng và chi phí cá nhân', 'Thuế VAT']
  },
  {
    slug: 'tour-ngu-hanh-son-rung-dua-hoi-an-1-ngay',
    type: 'Tour 1 ngày',
    badge: 'Khởi hành chiều · Siêu hot',
    title: 'Tour Ngũ Hành Sơn – Rừng Dừa 7 Mẫu – Phố Cổ Hội An 1 Ngày',
    duration: 'Nửa ngày chiều tối (14:00 – 21:00)',
    transport: 'Xe du lịch đưa đón tận khách sạn Đà Nẵng',
    summary: 'Tuyến tour chiều tối bán chạy nhất Đà Nẵng: leo Ngũ Hành Sơn, chèo thuyền thúng Rừng Dừa 7 Mẫu xem múa thúng, ăn tối đặc sản và dạo Phố Cổ Hội An lung linh đèn lồng.',
    seoDesc: 'Tour Ngũ Hành Sơn – Rừng Dừa 7 Mẫu – Phố Cổ Hội An khởi hành hằng ngày lúc 14h từ Đà Nẵng. Bao gồm xe đưa đón, HDV, vé thuyền thúng và bữa tối đặc sản Hội An.',
    photos: ['assets/photos/basket-hd.jpg', 'assets/photos/danang-aerial-coast.jpg', 'assets/photos/hoian-street-color.jpg', 'assets/photos/hoian-lantern-festival.jpg', 'assets/photos/hoian-boat-night.jpg'],
    timeline: [
      { time: '14:00 – 14:30', title: 'Đón khách tại Đà Nẵng · Tham quan Ngũ Hành Sơn', desc: 'Khám phá động Huyền Không, chùa Linh Ứng Non Nước và làng đá mỹ nghệ truyền thống.' },
      { time: '15:45 – 16:45', title: 'Chèo thuyền thúng Rừng Dừa 7 Mẫu (Cẩm Thanh)', desc: 'Ngồi thuyền thúng len lỏi trong rừng dừa nước xanh mát, xem nghệ nhân múa thúng xoay vòng và quăng chài.' },
      { time: '17:15 – 18:30', title: 'Dùng bữa tối đặc sản Hội An', desc: 'Thưởng thức cao lầu, cơm gà, bánh bao bánh vạc đậm vị phố cổ.' },
      { time: '18:30 – 20:30', title: 'Dạo Phố Cổ Hội An lên đèn · Thả hoa đăng', desc: 'Tự do chụp ảnh Chùa Cầu, phố đèn lồng sông Hoài (có thể kết hợp nâng cấp xem Show Ký Ức Hội An).' },
      { time: '20:30 – 21:15', title: 'Xe đưa đoàn về lại trung tâm Đà Nẵng', desc: 'Trả khách tại khách sạn, kết thúc hành trình.' }
    ],
    included: ['Xe du lịch đưa đón 2 chiều từ Đà Nẵng', 'Hướng dẫn viên thuyết minh suốt tuyến', 'Vé tham quan Ngũ Hành Sơn & Vé thuyền thúng Rừng Dừa 7 Mẫu', 'Bữa tối đặc sản Hội An theo thực đơn tour', 'Nước suối & bảo hiểm du lịch'],
    excluded: ['Vé thang máy Ngũ Hành Sơn (nếu không đi bộ)', 'Vé Show Ký Ức Hội An & thuyền thả hoa đăng sông Hoài (tự chọn thêm)', 'Chi phí cá nhân & thuế VAT']
  },
  {
    slug: 'tour-da-nang-hoi-an-3n2d',
    type: 'Tour dài ngày',
    badge: '3N2Đ · Trọn gói tối ưu',
    title: 'Tour Đà Nẵng – Bà Nà Hills – Hội An 3 Ngày 2 Đêm',
    duration: '3 ngày 2 đêm',
    transport: 'Xe du lịch đưa đón sân bay & suốt tuyến',
    summary: 'Lịch trình vàng 3N2Đ dành cho gia đình, nhóm bạn hoặc đoàn công ty: đi trọn Bà Nà Hills, Núi Thần Tài / Sơn Trà, Rừng Dừa 7 Mẫu và Phố Cổ Hội An không bị ngược đường.',
    seoDesc: 'Tour Đà Nẵng – Bà Nà Hills – Hội An 3 ngày 2 đêm trọn gói (có nhận thiết kế tour riêng cho gia đình & công ty). Liên hệ Zalo 0329 327 491 nhận báo giá chi tiết.',
    photos: ['assets/photos/danang-dragon-street.jpg', 'assets/photos/bana-golden-clouds.jpg', 'assets/photos/hoian-lantern-festival.jpg', 'assets/photos/basket-hd.jpg', 'assets/photos/vietnam-hot-spring-mud.jpg'],
    timeline: [
      { time: 'Ngày 1', title: 'Đón sân bay Đà Nẵng · Sơn Trà · Ngũ Hành Sơn · Hội An', desc: 'Nhận phòng khách sạn, chiều tham quan bán đảo Sơn Trà, Ngũ Hành Sơn, chèo thuyền thúng Rừng Dừa 7 Mẫu và dạo Phố Cổ Hội An buổi tối.' },
      { time: 'Ngày 2', title: 'Trọn ngày Sun World Bà Nà Hills · Tắm biển Mỹ Khê', desc: 'Khởi hành sớm chinh phục Cầu Vàng, Làng Pháp, dùng Buffet trưa Bốn Mùa, vui chơi Fantasy Park; chiều về tắm biển Mỹ Khê & tự do thưởng thức hải sản.' },
      { time: 'Ngày 3', title: 'Núi Thần Tài hoặc Mikazuki 365 · Mua đặc sản · Tiễn sân bay', desc: 'Tự chọn thư giãn khoáng nóng Núi Thần Tài / Công viên nước trong nhà Mikazuki 365, ghé Chợ Hàn mua quà đặc sản và xe tiễn sân bay.' }
    ],
    included: ['Xe du lịch đưa đón sân bay và tham quan theo lịch trình', 'Khách sạn 3–4 sao trung tâm / gần biển Mỹ Khê (2 đêm)', 'Các bữa ăn chính theo chương trình & Buffet trưa Bà Nà', 'Vé tham quan & hướng dẫn viên địa phương', 'Nước suối & bảo hiểm du lịch'],
    excluded: ['Vé máy bay / tàu hỏa khứ hồi đến Đà Nẵng', 'Chi phí cá nhân, phụ thu phòng đơn & thuế VAT', 'Các dịch vụ ngoài chương trình (Show Ký Ức Hội An có thể ghép thêm giá đại lý)']
  }
];

const tourCardsHtml = TOURS.map(t => `
  <article class="ticket-card" data-type="${escapeHtml(t.type)}">
    <a href="${t.slug}.html" class="ticket-thumb">
      <img src="${t.photos[0]}" alt="${escapeHtml(t.title)}" loading="lazy" />
      <span class="ticket-save">${escapeHtml(t.badge)}</span>
    </a>
    <div class="ticket-body">
      <span class="lbt-tag">${escapeHtml(t.duration)}</span>
      <h3><a href="${t.slug}.html">${escapeHtml(t.title)}</a></h3>
      <p class="ticket-meta">${escapeHtml(t.transport)}</p>
      <div class="ticket-price-row">
        <div class="price-from"><small>Giá ưu đãi</small><strong>Nhắn Zalo báo giá</strong></div>
        <a href="${t.slug}.html" class="btn-card-sm">Xem lịch trình →</a>
      </div>
    </div>
  </article>`).join('');

const tourCatalogBody = `
  <section class="hero-ota" style="min-height:420px;">
    <div class="hero-slides"><div class="hero-slide active"><img src="assets/photos/danang-dragon-street.jpg" alt="Tour du lịch Đà Nẵng Hội An" /></div></div>
    <div class="hero-overlay"></div>
    <div class="container hero-inner" style="padding:40px 0;">
      <div class="hero-copy">
        <div class="breadcrumb" style="color:rgba(255,255,255,0.82);"><a href="index.html">Trang chủ</a> / <span>Tour du lịch</span></div>
        <h1 style="font-size:clamp(28px,3.6vw,44px);">Tour Du Lịch Đà Nẵng – Hội An</h1>
        <p>Tour ghép hằng ngày và tour thiết kế riêng cho gia đình, nhóm bạn, công ty. Báo giá rõ ràng theo ngày đi — nhận tư vấn ghép lịch trình miễn phí qua Zalo.</p>
      </div>
      ${renderLeadForm('Combo nhiều điểm Đà Nẵng – Hội An', 'Nhận báo giá Tour theo ngày đi')}
    </div>
  </section>

  <section class="sec">
    <div class="container">
      <div class="sec-header" style="margin-bottom:20px;">
        <div>
          <div class="sec-eyebrow">Khởi hành hằng ngày từ Đà Nẵng</div>
          <h2>Các Chương Trình Tour Phổ Biến Nhất</h2>
        </div>
        <span style="font-size:14px;color:var(--muted);font-weight:600;">${TOURS.length} chương trình tiêu biểu</span>
      </div>
      <div class="filter-pills" id="tourFilter">
        <button type="button" class="filter-pill active" data-type="ALL">Tất cả (${TOURS.length})</button>
        <button type="button" class="filter-pill" data-type="Tour 1 ngày">Tour 1 ngày (3)</button>
        <button type="button" class="filter-pill" data-type="Tour dài ngày">Tour 3N2Đ (1)</button>
      </div>
      <div class="ticket-grid" id="tourGrid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr));">${tourCardsHtml}</div>
    </div>
  </section>
  <script>
    document.querySelectorAll('#tourFilter .filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#tourFilter .filter-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tp = btn.dataset.type;
        document.querySelectorAll('#tourGrid .ticket-card').forEach(card => {
          card.style.display = (tp === 'ALL' || card.dataset.type === tp) ? '' : 'none';
        });
      });
    });
  </script>`;

fs.writeFileSync(path.join(__dirname, 'tour-du-lich.html'), wrapPage({
  title: 'Tour Du Lịch Đà Nẵng – Hội An 2027 | Tour Ghép 1 Ngày & 3N2Đ',
  description: 'Đặt Tour Bà Nà Hills 1 ngày, Tour Núi Thần Tài 1 ngày, Tour Ngũ Hành Sơn – Rừng Dừa – Hội An và Tour Đà Nẵng 3N2Đ khởi hành hằng ngày. Tư vấn miễn phí qua Zalo.',
  prefix: '', active: 'tours', bodyHtml: tourCatalogBody
}), 'utf8');

for (const t of TOURS) {
  const schema = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'TouristTrip',
    name: t.title, description: t.seoDesc,
    touristType: ['Gia đình', 'Cặp đôi', 'Nhóm bạn', 'Đoàn công ty']
  });
  const bodyHtml = `
    <div class="container">
      <div class="sp-head">
        <div class="breadcrumb"><a href="index.html">Trang chủ</a> / <a href="tour-du-lich.html">Tour du lịch</a> / <span>${escapeHtml(t.type)}</span></div>
        <h1>${escapeHtml(t.title)}</h1>
        <div class="sp-meta">
          <span class="lbt-tag" style="margin:0;">${escapeHtml(t.badge)}</span>
          <span class="rating"><span>★</span> 4,9/5</span>
          <span>Thời lượng: ${escapeHtml(t.duration)}</span>
          <span>${escapeHtml(t.transport)}</span>
        </div>
      </div>

      <div class="bento-gallery">
        <div class="bento-main"><img src="${t.photos[0]}" alt="${escapeHtml(t.title)}" /></div>
        <div class="bento-sub">
          <img src="${t.photos[1]}" alt="${escapeHtml(t.title)} 2" loading="lazy" />
          <img src="${t.photos[2]}" alt="${escapeHtml(t.title)} 3" loading="lazy" />
          <img src="${t.photos[3]}" alt="${escapeHtml(t.title)} 4" loading="lazy" />
          <img src="${t.photos[4]}" alt="${escapeHtml(t.title)} 5" loading="lazy" />
        </div>
      </div>

      <div class="sp-layout">
        <div>
          <nav class="sp-tabs" aria-label="Mục lục tour">
            <a href="#tong-quan" class="active">Tổng quan</a>
            <a href="#lich-trinh-tour">Lịch trình chi tiết</a>
            <a href="#bao-gom">Bao gồm &amp; Không bao gồm</a>
            <a href="#hoi-dap-tour">Hỏi đáp</a>
          </nav>

          <section id="tong-quan" class="sp-block">
            <h2>Điểm nổi bật của chương trình</h2>
            <p style="font-size:15px;color:var(--text);margin-bottom:16px;">${escapeHtml(t.summary)}</p>
            <div class="highlight-grid">
              <div class="highlight-item"><b>✓</b><span>Xe du lịch đời mới đón trả tận nơi tại trung tâm Đà Nẵng</span></div>
              <div class="highlight-item"><b>✓</b><span>Hướng dẫn viên địa phương nhiệt tình, am hiểu tuyến điểm</span></div>
              <div class="highlight-item"><b>✓</b><span>Báo giá minh bạch theo ngày đi — hỗ trợ ghép đoàn hoặc thiết kế tour riêng</span></div>
              <div class="highlight-item"><b>✓</b><span>Tư vấn so sánh thẳng: đi tour trọn gói hay mua vé QR tự túc lợi hơn cho đoàn bạn</span></div>
            </div>
          </section>

          <section id="lich-trinh-tour" class="sp-block">
            <h2>Lịch trình chi tiết</h2>
            <div class="timeline">
              ${t.timeline.map(step => `<div class="tl-item"><span class="tl-time">${escapeHtml(step.time)}</span><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.desc)}</p></div>`).join('')}
            </div>
          </section>

          <section id="bao-gom" class="sp-block">
            <h2>Dịch vụ bao gồm &amp; Không bao gồm</h2>
            <div class="inc-exc-grid">
              <div class="inc-box"><h3>✓ Giá tour bao gồm</h3><ul>${t.included.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul></div>
              <div class="exc-box"><h3>✕ Giá tour không bao gồm</h3><ul>${t.excluded.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul></div>
            </div>
          </section>

          <section id="hoi-dap-tour" class="sp-block">
            <h2>Hỏi đáp nhanh về đặt tour</h2>
            <div class="faq-list">
              <details open><summary>Đi nhóm gia đình nên đặt tour ghép hay tự đi mua vé QR?</summary><p>Nếu đoàn có 2–3 người không muốn tự thuê xe, đặt tour ghép rất tiện và tiết kiệm. Nếu đoàn từ 4–6 người thích chủ động thời gian, bạn có thể thuê xe riêng + đặt vé QR đại lý của chúng tôi để tiết kiệm hơn. Nhắn Zalo ${SOCIALS.phoneDisplay} để mình tính giúp cả 2 phương án!</p></details>
              <details><summary>Tour có đón tại khách sạn khu vực biển Mỹ Khê không?</summary><p>Có. Xe tour đón trả miễn phí tại hầu hết khách sạn khu vực trung tâm thành phố và dọc biển Mỹ Khê (Đà Nẵng).</p></details>
            </div>
          </section>
        </div>

        <aside class="sp-aside">
          <div class="aside-price-box">
            <small>Giá tour ghép / tour riêng</small>
            <div class="big-price" style="font-size:23px;">Báo giá ưu đãi theo ngày</div>
            <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="lead-submit" style="display:flex;align-items:center;justify-content:center;">Nhận báo giá qua Zalo</a>
            <p style="font-size:12.5px;color:var(--muted);margin-top:10px;text-align:center;">Tư vấn minh bạch · Không phát sinh phí ẩn</p>
          </div>
          <h3 style="font-size:16px;font-weight:800;color:var(--navy);margin-bottom:4px;">Gửi yêu cầu báo giá tour</h3>
          <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">Nhận báo giá chuẩn theo ngày đi &amp; số lượng khách.</p>
          <form class="js-zalo-form">
            <input type="hidden" name="dest" value="${escapeHtml(t.title)}" />
            <div class="form-field"><label>Ngày khởi hành dự kiến</label><input type="date" name="date" /></div>
            <div class="form-2col">
              <div class="form-field"><label>Người lớn</label><input type="number" name="adults" min="1" value="2" /></div>
              <div class="form-field"><label>Trẻ em</label><input type="number" name="kids" min="0" value="0" /></div>
            </div>
            <button type="submit" class="lead-submit-blue">Nhắn Zalo nhận lịch trình &amp; giá</button>
            <div class="toast-msg">Đã sao chép sẵn nội dung hỏi giá! Bạn chỉ cần bấm Dán vào khung chat Zalo đang mở nhé.</div>
            <div class="lead-foot">Hotline / Zalo: <strong>${SOCIALS.phoneDisplay}</strong></div>
          </form>
        </aside>
      </div>
    </div>`;

  fs.writeFileSync(path.join(__dirname, `${t.slug}.html`), wrapPage({
    title: `${t.title} | Vé Vui Chơi Đà Nẵng – Hội An`,
    description: t.seoDesc, prefix: '', active: 'tours', schemaJson: schema, bodyHtml
  }), 'utf8');
}

// =========================================================================
// 3D. BUILD TRUST & LEGAL PAGES (gioi-thieu, chinh-sach-bao-mat, dieu-khoan)
// =========================================================================
const aboutBody = `
  <section class="sec sec-ice" style="padding:48px 0;">
    <div class="container">
      <div class="sec-eyebrow">Về chúng tôi</div>
      <h1 style="font-size:clamp(28px,3.6vw,40px);font-weight:800;color:var(--navy);margin-bottom:10px;">Vé Vui Chơi Đà Nẵng – Hội An (${SOCIALS.handle})</h1>
      <p style="color:var(--muted);max-width:720px;font-size:15.5px;">Kênh đại lý xuất vé điện tử QR chính hãng và tư vấn lịch trình du lịch Đà Nẵng – Hội An thực tế, minh bạch giá và tối ưu chi phí cho khách tự túc, gia đình và đoàn công ty.</p>
    </div>
  </section>
  <section class="sec">
    <div class="container">
      <div class="kpi-bar">
        <div class="kpi-item"><strong>3 phút</strong><span>Xuất vé QR chính hãng trực tiếp qua Zalo</span></div>
        <div class="kpi-item"><strong>5 điểm hot</strong><span>Bà Nà, Núi Thần Tài, Ký Ức Hội An, Rừng Dừa, Mikazuki</span></div>
        <div class="kpi-item"><strong>Minh bạch</strong><span>Báo đúng giá theo ngày, chỉ rõ quy định giấy tờ &amp; hoàn hủy</span></div>
        <div class="kpi-item"><strong>24/7</strong><span>Hỗ trợ người thật trước, trong và sau chuyến đi</span></div>
      </div>
      <div class="why-grid">
        <div class="why-card"><h3>100% Vé QR chính hãng</h3><p>Mọi mã vé QR đều được xuất trực tiếp trên hệ thống đại lý B2B chính thức, quét thẳng qua cổng kiểm soát mà không cần xếp hàng đổi vé giấy.</p></div>
        <div class="why-card"><h3>Tư vấn như người đi trước</h3><p>Không bán bằng mọi giá — chúng tôi luôn tư vấn rõ khi nào nên mua Combo Buffet, khi nào nên đi Bà Nà by Night hoặc tách ngày đi Núi Thần Tài để đoàn bạn đỡ tốn nhất.</p></div>
        <div class="why-card"><h3>Hệ sinh thái đồng bộ</h3><p>Minh bạch thông tin trên Website, Facebook Fanpage, Instagram, Threads, TikTok (cùng username <strong>${SOCIALS.handle}</strong>) và Zalo <strong>${SOCIALS.phoneDisplay}</strong>.</p></div>
      </div>
    </div>
  </section>`;

fs.writeFileSync(path.join(__dirname, 'gioi-thieu.html'), wrapPage({
  title: 'Giới Thiệu Vé Vui Chơi Đà Nẵng – Hội An (@vevuichoidananghoian)',
  description: 'Tìm hiểu về hệ thống đặt vé QR chính hãng và tư vấn lịch trình Đà Nẵng – Hội An giá đại lý ưu đãi @vevuichoidananghoian.',
  prefix: '', active: 'about', bodyHtml: aboutBody
}), 'utf8');

const privacyBody = `
  <section class="sec sec-ice" style="padding:44px 0;">
    <div class="container">
      <div class="sec-eyebrow">Chính sách minh bạch</div>
      <h1 style="font-size:clamp(26px,3.2vw,36px);font-weight:800;color:var(--navy);">Chính Sách Bảo Mật Thông Tin Khách Hàng</h1>
    </div>
  </section>
  <section class="sec">
    <div class="container" style="max-width:860px;">
      <div class="info-box"><h3>1. Mục đích thu thập thông tin</h3><p style="font-size:14.5px;color:var(--text);">Chúng tôi chỉ tiếp nhận các thông tin cần thiết (tên liên hệ, số Zalo/điện thoại, ngày tham quan, số lượng khách) khi bạn chủ động nhắn tin đặt vé hoặc yêu cầu tư vấn nhằm mục đích báo giá chính xác, xuất mã vé điện tử QR và hỗ trợ trong suốt chuyến đi.</p></div>
      <div class="info-box"><h3>2. Cam kết bảo mật &amp; Không chia sẻ dữ liệu</h3><p style="font-size:14.5px;color:var(--text);">Thông tin của quý khách được bảo mật tuyệt đối, chỉ sử dụng cho giao dịch đặt vé/tour theo yêu cầu và không bán, trao đổi hay chia sẻ cho bên thứ ba ngoài đơn vị cung cấp dịch vụ du lịch liên quan.</p></div>
      <div class="info-box"><h3>3. Liên hệ hỗ trợ về dữ liệu</h3><p style="font-size:14.5px;color:var(--text);">Mọi yêu cầu chỉnh sửa hoặc xóa thông tin liên hệ, quý khách vui lòng nhắn trực tiếp qua Zalo chính thức: <strong>${SOCIALS.phoneDisplay}</strong>.</p></div>
    </div>
  </section>`;

fs.writeFileSync(path.join(__dirname, 'chinh-sach-bao-mat.html'), wrapPage({
  title: 'Chính Sách Bảo Mật | Vé Vui Chơi Đà Nẵng – Hội An',
  description: 'Chính sách bảo mật thông tin khách hàng khi đặt vé vui chơi QR và tour du lịch tại Vé Vui Chơi Đà Nẵng – Hội An.',
  prefix: '', active: 'about', bodyHtml: privacyBody
}), 'utf8');

const termsBody = `
  <section class="sec sec-ice" style="padding:44px 0;">
    <div class="container">
      <div class="sec-eyebrow">Quy định minh bạch</div>
      <h1 style="font-size:clamp(26px,3.2vw,36px);font-weight:800;color:var(--navy);">Điều Khoản Đặt Vé &amp; Chính Sách Hoàn Hủy</h1>
    </div>
  </section>
  <section class="sec">
    <div class="container" style="max-width:860px;">
      <div class="info-box"><h3>1. Quy trình xác nhận &amp; Xuất vé QR</h3><ul><li>Giá vé áp dụng theo đúng ngày tham quan (ngày thường, cuối tuần hoặc Lễ Tết có thể khác nhau).</li><li>Vé điện tử QR được xuất và gửi qua Zalo trong vòng 3–5 phút ngay sau khi xác nhận thanh toán.</li><li>Quý khách vui lòng kiểm tra kỹ ngày sử dụng, hạng vé và số lượng ngay khi nhận mã QR.</li></ul></div>
      <div class="info-box"><h3>2. Quy định giấy tờ &amp; Chiều cao tại cổng</h3><ul><li>Khách mua vé ưu đãi địa phương (Đà Nẵng / Huế / Quảng Ngãi) hoặc gói FIRST 18–25 bắt buộc mang theo <strong>CCCD gốc có ảnh</strong> (trẻ em mang giấy khai sinh gốc).</li><li>Giá vé trẻ em tại các khu vui chơi được tính theo <strong>chiều cao thực tế đo tại cổng</strong>.</li></ul></div>
      <div class="info-box"><h3>3. Chính sách hoàn, hủy và điều kiện thời tiết</h3><ul><li>Chính sách hoàn/đổi vé tuân theo quy định chính thức của từng khu du lịch (ví dụ: Voucher ẩm thực Bà Nà Hills không hỗ trợ hoàn hủy).</li><li>Trường hợp khu du lịch thông báo tạm dừng đón khách do thiên tai/bão lớn, chúng tôi hỗ trợ liên hệ đối tác xử lý đổi ngày hoặc hoàn tiền theo đúng chính sách khu du lịch ban hành.</li></ul></div>
    </div>
  </section>`;

fs.writeFileSync(path.join(__dirname, 'dieu-khoan-dat-ve.html'), wrapPage({
  title: 'Điều Khoản Đặt Vé & Hoàn Hủy | Vé Vui Chơi Đà Nẵng – Hội An',
  description: 'Quy định đặt vé QR, giấy tờ địa phương, chiều cao trẻ em và chính sách hoàn hủy minh bạch tại Vé Vui Chơi Đà Nẵng – Hội An.',
  prefix: '', active: 'about', bodyHtml: termsBody
}), 'utf8');

// =========================================================================
// 4. BUILD RICH FULL-SCALE OTA HOMEPAGE (index.html)
// =========================================================================
const homeSchema = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'TravelAgency',
  name: 'Vé Vui Chơi Đà Nẵng - Hội An',
  telephone: '+84329327491', areaServed: ['Đà Nẵng', 'Hội An'],
  sameAs: [SOCIALS.facebook, SOCIALS.instagram, SOCIALS.threads, SOCIALS.tiktok]
});

const bestSellerCards = ATTRACTIONS.map(a => `
  <article class="ticket-card">
    <a href="${a.slug}.html" class="ticket-thumb">
      <img src="${a.heroImg}" alt="${escapeHtml(a.title)}" loading="lazy" />
      <span class="ticket-save">${escapeHtml(a.saveBadge)}</span>
    </a>
    <div class="ticket-body">
      <span class="lbt-tag">Vé QR · ${escapeHtml(a.city)}</span>
      <h3><a href="${a.slug}.html">${escapeHtml(a.title)}</a></h3>
      <p class="ticket-meta">Nhận mã QR qua Zalo trong 3 phút · Quét vào cổng nhanh</p>
      <div class="ticket-price-row">
        <div class="price-from">
          <small>Giá từ</small><span class="old">${a.priceOld}</span><strong>${a.priceFrom}</strong>
        </div>
        <a href="${a.slug}.html" class="btn-card-sm">Xem chi tiết →</a>
      </div>
    </div>
  </article>`).join('') + `
  <article class="ticket-card">
    <a href="cam-nang-an-sap-da-nang-hoi-an.html" class="ticket-thumb">
      <img src="assets/photos/hoian-street-color.jpg" alt="Combo nhiều điểm Đà Nẵng Hội An" loading="lazy" />
      <span class="ticket-save">Quà tặng miễn phí</span>
    </a>
    <div class="ticket-body">
      <span class="lbt-tag">Lịch trình · Đà Nẵng – Hội An</span>
      <h3><a href="cam-nang-an-sap-da-nang-hoi-an.html">Bản Đồ Ăn Sập &amp; Combo 3N2Đ</a></h3>
      <p class="ticket-meta">12 món ngon phải thử + lịch trình tối ưu + ưu đãi gộp nhiều điểm</p>
      <div class="ticket-price-row">
        <div class="price-from"><small>Tải miễn phí</small><strong>0đ</strong></div>
        <a href="cam-nang-an-sap-da-nang-hoi-an.html" class="btn-card-sm">Xem ngay →</a>
      </div>
    </div>
  </article>`;

const pricingTabBtns = ATTRACTIONS.map((a, i) => `<button type="button" class="filter-pill${i === 0 ? ' active' : ''}" data-target="pane-${a.slug}">${escapeHtml(a.shortName)}</button>`).join('');
const pricingTabPanes = ATTRACTIONS.map((a, i) => `
  <div id="pane-${a.slug}" class="tab-pane${i === 0 ? ' active' : ''}">
    <div class="table-card">
      <table>
        <thead><tr><th>Gói dịch vụ — ${escapeHtml(a.shortName)}</th><th>Đối tượng</th><th>Giá niêm yết</th><th>Giá ưu đãi tham khảo</th><th></th></tr></thead>
        <tbody>
          ${a.packages.slice(0, 6).map(pkg => `
          <tr>
            <td><span class="pkg-t">${escapeHtml(pkg.name)}</span><span class="pkg-d">${escapeHtml(pkg.sub)}</span></td>
            <td>${escapeHtml(pkg.target)}</td>
            <td class="p-old">${escapeHtml(pkg.old)}</td>
            <td class="p-new">${escapeHtml(pkg.deal)}</td>
            <td><a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="btn-table">Đặt Zalo</a></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <span style="font-size:13px;color:var(--muted);">Giá thay đổi theo ngày cuối tuần / Lễ Tết — nhắn Zalo để nhận giá chính xác nhất.</span>
      <a href="${a.slug}.html" style="font-size:13.5px;font-weight:800;color:var(--blue);">Xem trang chi tiết &amp; lưu ý ${escapeHtml(a.shortName)} →</a>
    </div>
  </div>`).join('');

const homeBlogCards = posts.slice(0, 3).map(p => `
  <article class="blog-card">
    <a href="blog/${p.slug}.html" class="blog-thumb"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy" /></a>
    <div class="blog-body">
      <div class="blog-meta">${escapeHtml(p.category)} · ${p.dateVi}</div>
      <h3><a href="blog/${p.slug}.html">${escapeHtml(p.title)}</a></h3>
      <p>${escapeHtml(p.description)}</p>
      <div class="blog-foot"><span>${SOCIALS.handle}</span><a href="blog/${p.slug}.html">Đọc chi tiết →</a></div>
    </div>
  </article>`).join('');

const homeBody = `
  <!-- 1. HERO CAROUSEL + FLOATING CONSULTATION CARD -->
  <section class="hero-ota">
    <div class="hero-slides">
      <div class="hero-slide active"><img src="assets/photos/bana-aerial.jpg" alt="Toàn cảnh Bà Nà Hills trên mây Đà Nẵng" /></div>
      <div class="hero-slide"><img src="assets/photos/hoian-lantern-festival.jpg" alt="Phố cổ Hội An rực rỡ đèn lồng ban đêm" /></div>
      <div class="hero-slide"><img src="assets/photos/danang-dragon-street.jpg" alt="Cầu Rồng thành phố Đà Nẵng" /></div>
    </div>
    <div class="hero-overlay"></div>
    <div class="container hero-inner">
      <div class="hero-copy">
        <div class="hero-pill"><span class="dot"></span>Hệ thống vé QR chính hãng · Đà Nẵng – Hội An</div>
        <h1>Đặt Vé Vui Chơi <span>Đà Nẵng – Hội An</span> Giá Đại Lý Ưu Đãi</h1>
        <p>Tiết kiệm ngay 30k–80k/vé so với mua tại cổng cho Sun World Bà Nà Hills, Núi Thần Tài, Show Ký Ức Hội An, Rừng Dừa 7 Mẫu và Mikazuki 365. Nhận mã QR qua Zalo trong 3 phút.</p>
        <div class="hero-btns">
          <a href="#ve-ban-chay" class="btn-amber">Xem 5 điểm bán chạy</a>
          <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="btn-glass">Tư vấn Zalo miễn phí</a>
        </div>
        <div class="hero-dots" aria-label="Chuyển ảnh nền">
          <button class="hero-dot active" aria-label="Slide 1"></button>
          <button class="hero-dot" aria-label="Slide 2"></button>
          <button class="hero-dot" aria-label="Slide 3"></button>
        </div>
      </div>
      ${renderLeadForm('Sun World Bà Nà Hills', 'Lên lịch trình & Check giá miễn phí')}
    </div>
  </section>

  <!-- 2. TRUST RATING & PARTNER STRIP -->
  <div class="trust-bar">
    <div class="container trust-inner">
      <div class="trust-badges">
        <div class="t-badge"><span class="star">★★★★★</span> Vé QR chính hãng <small>· Quét thẳng qua cổng</small></div>
        <div class="t-badge"><span class="star">⚡</span> Xuất vé 3 phút <small>· Nhận ngay qua Zalo</small></div>
        <div class="t-badge"><span class="star">✓</span> Giá đại lý ưu đãi <small>· Rẻ hơn tại cổng</small></div>
      </div>
      <div class="partner-strip">
        <span>Khu vui chơi hỗ trợ:</span>
        <span class="partner-chip">Sun World</span>
        <span class="partner-chip">Núi Thần Tài</span>
        <span class="partner-chip">Ký Ức Hội An</span>
        <span class="partner-chip">Mikazuki 365</span>
      </div>
    </div>
  </div>

  <!-- 3. BEST-SELLING QR TICKETS (6 CARDS) -->
  <section id="ve-ban-chay" class="sec sec-ice">
    <div class="container">
      <div class="sec-header">
        <div>
          <div class="sec-eyebrow">Vé vui chơi QR bán chạy</div>
          <h2>5 Điểm Vui Chơi Hot Nhất Đà Nẵng – Hội An</h2>
          <p>Bấm vào từng điểm để xem đầy đủ bảng giá, dịch vụ bao gồm và lưu ý thực tế trước khi đi.</p>
        </div>
        <a href="ve-vui-choi.html" class="btn-pill-outline">Xem tất cả vé →</a>
      </div>
      <div class="ticket-grid">${bestSellerCards}</div>
    </div>
  </section>

  <!-- 3B. BEST-SELLING TOURS (LIKE LABANTOUR) -->
  <section class="sec">
    <div class="container">
      <div class="sec-header">
        <div>
          <div class="sec-eyebrow">Tour du lịch Đà Nẵng – Hội An</div>
          <h2>Tour Ghép Hằng Ngày &amp; Lịch Trình 3N2Đ</h2>
          <p>Xe đưa đón tận khách sạn Đà Nẵng, hướng dẫn viên địa phương, báo giá minh bạch theo ngày đi.</p>
        </div>
        <a href="tour-du-lich.html" class="btn-pill-outline">Xem tất cả tour →</a>
      </div>
      <div class="ticket-grid" style="grid-template-columns:repeat(auto-fill,minmax(265px,1fr));">${tourCardsHtml}</div>
    </div>
  </section>

  <!-- 4. TRAVELER SEGMENTS (BẠN ĐI CÙNG AI?) -->
  <section class="sec sec-ice">
    <div class="container">
      <div class="sec-header">
        <div>
          <div class="sec-eyebrow">Gợi ý chọn gói thông minh</div>
          <h2>Bạn Đi Đà Nẵng – Hội An Cùng Ai?</h2>
          <p>Chọn đúng combo phù hợp với nhóm khách giúp tiết kiệm thời gian di chuyển và tối ưu chi phí nhất.</p>
        </div>
      </div>
      <div class="segment-grid">
        <a href="ve-nui-than-tai.html" class="segment-card">
          <img src="assets/photos/danang-aerial-coast.jpg" alt="Du lịch gia đình Đà Nẵng" loading="lazy" />
          <div class="segment-info"><h3>Gia đình có trẻ nhỏ</h3><p>Gợi ý: Núi Thần Tài Tích Lộc + Mikazuki 365 + Bà Nà Combo Buffet</p></div>
        </a>
        <a href="ve-ky-uc-hoi-an.html" class="segment-card">
          <img src="assets/photos/hoian-boat-night.jpg" alt="Du lịch cặp đôi Hội An" loading="lazy" />
          <div class="segment-info"><h3>Cặp đôi, nghỉ dưỡng</h3><p>Gợi ý: Bà Nà by Night + Tắm bùn Núi Thần Tài + Show Ký Ức Hội An</p></div>
        </a>
        <a href="ve-rung-dua-7-mau.html" class="segment-card">
          <img src="assets/photos/bana-french-village.jpg" alt="Nhóm bạn trẻ đi Đà Nẵng Hội An" loading="lazy" />
          <div class="segment-info"><h3>Nhóm bạn trẻ</h3><p>Gợi ý: Bà Nà FIRST 18–25 + Rừng Dừa 7 Mẫu + Show Ký Ức Hội An</p></div>
        </a>
        <a href="lien-he.html" class="segment-card">
          <img src="assets/photos/danang-dragon-blue.jpg" alt="Khách đoàn công ty Đà Nẵng" loading="lazy" />
          <div class="segment-info"><h3>Nhóm đông, Công ty</h3><p>Đặt gộp từ 5+ khách nhận chiết khấu đoàn &amp; hỗ trợ xuất vé nhanh</p></div>
        </a>
      </div>
    </div>
  </section>

  <!-- 5. INTERACTIVE FULL PRICING TABLE -->
  <section id="bang-gia-tong" class="sec sec-ice">
    <div class="container">
      <div class="sec-header">
        <div>
          <div class="sec-eyebrow">Bảng giá minh bạch</div>
          <h2>Tra Cứu Nhanh Bảng Giá 5 Khu Vui Chơi</h2>
          <p>Chọn khu vui chơi bên dưới để so sánh giá niêm yết tại cổng và giá đại lý ưu đãi.</p>
        </div>
      </div>
      <div class="filter-pills" data-tab-group="homePriceTabs">${pricingTabBtns}</div>
      <div id="homePriceTabs">${pricingTabPanes}</div>
    </div>
  </section>

  <!-- 6. WHY CHOOSE US (KPI BAR + 6 FEATURE CARDS) -->
  <section class="sec">
    <div class="container">
      <div class="sec-header">
        <div>
          <div class="sec-eyebrow">Vì sao chọn @vevuichoidananghoian</div>
          <h2>Đặt Vé QR Chính Hãng — Tiết Kiệm &amp; An Tâm Tuyệt Đối</h2>
        </div>
      </div>
      <div class="kpi-bar">
        <div class="kpi-item"><strong>3 phút</strong><span>Xuất mã QR qua Zalo</span></div>
        <div class="kpi-item"><strong>5 điểm hot</strong><span>Đà Nẵng &amp; Hội An</span></div>
        <div class="kpi-item"><strong>30k–80k</strong><span>Tiết kiệm mỗi vé</span></div>
        <div class="kpi-item"><strong>24/7</strong><span>Hỗ trợ trước &amp; trong chuyến đi</span></div>
      </div>
      <div class="why-grid">
        <div class="why-card"><h3>Vé QR vào cổng nhanh</h3><p>Xuất trực tiếp từ hệ thống đại lý chính hãng, quét thẳng mã QR trên điện thoại không xếp hàng mua vé giấy.</p></div>
        <div class="why-card"><h3>Giá đại lý rõ ràng</h3><p>Báo giá trọn gói chính xác theo ngày đi trước khi thanh toán, tiết kiệm ngay 30k–80k/vé so với mua tại cổng.</p></div>
        <div class="why-card"><h3>Tư vấn chọn gói thật tâm</h3><p>Chỉ rõ gói nào đáng tiền, lưu ý điều kiện CCCD địa phương, chiều cao trẻ em, giờ mở cửa để bạn không mất tiền oan.</p></div>
        <div class="why-card"><h3>Lên lịch trình 3N2Đ miễn phí</h3><p>Hỗ trợ sắp xếp tuyến đường Đà Nẵng – Hội An hợp lý để đi trọn điểm hot mà không bị ngược đường.</p></div>
        <div class="why-card"><h3>Xác nhận nhanh trong 3 phút</h3><p>Cần đi gấp vẫn hỗ trợ kiểm tra vé và xuất mã QR ngay trong 3 phút sau khi xác nhận.</p></div>
        <div class="why-card"><h3>Hỗ trợ 24/7 qua Zalo</h3><p>Người thật trả lời trực tiếp qua Zalo ${SOCIALS.phoneDisplay} trước, trong và sau chuyến đi của bạn.</p></div>
      </div>
    </div>
  </section>

  <!-- 6B. CUSTOMER REVIEWS -->
  <section class="sec sec-ice">
    <div class="container">
      <div class="sec-header">
        <div>
          <div class="sec-eyebrow">Đánh giá thực tế</div>
          <h2>Khách Hàng Nói Gì Khi Đặt Vé Qua ${SOCIALS.handle}</h2>
        </div>
        <span class="lbt-tag" style="margin:0;padding:8px 16px;font-size:13.5px;">★ 4,9/5 · Hài lòng về tốc độ xuất vé QR</span>
      </div>
      <div class="review-grid">
        <div class="review-card">
          <div>
            <div class="review-stars">★★★★★</div>
            <p>"Nhóm mình 6 người đi Bà Nà Hills, đặt Combo Cáp + Buffet qua Zalo đỡ được hơn 350k so với mua tại cổng. Nhận mã QR trong 3 phút, tới ga quét thẳng không phải xếp hàng nắng nôi."</p>
          </div>
          <div class="review-author"><strong>Anh Minh Hoàng</strong><span>Khách gia đình từ Hà Nội · Đặt Combo Bà Nà</span></div>
        </div>
        <div class="review-card">
          <div>
            <div class="review-stars">★★★★★</div>
            <p>"Bạn tư vấn cực có tâm, nhắc kỹ vụ mang CCCD gốc cho ba mẹ mình ở Đà Nẵng và gợi ý đi Rừng Dừa 7 Mẫu lúc 15h30 rồi sang Show Ký Ức Hội An cực hợp lý, không bị mệt."</p>
          </div>
          <div class="review-author"><strong>Chị Thảo Nhi</strong><span>Nhóm bạn từ TP.HCM · Đặt Hội An &amp; Núi Thần Tài</span></div>
        </div>
        <div class="review-card">
          <div>
            <div class="review-stars">★★★★★</div>
            <p>"Đặt Gói Tích Lộc Núi Thần Tài và vé Mikazuki cho cả nhà có 2 bé nhỏ. Giá rõ ràng trước khi chuyển khoản, gửi luôn file bản đồ quán ăn ngon ở Đà Nẵng rất hữu ích."</p>
          </div>
          <div class="review-author"><strong>Gia đình chị Lan Anh</strong><span>Khách từ Hải Phòng · Lịch trình 3N2Đ</span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. TRAVEL GUIDE / BLOG SECTION (AUTO-UPDATED BY DECAP CMS) -->
  <section class="sec">
    <div class="container">
      <div class="sec-header">
        <div>
          <div class="sec-eyebrow">Cẩm nang du lịch</div>
          <h2>Chuẩn Bị Cho Chuyến Đi Đà Nẵng – Hội An</h2>
          <p>Kinh nghiệm chọn gói vé tiết kiệm và lịch trình thực tế mới cập nhật.</p>
        </div>
        <a href="blog/index.html" class="btn-pill-outline">Đọc thêm cẩm nang →</a>
      </div>
      <div class="blog-grid">${homeBlogCards}</div>
    </div>
  </section>

  <!-- 8. AMBER CTA BANNER -->
  <section class="sec">
    <div class="container">
      <div class="amber-cta">
        <div>
          <h2>Đi nhóm từ 5 người hoặc cần lên lịch trình riêng?</h2>
          <p>Nhắn ngay Zalo <strong>${SOCIALS.phoneDisplay}</strong> để nhận báo giá gộp nhiều điểm ưu đãi sâu hơn và được tư vấn khung giờ đi đẹp nhất.</p>
        </div>
        <div class="amber-btns">
          <a href="${SOCIALS.zalo}" target="_blank" rel="noopener" class="btn-navy">Nhắn Zalo ngay</a>
          <a href="lien-he.html" class="btn-navy-outline">Xem tất cả kênh Social</a>
        </div>
      </div>
    </div>
  </section>`;

fs.writeFileSync(path.join(__dirname, 'index.html'), wrapPage({
  title: 'Vé Vui Chơi Đà Nẵng – Hội An | Vé QR Chính Hãng Giá Đại Lý',
  description: 'Đặt vé vui chơi QR chính hãng Đà Nẵng – Hội An giá đại lý: Sun World Bà Nà Hills, Núi Thần Tài, Show Ký Ức Hội An, Rừng Dừa 7 Mẫu, Mikazuki 365. Xuất nhanh 3 phút qua Zalo 0329 327 491.',
  prefix: '', active: 'home', schemaJson: homeSchema, bodyHtml: homeBody
}), 'utf8');

// =========================================================================
// 5. AUTO-UPDATE SITEMAP.XML (ALL PAGES + BLOG POSTS)
// =========================================================================
const sitemapEntries = [
  { loc: `${SITE_URL}/`, prio: '1.0', freq: 'weekly' },
  { loc: `${SITE_URL}/tour-du-lich.html`, prio: '0.95', freq: 'weekly' },
  ...TOURS.map(t => ({ loc: `${SITE_URL}/${t.slug}.html`, prio: '0.9', freq: 'weekly' })),
  { loc: `${SITE_URL}/ve-vui-choi.html`, prio: '0.95', freq: 'weekly' },
  ...ATTRACTIONS.map(a => ({ loc: `${SITE_URL}/${a.slug}.html`, prio: '0.9', freq: 'weekly' })),
  { loc: `${SITE_URL}/cam-nang-an-sap-da-nang-hoi-an.html`, prio: '0.9', freq: 'weekly' },
  { loc: `${SITE_URL}/gioi-thieu.html`, prio: '0.7', freq: 'monthly' },
  { loc: `${SITE_URL}/dieu-khoan-dat-ve.html`, prio: '0.6', freq: 'monthly' },
  { loc: `${SITE_URL}/chinh-sach-bao-mat.html`, prio: '0.6', freq: 'monthly' },
  { loc: `${SITE_URL}/lien-he.html`, prio: '0.8', freq: 'monthly' },
  { loc: `${SITE_URL}/blog/`, prio: '0.9', freq: 'weekly' },
  ...posts.map(p => ({ loc: `${SITE_URL}/blog/${p.slug}.html`, prio: '0.8', freq: 'monthly', lastmod: p.date }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<changefreq>${u.freq}</changefreq><priority>${u.prio}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Built full OTA site: index.html + ${ATTRACTIONS.length} detail pages + lien-he.html + ${posts.length} blog posts + sitemap.xml`);
