const { chromium } = require('playwright');
const fs = require('fs');
const B = '/tmp/claude-0/-home-user/df0b834d-5ef0-52cb-85b6-57a2955a03aa/scratchpad/';
const FONT = B + 'fonts/node_modules/@fontsource/dela-gothic-one/files/dela-gothic-one-japanese-400-normal.woff2';
const S = '/home/user/games/santa-secret-society/line-stamps/';
const O = '/home/user/games/santa-secret-society/promo/';
const DAYS = [['12/13',12,'02'],['12/14',11,'23'],['12/15',10,'15'],['12/16',9,'11'],['12/17',8,'19'],['12/18',7,'03'],['12/19',6,'17'],['12/20',5,'22'],['12/21',4,'24'],['12/22',3,'21'],['12/23',2,'06'],['12/24',1,'18'],['12/25',0,'20']];
const MODE = process.argv[2] || 'cards';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route('http://c.test/**', r => { const u = new URL(r.request().url()).pathname; if (u === '/font.woff2') return r.fulfill({ path: FONT, contentType: 'font/woff2' }); if (u.startsWith('/s/')) return r.fulfill({ path: S + u.slice(3), contentType: 'image/png' }); r.fulfill({ body: '<html></html>', contentType: 'text/html' }); });
  await p.goto('http://c.test/');
  const QR = fs.readFileSync(B + 'qr.txt', 'utf8');
  await p.evaluate(async (QR) => {
    const f = new FontFace('Dela', 'url(/font.woff2)'); await f.load(); document.fonts.add(f);
    const L = async n => { const im = new Image(); im.src = '/s/' + n; await im.decode(); return im; };
    window.IM = {}; for (let i = 1; i <= 24; i++) { const n = String(i).padStart(2, '0'); IM[n] = await L(n + '.png'); }
    IM.qr = new Image(); IM.qr.src = QR; await IM.qr.decode();
    window.mk = (W, H) => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
    window.bgDraw = (g, W, H, t = 0) => {
      const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#0b1a12'); bg.addColorStop(.5, '#120b1c'); bg.addColorStop(1, '#2a0812'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.save(); g.translate(W / 2, H * .5); g.rotate(t * .15); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, 'rgba(255,214,120,.13)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, -W * .07); g.lineTo(W, W * .07); g.fill(); } g.restore();
      let sd = 7; const R = () => (sd = (sd * 9301 + 49297) % 233280) / 233280; g.fillStyle = 'rgba(255,255,255,.6)';
      for (let i = 0; i < 180; i++) { const x = R() * W, y0 = R() * H, r = 1.5 + R() * 4, sp = 40 + R() * 80; const y = (y0 + t * sp) % H; g.beginPath(); g.arc(x + Math.sin(t + i) * 8, y, r, 0, 7); g.fill(); }
    };
    window.out = (g, t, x, y, sz, fill, o1, o2, al = 'center') => { g.font = `${sz}px Dela`; g.textAlign = al; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; g.lineWidth = sz * .36; g.strokeStyle = o2; g.strokeText(t, x, y); g.lineWidth = sz * .2; g.strokeStyle = o1; g.strokeText(t, x, y); g.fillStyle = fill; g.fillText(t, x, y); };
    window.gold = (g, y0, y1) => { const gd = g.createLinearGradient(0, y0, 0, y1); gd.addColorStop(0, '#fff2b0'); gd.addColorStop(.5, '#f0c040'); gd.addColorStop(1, '#b8860b'); return gd; };
    window.footer = (g, W, y) => {
      g.fillStyle = '#06c755'; g.beginPath(); g.roundRect(60, y, 330, 70, 35); g.fill(); g.fillStyle = '#fff'; g.font = '40px Dela'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LINEスタンプ', 225, y + 37);
      out(g, '全24種 発売中！', 60, y + 140, 50, '#fff', '#02401c', '#000', 'left');
      g.fillStyle = 'rgba(255,255,255,.8)'; g.font = '26px sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('LINE STORE「秘密結社S.A.N.T.A.」で検索', 62, y + 190);
      g.fillStyle = '#fff'; g.beginPath(); g.roundRect(W - 230, y - 6, 176, 176, 14); g.fill(); g.imageSmoothingEnabled = false; g.drawImage(IM.qr, W - 222, y + 2, 160, 160); g.imageSmoothingEnabled = true;
      g.fillStyle = 'rgba(255,255,255,.55)'; g.font = '18px sans-serif'; g.textAlign = 'center'; g.fillText('© AirIo Creative', W - 142, y + 196);
    };
    window.card = (left, n, date) => {
      const W = 1080, H = 1080; const [c, g] = mk(W, H); bgDraw(g, W, H, 0);
      out(g, '秘密結社 S.A.N.T.A.', W / 2, 92, 44, gold(g, 50, 100), '#3a0a14', '#000');
      if (left > 0) { const parts = [['クリスマスまで あと', 54, '#fff', '#3a0a14', '#000'], [String(left), 140, '#ff4a5e', '#fff', '#3a0010'], ['日', 54, '#fff', '#3a0a14', '#000']];
        let tw = 0; for (const q of parts) { g.font = `${q[1]}px Dela`; q.w = g.measureText(q[0]).width + q[1] * .3; tw += q.w; }
        let x = (W - tw) / 2; for (const q of parts) { out(g, q[0], x + q[1] * .15, 232, q[1], q[2], q[3], q[4], 'left'); x += q.w; }
        if (left === 1) out(g, 'いよいよイブ！', W / 2, 284, 40, gold(g, 230, 262), '#3a0a14', '#000'); }
      else { out(g, 'メリークリスマス！', W / 2, 210, 92, gold(g, 130, 210), '#3a0a14', '#000'); }
      g.fillStyle = 'rgba(255,255,255,.7)'; g.font = '28px Dela'; g.textAlign = 'right'; g.textBaseline = 'alphabetic'; g.fillText(date, W - 40, 50);
      const im = IM[n]; const sc = 1.75; const w = im.width * sc, h = im.height * sc;
      g.save(); g.shadowColor = 'rgba(255,220,140,.5)'; g.shadowBlur = 50; g.drawImage(im, (W - w) / 2, 268 + (left === 1 ? 30 : 0), w, h); g.restore();
      footer(g, W, 800);
      return c.toDataURL('image/png');
    };
  }, QR);
  if (MODE === 'cards') {
    for (const [d, l, n] of DAYS) {
      const u = await p.evaluate(([l, n, d]) => card(l, n, d), [l, n, d]);
      fs.writeFileSync(O + `countdown_${d.replace('/', '')}.png`, Buffer.from(u.split(',')[1], 'base64'));
    }
  } else {
    // 縦動画 1080x1920, 30fps, 15秒
    const F = B + 'vf/'; fs.rmSync(F, { recursive: true, force: true }); fs.mkdirSync(F);
    const seq = ['20', '06', '17', '18', '11', '24', '05', '22', '21', '01', '02', '08'];
    const N = 450;
    for (let fi = 0; fi < N; fi++) {
      const u = await p.evaluate(([fi, seq]) => {
        const W = 1080, H = 1920, t = fi / 30; const [c, g] = mk(W, H); bgDraw(g, W, H, t);
        const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
        // 0-2s タイトル
        const a = ease(t / .6);
        out(g, '秘密結社', W / 2, 250 - (1 - a) * 80, 80, '#fff', '#3a0a14', '#000');
        out(g, 'S.A.N.T.A.', W / 2, 400 - (1 - a) * 80, 150, gold(g, 270, 400), '#3a0a14', '#000');
        out(g, 'サンタ vs ブラックルフ', W / 2, 500, 64, '#ff4a5e', '#fff', '#3a0010');
        // 1.5-12s スタンプ切替（0.875秒ずつ）
        if (t > 1.2 && t < 12) {
          const k = Math.floor((t - 1.2) / .9) % seq.length, lt = ((t - 1.2) % .9) / .9;
          const s = (lt < .2 ? .6 + 2.4 * lt * ease(lt / .2) : 1 + .04 * Math.sin(lt * 6)) * 2.3;
          const im = IM[seq[k]]; const w = im.width * s, h = im.height * s;
          g.save(); g.translate(W / 2, 960); g.rotate((k % 2 ? 1 : -1) * .05); g.shadowColor = 'rgba(255,220,140,.6)'; g.shadowBlur = 60; g.drawImage(im, -w / 2, -h / 2, w, h); g.restore();
                  }
        if (t >= 12) { // 一覧
          const b2 = ease((t - 12) / .5); g.globalAlpha = b2;
          for (let i = 0; i < 24; i++) { const im = IM[String(i + 1).padStart(2, '0')]; const cx = 70 + (i % 4) * 240, cy = 545 + Math.floor(i / 4) * 140; g.drawImage(im, cx, cy, 222, 192); }
          g.globalAlpha = 1;
        }
        // 下部
        const fy = 1460;
        g.fillStyle = '#06c755'; g.beginPath(); g.roundRect(W / 2 - 250, fy, 500, 100, 50); g.fill(); g.fillStyle = '#fff'; g.font = '60px Dela'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LINEスタンプ', W / 2, fy + 53); g.textBaseline = 'alphabetic';
        const pulse = 1 + .05 * Math.sin(t * 6);
        g.save(); g.translate(W / 2, fy + 220); g.scale(pulse, pulse); out(g, '全24種 発売中！', 0, 0, 96, '#fff', '#02401c', '#000'); g.restore();
        g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '40px sans-serif'; g.textAlign = 'center'; g.fillText('LINE STORE「秘密結社S.A.N.T.A.」で検索', W / 2, fy + 320);
        g.fillStyle = 'rgba(255,255,255,.5)'; g.font = '28px sans-serif'; g.fillText('© AirIo Creative', W / 2, fy + 400);
        return c.toDataURL('image/jpeg', .9);
      }, [fi, seq]);
      fs.writeFileSync(F + String(fi).padStart(4, '0') + '.jpg', Buffer.from(u.split(',')[1], 'base64'));
    }
  }
  await b.close();
})();
