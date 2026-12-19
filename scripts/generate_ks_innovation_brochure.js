const fs = require('fs');
const path = require('path');
const PDFDocument = require(path.join(__dirname, '..', 'whatsapp-crm-backend', 'node_modules', 'pdfkit', 'js', 'pdfkit.js'));
const QRCode = require(path.join(__dirname, '..', 'server', 'node_modules', 'qrcode-terminal', 'vendor', 'QRCode'));
const ErrorCorrectLevel = require(path.join(__dirname, '..', 'server', 'node_modules', 'qrcode-terminal', 'vendor', 'QRCode', 'QRErrorCorrectLevel'));

const IMG_DIR = 'C:\\Users\\saini\\.gemini\\antigravity\\brain\\6bb68c10-9437-4bd0-82e2-709e7d169944\\scratch\\padmanabh_imgs';
const OUT_DIR = path.join(__dirname, '..', 'client', 'public', 'brochures');
fs.mkdirSync(OUT_DIR, { recursive: true });
const OUT_PDF = path.join(OUT_DIR, 'ks-innovation-lab-brochure.pdf');

const img = (name) => path.join(IMG_DIR, name);

const W = 595.28;
const H = 841.89;

const C = {
  bg: '#F1F3F5',
  white: '#FFFFFF',
  ink: '#1E293B',
  muted: '#475569',
  greyRow: '#E5E7EB',
  greyHeader: '#CBD5E1',
  gold: '#F5B700',
  amber: '#E89B35',
  orange: '#DC7F43',
  terracotta: '#CA614F',
  crimson: '#B84A44',
  blue: '#0EA5E9',
  indigo: '#4F46E5',
  purple: '#7C3AED',
  green: '#65A30D',
  red: '#DC2626',
  navy: '#0B1324',
};

const BAND_COLORS = [C.gold, C.amber, C.orange, C.crimson];

function drawGeoBackground(doc) {
  doc.save();
  doc.rect(0, 0, W, H).fill(C.bg);
  // Subtle geometric lattice matching Padmanabh background
  doc.strokeColor('#E2E6EC').lineWidth(1.2);
  for (let i = -100; i < W + 200; i += 140) {
    doc.moveTo(i, 0).lineTo(i + 260, H).stroke();
    doc.moveTo(i + 260, 0).lineTo(i, H).stroke();
  }
  doc.strokeColor('#E6E9EE').lineWidth(0.9);
  doc.moveTo(0, 180).lineTo(W, 180).stroke();
  doc.moveTo(0, 520).lineTo(W, 520).stroke();
  doc.restore();
}

function drawKSBadge(doc, x, y, size = 38) {
  doc.save();
  const r = size / 2;
  const cx = x + r;
  const cy = y + r;
  doc.circle(cx, cy, r).fill('#0B1324');
  doc.circle(cx, cy, r - 3).lineWidth(1.5).stroke('#38BDF8');
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(size * 0.38)
    .text('KS', x, cy - size * 0.2, { width: size, align: 'center' });
  doc.restore();
}

function drawHeaderSlantBars(doc, x, y, h = 28) {
  const cols = [C.gold, C.amber, C.orange, C.terracotta, C.crimson, C.purple];
  doc.save();
  cols.forEach((col, i) => {
    const bx = x + i * 11;
    doc.polygon([bx + 6, y], [bx + 12, y], [bx + 6, y + h], [bx, y + h]).fill(col);
  });
  doc.restore();
}

function drawSectionHeader(doc, leftTitle, rightTitle, y = 26) {
  doc.save();
  // Slanted gold banner left
  doc.polygon([36, y], [210, y], [196, y + 36], [26, y + 36]).fill(C.gold);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(12.5)
    .text(leftTitle, 38, y + 10, { width: 158, align: 'center', lineGap: 1 });

  // White skewed subtitle box
  doc.polygon([212, y + 3], [472, y + 3], [460, y + 33], [200, y + 33]).fill(C.white);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(13)
    .text(rightTitle, 214, y + 11, { width: 244, align: 'center' });

  drawHeaderSlantBars(doc, 474, y + 2, 34);
  doc.restore();
}

function drawFramedRibbonTitle(doc, title, y, boxBottomY, frameColor = C.crimson) {
  doc.save();
  // Outer o---o frame
  const left = 36;
  const right = W - 36;
  const midY = y + 15;
  doc.strokeColor(frameColor).lineWidth(1.4);
  doc.moveTo(left + 20, midY).lineTo(left, midY).lineTo(left, boxBottomY - 14)
    .quadraticCurveTo(left, boxBottomY, left + 14, boxBottomY)
    .lineTo(right - 14, boxBottomY)
    .quadraticCurveTo(right, boxBottomY, right, boxBottomY - 14)
    .lineTo(right, midY).lineTo(right - 20, midY).stroke();

  doc.circle(left + 20, midY, 4.5).fill(C.bg).stroke(frameColor);
  doc.circle(right - 20, midY, 4.5).fill(C.bg).stroke(frameColor);

  // Diagonal hatch marks left & right of banner
  for (let i = 0; i < 4; i++) {
    const lx = left + 30 + i * 7;
    doc.moveTo(lx, y + 5).lineTo(lx + 5, y + 25).lineWidth(2.2).stroke(C.gold);
    const rx = right - 54 + i * 7;
    doc.moveTo(rx + 5, y + 5).lineTo(rx, y + 25).lineWidth(2.2).stroke(C.gold);
  }

  // Center gold ribbon
  doc.polygon([left + 52, y + 2], [right - 52, y + 2], [right - 60, y + 28], [left + 60, y + 28]).fill(C.gold);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(11)
    .text(title, left + 62, y + 9.5, { width: right - left - 124, align: 'center' });
  doc.restore();
}

function drawHexPhoto(doc, cx, cy, r, photoPath, borderCol = C.white, borderW = 3) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI / 180) * (60 * i - 30);
    pts.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]);
  }
  doc.save();
  doc.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < 6; i++) doc.lineTo(pts[i][0], pts[i][1]);
  doc.closePath().clip();
  doc.image(photoPath, cx - r, cy - r, { width: r * 2, height: r * 2, cover: [r * 2, r * 2], align: 'center', valign: 'center' });
  doc.restore();

  doc.save();
  doc.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < 6; i++) doc.lineTo(pts[i][0], pts[i][1]);
  doc.closePath().lineWidth(borderW).strokeColor(borderCol).stroke();
  doc.restore();
}

function drawSolidHex(doc, cx, cy, r, fillCol) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI / 180) * (60 * i - 30);
    pts.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]);
  }
  doc.save();
  doc.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < 6; i++) doc.lineTo(pts[i][0], pts[i][1]);
  doc.closePath().fill(fillCol);
  doc.restore();
}

function drawCirclePhoto(doc, cx, cy, r, photoPath, ringColor = C.amber) {
  doc.save();
  doc.circle(cx, cy, r).clip();
  doc.image(photoPath, cx - r, cy - r, { width: r * 2, height: r * 2, cover: [r * 2, r * 2], align: 'center', valign: 'center' });
  doc.restore();
  doc.save();
  doc.circle(cx, cy, r).lineWidth(2).strokeColor(ringColor).stroke();
  doc.restore();
}

function drawFooter(doc, pageNum) {
  doc.save();
  doc.fillColor('#64748B').font('Helvetica').fontSize(7.5)
    .text(`KS Chartered Engineers  |  www.mscharteredengineer.com  |  +91 91586 58885  |  Page ${pageNum} of 12`, 36, H - 22, {
      width: W - 72,
      align: 'center'
    });
  doc.restore();
}

function drawQRMatrix(doc, url, x, y, size) {
  const qr = new QRCode(-1, ErrorCorrectLevel.M);
  qr.addData(url);
  qr.make();
  const count = qr.getModuleCount();
  const cell = size / count;
  doc.save();
  doc.rect(x, y, size, size).fill('#FFFFFF');
  doc.fillColor('#0B1324');
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        doc.rect(x + c * cell, y + r * cell, cell + 0.15, cell + 0.15).fill();
      }
    }
  }
  doc.restore();
}

// =============================================================================
// START GENERATING 12-PAGE KS CHARTERED ENGINEERS BROCHURE (EXACT PADMANABH THEME)
// =============================================================================
const doc = new PDFDocument({
  size: 'A4',
  margin: 0,
  info: {
    Title: 'KS LAB — STEAM & AI Innovation Lab Brochure | KS Chartered Engineers',
    Author: 'Er. KS, B.Tech (IIT Roorkee), CEng (India) MIE',
    Subject: 'Innovation, Knowledge, Ideation, Transformation — School STEAM & AI Lab'
  }
});

const outStream = fs.createWriteStream(OUT_PDF);
doc.pipe(outStream);

// ---------------------------------------------------------------------------
// PAGE 1: COVER
// ---------------------------------------------------------------------------
drawGeoBackground(doc);
// Top-left KS Chartered Engineers Brand Lockup (replaces Padmanabh logo)
drawKSBadge(doc, 26, 20, 38);
doc.fillColor('#0B1324').font('Helvetica-Bold').fontSize(8.5)
  .text('KS CHARTERED', 22, 62, { width: 70, align: 'center' });
doc.fillColor('#0284C7').font('Helvetica-Bold').fontSize(7.5)
  .text('ENGINEERS', 22, 72, { width: 70, align: 'center' });

// Main Brand Title KS LAB + Rainbow bars
doc.fillColor('#0EA5E9').font('Helvetica-Bold').fontSize(44).text('K', 202, 21, { lineBreak: false });
doc.fillColor('#4F46E5').text('S', 238, 21, { lineBreak: false });
// Solid purple pill around LAB
doc.roundedRect(278, 24, 96, 38, 4).fill('#8B5CF6');
doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(32).text('LAB', 286, 28, { lineBreak: false });
drawHeaderSlantBars(doc, 384, 24, 38);

// 4 Keyword Slanted Ribbons
const kws = [
  { label: 'INNOVATION', col: C.crimson, x: 175 },
  { label: 'KNOWLEDGE', col: C.green, x: 262 },
  { label: 'IDEATION', col: C.blue, x: 348 },
  { label: 'TRANSFORMATION', col: C.purple, x: 422 },
];
kws.forEach((k) => {
  const w = k.label.length > 10 ? 116 : 82;
  doc.polygon([k.x + 6, 70], [k.x + w, 70], [k.x + w - 6, 86], [k.x, 86]).fill(k.col);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8)
    .text(k.label, k.x + 4, 74.5, { width: w - 8, align: 'center' });
});

// Blue bordered subhead box
doc.roundedRect(175, 96, 376, 38, 8).lineWidth(1.5).strokeColor('#2563EB').fillAndStroke('#FFFFFF', '#2563EB');
doc.fillColor('#1D4ED8').font('Helvetica-Bold').fontSize(11)
  .text('REDEFINING STEAM PEDAGOGY THROUGH\nOUTCOME-DRIVEN EXPERIENTIAL LEARNING', 182, 102, {
    width: 362,
    align: 'center',
    lineGap: 2
  });

// Hexagon Collage
drawHexPhoto(doc, 106, 222, 82, img('img_71_453x392.jpg'), '#FFFFFF', 4);
drawSolidHex(doc, 60, 326, 36, C.amber);
drawHexPhoto(doc, 312, 318, 128, img('img_73_745x645.jpg'), '#FFFFFF', 5);
drawHexPhoto(doc, 496, 244, 62, img('img_72_338x292.jpg'), '#FFFFFF', 3);
drawSolidHex(doc, 434, 344, 42, C.orange);
drawHexPhoto(doc, 86, 444, 88, img('img_67_419x486.jpg'), '#FFFFFF', 4);
drawHexPhoto(doc, 228, 528, 82, img('img_70_414x359.jpg'), '#FFFFFF', 4);
drawSolidHex(doc, 358, 488, 52, C.gold);
drawHexPhoto(doc, 514, 456, 86, img('img_74_493x564.jpg'), '#FFFFFF', 4);
drawSolidHex(doc, 260, 626, 34, C.amber);
drawHexPhoto(doc, 98, 694, 124, img('img_69_657x692.jpg'), '#FFFFFF', 5);

// Bottom-Right Orange Highlight Slant
doc.polygon([340, 574], [W, 540], [W, 766], [306, 766]).fill('#F59E0B');
const topics = ['STEAM', 'ROBOTICS', 'ARTIFICIAL INTELLIGENCE', 'MECHATRONICS'];
topics.forEach((t, idx) => {
  doc.fillColor('#0F172A').font('Helvetica-Bold').fontSize(15)
    .text(t, 336, 610 + idx * 36, { width: 238, align: 'right' });
});

// Bottom Tagline + Red underline
doc.fillColor('#DC2626').font('Helvetica-BoldOblique').fontSize(18)
  .text('Transforming Education into Innovation.', 220, 782, { width: 350, align: 'right' });
doc.moveTo(222, 804).lineTo(570, 804).lineWidth(1.6).strokeColor('#DC2626').stroke();
doc.fillColor('#334155').font('Helvetica').fontSize(8.5)
  .text('Powered by KS Chartered Engineers (Er. KS, B.Tech IIT Roorkee)  |  +91 91586 58885', 220, 814, { width: 350, align: 'right' });

// ---------------------------------------------------------------------------
// PAGE 2: OUR PHILOSOPHY
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
drawSectionHeader(doc, 'OUR\nPHILOSOPHY', 'Beyond the Classroom', 26);

// KS Giant Wordmark + Equation
doc.fillColor('#0EA5E9').font('Helvetica-Bold').fontSize(50).text('K', 260, 96, { lineBreak: false });
doc.fillColor('#6D28D9').text('S', 300, 96, { lineBreak: false });

const eqItems = [
  { label: 'INNOVATION', col: C.gold, x: 56, w: 108 },
  { label: 'KNOWLEDGE', col: C.amber, x: 186, w: 108 },
  { label: 'IDEATION', col: C.orange, x: 316, w: 94 },
  { label: 'TRANSFORMATION', col: C.crimson, x: 432, w: 118 }
];
eqItems.forEach((b, idx) => {
  doc.roundedRect(b.x, 198, b.w, 26, 6).fill(b.col);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(10.5)
    .text(b.label, b.x, 206, { width: b.w, align: 'center' });
  if (idx === 0) {
    doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(18).text('=', 169, 201);
  } else if (idx < 3) {
    doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(18).text('+', b.x + b.w + 5, 201);
  }
});

// Connector lines from KS to boxes
doc.save().strokeColor(C.orange).lineWidth(1.2);
doc.moveTo(298, 152).lineTo(298, 172).stroke();
doc.moveTo(110, 172).lineTo(491, 172).stroke();
doc.moveTo(110, 172).lineTo(110, 194).stroke();
doc.moveTo(240, 172).lineTo(240, 194).stroke();
doc.moveTo(363, 172).lineTo(363, 194).stroke();
doc.moveTo(491, 172).lineTo(491, 194).stroke();
doc.restore();

// Mission Target Circle + Slanted Gold Ribbon
doc.save();
doc.circle(150, 294, 42).fill('#FFFFFF').lineWidth(1.5).strokeColor('#CBD5E1').stroke();
doc.circle(150, 286, 15).lineWidth(2).strokeColor(C.ink).stroke();
doc.circle(150, 286, 8).lineWidth(1.5).strokeColor(C.ink).stroke();
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.5).text('MISSION', 120, 310, { width: 60, align: 'center' });
doc.polygon([196, 266], [534, 266], [516, 322], [196, 322]).fill(C.gold);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(11.5)
  .text('To create transdisciplinary environment\nthat bridge the gap between text book theory\nand real-world innovation.', 208, 275, {
    width: 306,
    lineGap: 3
  });
doc.restore();

// Framed Table: The KS Lab: A One-Stop Solution for STEAM Excellence
drawFramedRibbonTitle(doc, 'The KS Lab: A One-Stop Solution for STEAM Excellence', 376, 788, C.crimson);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(11.5);
doc.text('Feature', 56, 418, { width: 120, align: 'center' });
doc.text('Our Provision', 184, 418, { width: 170, align: 'center' });
doc.text('Your Advantage', 362, 418, { width: 174, align: 'center' });

const p2Rows = [
  {
    feat: 'Complete\nInfrastructure',
    prov: 'Installation, maintenance, and annual upgrades of advanced tools & consumables.',
    adv: 'Zero procurement burden. The school gets a cutting-edge lab INFRA with installation, operations and upgradation services.'
  },
  {
    feat: 'Human\nCapital',
    prov: 'Recruitment and training of a Full-Time On-site Instructor + Mentors for Project-Based Learning.',
    adv: 'Guaranteed high-quality daily instruction and mentor guidance. No more worrying about staff turnover or untrained faculty.'
  },
  {
    feat: 'SME Support',
    prov: '24/7 online access to Subject Matter Experts for complex project troubleshooting.',
    adv: 'Industry-Level Mentorship. Students have a direct line to experts.'
  },
  {
    feat: 'Curriculum\n& Books',
    prov: 'Proprietary, R&D-based curriculum mapped to NCERT and AIM guidelines.',
    adv: 'Academic Synergy. Full alignment with academic goals and mandates.'
  }
];
p2Rows.forEach((row, idx) => {
  const ry = 442 + idx * 82;
  const col = BAND_COLORS[idx];
  doc.rect(54, ry, 126, 74).fill(col);
  doc.rect(182, ry, 178, 74).fill(C.greyRow);
  doc.rect(362, ry, 178, 74).fill(col);

  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(11)
    .text(row.feat, 60, ry + 24, { width: 114, align: 'center' });
  doc.fillColor(C.ink).font('Helvetica').fontSize(9.3)
    .text(row.prov, 190, ry + 14, { width: 162, lineGap: 2 });
  doc.fillColor(idx === 0 ? C.ink : '#FFFFFF').font('Helvetica').fontSize(9.3)
    .text(row.adv, 370, ry + 12, { width: 162, lineGap: 2 });
});
drawFooter(doc, 2);

// ---------------------------------------------------------------------------
// PAGE 3: OUR PEDAGOGY
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
drawSectionHeader(doc, 'OUR\nPEDAGOGY', 'From Rote Learning to Real-World Doing', 26);

doc.fillColor(C.ink).font('Helvetica').fontSize(11.5)
  .text('Decoding the "Hard Spot"- From abstract math concepts to complex scientific principles, we act as the key, transforming these hurdles into "Golden Rules" that stay with students for a lifetime.', 72, 102, {
    width: 280,
    lineGap: 3
  });

// Crane Mechanics Card (right)
doc.roundedRect(368, 86, 152, 104, 10).fill('#BAE6FD');
doc.save().strokeColor('#D97706').lineWidth(2);
doc.moveTo(400, 172).lineTo(400, 100).lineTo(465, 114).stroke();
doc.moveTo(392, 172).lineTo(408, 172).stroke();
doc.restore();
['Center of Gravity', 'Hydraulic Systems', 'Biomimicry', 'Trigonometry', 'Torque (Force x Distance)'].forEach((lbl, i) => {
  doc.fillColor('#0F172A').font('Helvetica').fontSize(7.5).text(lbl, 412, 118 + i * 11.5);
});

// Left photo + quote text
doc.save().roundedRect(72, 200, 134, 92, 8).clip();
doc.image(img('img_243_375x267.jpg'), 72, 200, { width: 134, height: 92, cover: [134, 92] });
doc.restore();
doc.fillColor(C.ink).font('Helvetica').fontSize(11)
  .text('We don\'t just teach the formula; We ask them to apply it. We build the machine the formula was written for." When students build the engine, they don\'t need to memorize the laws of thermodynamics - they\'ve already seen them in action.', 218, 204, {
    width: 306,
    lineGap: 3
  });

// Gold slanted center banner
doc.polygon([52, 314], [552, 314], [540, 360], [40, 360]).fill(C.gold);
doc.fillColor(C.ink).font('Helvetica-BoldOblique').fontSize(11)
  .text('Converting the \'Mental Gymnastics\' of Theory into Golden Rules of Action.\nThe shift from "Mistakes as Penalties" to "Mistakes as Data Points".', 56, 323, {
    width: 482,
    align: 'center',
    lineGap: 3
  });

// Outer framed table (Page 3)
doc.save().strokeColor(C.crimson).lineWidth(1.4);
doc.moveTo(46, 386).lineTo(36, 386).lineTo(36, 782).quadraticCurveTo(36, 796, 50, 796)
  .lineTo(W - 50, 796).quadraticCurveTo(W - 36, 796, W - 36, 782).lineTo(W - 36, 386).lineTo(W - 46, 386).stroke();
doc.circle(46, 386, 4).fill(C.bg).stroke(C.crimson);
doc.circle(W - 46, 386, 4).fill(C.bg).stroke(C.crimson);
doc.restore();

doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(11);
doc.text('Feature', 56, 396, { width: 124, align: 'center' });
doc.text('Traditional Teaching', 184, 396, { width: 178, align: 'center' });
doc.text('KS STEAM Pedagogy', 364, 396, { width: 174, align: 'center' });

const p3Rows = [
  ['KS STEAM Pedagogy', 'Rote memorization for examinations.', 'Practical mastery for innovation.'],
  ['The "Hard Spots"', 'Abstract concepts remain "locked" in textbooks.', 'Hurdles are transformed into "Golden Rules" via building.'],
  ['Student Role', 'Passive listeners and note-takers.', 'Active creators, makers, and "Doers."'],
  ['Teaching Method', 'One-size-fits-all lecture delivery.', 'Scaffolded inquiry & hands-on mentorship'],
  ['Handling Failure', 'Mistakes are penalized with low marks.', 'Mistakes are "Data Points" used to iterate.'],
  ['Integration', 'Subjects (Math/Science/Art) taught in silos.', 'Transdisciplinary (STEAM) project-based learning.'],
  ['Knowledge Retention', 'High "knowledge fade" post-exams.', 'Deep internalization that lasts a lifetime.'],
  ['The Outcome', 'Students who know the formula.', 'Students who build the machine the formula was written for.']
];
p3Rows.forEach((r, i) => {
  const ry = 418 + i * 44;
  const col = BAND_COLORS[i % 4];
  doc.rect(54, ry, 126, 40).fill(col);
  doc.rect(182, ry, 178, 40).fill(C.greyRow);
  doc.rect(362, ry, 178, 40).fill(col);

  doc.fillColor(i % 4 === 0 ? C.ink : '#FFFFFF').font('Helvetica-Bold').fontSize(9.5)
    .text(r[0], 58, ry + 13, { width: 118 });
  doc.fillColor(C.ink).font('Helvetica').fontSize(8.8)
    .text(r[1], 188, ry + 10, { width: 166, lineGap: 1.5 });
  doc.fillColor(i % 4 === 0 ? C.ink : '#FFFFFF').font('Helvetica').fontSize(8.8)
    .text(r[2], 368, ry + 10, { width: 166, lineGap: 1.5 });
});
drawFooter(doc, 3);

// ---------------------------------------------------------------------------
// PAGE 4: THE CURRICULUM OF INNOVATION
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
doc.polygon([52, 28], [68, 28], [52, 74], [36, 74]).fill(C.gold);
doc.polygon([70, 32], [312, 32], [298, 70], [56, 70]).fill(C.white);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(13).text('The Curriculum of Innovation', 74, 45, { width: 218 });
drawHeaderSlantBars(doc, 314, 30, 40);

// Flowchart
doc.roundedRect(62, 122, 152, 26, 6).fill(C.amber);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text('Mainstream Integration', 66, 130, { width: 144, align: 'center' });
doc.roundedRect(240, 122, 86, 26, 6).fill(C.orange);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text('Curriculum', 244, 130, { width: 78, align: 'center' });
doc.moveTo(214, 135).lineTo(240, 135).lineWidth(1.5).strokeColor(C.red).stroke();

const rightNodes = ['NCERT standards', '4 Classes Weekly', 'Transdisciplinary'];
rightNodes.forEach((lbl, i) => {
  const ny = 88 + i * 38;
  doc.roundedRect(374, ny, 146, 26, 6).fill(C.orange);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(10.5).text(lbl, 382, ny + 8, { width: 130, align: 'center' });
  doc.moveTo(326, 135).lineTo(350, 135).lineTo(350, ny + 13).lineTo(374, ny + 13).lineWidth(1.2).strokeColor('#15803D').stroke();
});

// Delivery Mechanism & Mindset Gold Ribbon
drawFramedRibbonTitle(doc, 'Delivery Mechanism & Mindset - Our Three-Tiered Delivery Approach', 208, 434, C.bg);
const p4Cards = [
  {
    title: 'Enquiry-Based\nLearning',
    desc: 'Every topic starts with an application-focused question, engaging students with lab materials.',
    photo: img('img_279_455x237.jpg'),
    col: C.amber
  },
  {
    title: 'DIY Kits',
    desc: 'Students experiment with DIY kits to collect data, formulate observations, and interpret findings.',
    photo: img('img_280_455x193.jpg'),
    col: C.orange
  },
  {
    title: 'Project-Based\nLearning (PBL)',
    desc: 'Students build projects addressing real-world problems by fusing Art, Math, Science, and Technology.',
    photo: img('img_281_455x236.jpg'),
    col: C.terracotta
  }
];
p4Cards.forEach((card, i) => {
  const cx = 40 + i * 176;
  doc.roundedRect(cx + 22, 248, 120, 32, 6).fill(card.col);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5)
    .text(card.title, cx + 24, card.title.includes('\n') ? 252 : 259, { width: 116, align: 'center' });
  doc.roundedRect(cx, 278, 164, 152, 10).fill(card.col);
  doc.fillColor(C.ink).font('Helvetica').fontSize(9.5)
    .text(card.desc, cx + 10, 286, { width: 144, align: 'center', lineGap: 1.5 });
  doc.save().roundedRect(cx + 4, 344, 156, 82, 8).clip();
  doc.image(card.photo, cx + 4, 344, { width: 156, height: 82, cover: [156, 82] });
  doc.restore();
});

// STEAM Curriculum & Learning Outcomes Table
drawFramedRibbonTitle(doc, 'STEAM Curriculum & Learning Outcomes (Grades 3-10)', 454, 796, C.crimson);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(11);
doc.text('Area', 56, 492, { width: 100, align: 'center' });
doc.text('Focus & Topics', 176, 492, { width: 350, align: 'center' });

const p4Rows = [
  {
    area: 'Core Subjects',
    h: 116,
    col: C.gold,
    txt: 'Physics: Newton\'s Laws, Sound, Wave, Energy, Fluid Mechanics (Buoyancy, Viscosity), Acoustics, Electricity, Circuit, Magnetism, Optics & Thermodynamics.\nMachines: Levers, Pulleys, Wheel & Axle systems, Mechanical advantages, Compound machines.\nChemistry & Biology: Nervous system, Blood Circulation, Anatomy, Battery, Atom, Conductivity, Semiconductors, Hydroponics, Genetics and Molecular Biology.\nMathematics: Geometry, Matrices, Trigonometry, Linear Programming, Data Statistics.\nEnvironmental Science: Forest flora/fauna, Water Cycle, Weather Forecasting, Greenhouse monitoring, Soil Fertility.'
  },
  {
    area: 'Technology &\nEngineering',
    h: 46,
    col: C.amber,
    txt: 'Robotics, AI, Sensors, Motors, Drivers, IoT (Internet of Things), Bio-Mimicry, Automation, and 3D Design (Fusion 360).'
  },
  {
    area: 'The "A" in\nSTEAM (Arts)',
    h: 44,
    col: C.orange,
    txt: 'Graphic Design, 3D Printing, and Visual Arts - integrating Symmetry to make technology a reality through creative projects.'
  },
  {
    area: 'Specialized\nStreams',
    h: 50,
    col: C.crimson,
    txt: 'Programming, Mechatronics (Mechanical, Electrical, Electronic, and Control Systems) and AI Coding, Deep Learning/Machine Learning.'
  }
];
let py4 = 512;
p4Rows.forEach((r) => {
  doc.rect(52, py4, 108, r.h).fill(r.col);
  doc.rect(162, py4, 380, r.h).fill(C.white).strokeColor('#CBD5E1').lineWidth(0.8).stroke();
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.5).text(r.area, 56, py4 + r.h / 2 - 12, { width: 100, align: 'center' });
  doc.fillColor(C.ink).font('Helvetica').fontSize(7.6).text(r.txt, 170, py4 + 6, { width: 364, lineGap: 1.4 });
  py4 += r.h + 4;
});
drawFooter(doc, 4);

// ---------------------------------------------------------------------------
// PAGE 5: THE "AHA!" MOMENTS - SIGNATURE LIVE PROJECTS
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
drawSectionHeader(doc, 'THE "AHA!"\nMOMENTS', 'Signature Live Projects', 26);

doc.polygon([44, 78], [552, 78], [540, 102], [36, 102]).fill(C.gold);
doc.fillColor(C.ink).font('Helvetica-BoldOblique').fontSize(11)
  .text('Transforming classroom concepts into high-impact physical prototypes.', 56, 84, { width: 478, align: 'center' });

doc.fillColor(C.ink).font('Helvetica').fontSize(9.5)
  .text('KS Lab isn\'t just a hobby room - it\'s a multi-disciplinary incubator. Whether a student is interested in biology (Hydroponics), physics (Maglev), or computer science (AI), they have a "Signature Project" that makes their learning tangible.', 40, 112, {
    width: W - 80,
    align: 'center',
    lineGap: 2
  });

function drawProjectCategory(title, y, pillCol, items) {
  doc.roundedRect(36, y, 224, 18, 4).fill(pillCol);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.5).text(title, 44, y + 4);
  const cols = items.length === 2 ? 2 : 3;
  const colW = cols === 2 ? 240 : 170;
  items.forEach((it, i) => {
    const px = (cols === 2 ? 64 : 42) + i * colW;
    const py = y + 26;
    doc.roundedRect(px + 20, py, colW - 30, 56, 8).fill(C.bg).strokeColor(pillCol).lineWidth(1).stroke();
    drawCirclePhoto(doc, px + 26, py + 28, 26, img(it.img), pillCol);
    doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(8.5).text(it.t, px + 56, py + 6, { width: colW - 72 });
    doc.fillColor(C.muted).font('Helvetica').fontSize(7.5).text(it.d, px + 56, py + 24, { width: colW - 72, lineGap: 1.2 });
  });
}

drawProjectCategory('Aerospace: Reaching New Heights', 150, C.amber, [
  { t: 'Hydro Rockets', d: 'Exploring pressure, thrust, and trajectory.', img: 'img_614_195x195.jpg' },
  { t: 'RC Planes & Quad-Copters', d: 'Real-world application of lift, drag, and flight control.', img: 'img_615_195x193.jpg' },
  { t: 'Space Technology', d: 'Designing for the final frontier.', img: 'img_616_195x195.jpg' }
]);

// Eco & Future Mobility (2x2 clean grid)
doc.roundedRect(36, 244, 232, 18, 4).fill(C.orange);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.5).text('Eco & Future Engineering Systems', 44, 248);
const ecoItems = [
  { t: 'Resilience Agriculture\n(Hydroponics)', d: 'Building soil-less, smart farming systems.', img: 'img_828_196x194.jpg' },
  { t: 'Hyperloop &\nMaglev Trains', d: 'Visualizing the future of frictionless travel.', img: 'img_825_195x194.jpg' },
  { t: 'Weather Stations', d: 'IoT-enabled data collection and climate analysis.', img: 'img_826_195x195.jpg' },
  { t: 'Submarine\nEngineering', d: 'Mastering buoyancy and underwater pressure.', img: 'img_827_195x195.jpg' }
];
ecoItems.forEach((it, idx) => {
  const r = Math.floor(idx / 2);
  const c = idx % 2;
  const px = 82 + c * 224;
  const py = 270 + r * 66;
  doc.roundedRect(px + 20, py, 184, 54, 8).fill(C.bg).strokeColor(C.orange).lineWidth(1).stroke();
  drawCirclePhoto(doc, px + 26, py + 27, 25, img(it.img), C.orange);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(8.5).text(it.t, px + 56, py + 5, { width: 142 });
  doc.fillColor(C.muted).font('Helvetica').fontSize(7.5).text(it.d, px + 56, py + 28, { width: 142 });
});

drawProjectCategory('AI & Robotics: Building Artificial Intelligence', 416, C.terracotta, [
  { t: 'XYRO Robot with AI', d: 'Humanoid robotics with voice & computer vision.', img: 'img_623_195x195.jpg' },
  { t: 'Autonomous Bots', d: 'Tree-Climbers, Line-Followers, and robotic arms.', img: 'img_624_195x194.jpg' },
  { t: 'Smart Infrastructure', d: 'AI-integrated Smart Railway & Village models.', img: 'img_625_195x190.jpg' }
]);

drawProjectCategory('Engineering Marvels: The Art of Automation', 514, C.crimson, [
  { t: 'Musical Fountains', d: 'Synchronizing fluid dynamics with digital acoustics.', img: 'img_829_195x195.jpg' },
  { t: 'Industrial Automation', d: 'Programming the robotic arms of modern factories.', img: 'img_632_195x195.jpg' },
  { t: 'SMART Cities', d: 'Integrating energy, transport, and waste systems.', img: 'img_633_195x195.jpg' }
]);

// Bottom Arena Banner
drawFramedRibbonTitle(doc, 'The Arena: Competitive STEAM', 628, 796, C.bg);
doc.fillColor(C.ink).font('Helvetica-BoldOblique').fontSize(9.5)
  .text('These projects culminate in high-stakes, inter-school events where students iterate their designs under pressure:', 44, 670, {
    width: W - 88,
    align: 'center'
  });
doc.roundedRect(92, 698, 190, 44, 8).fill(C.amber);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text('Combat Robotics:\nRobo-Fight & Robo-War.', 96, 708, { width: 182, align: 'center' });
doc.roundedRect(314, 698, 190, 44, 8).fill(C.orange);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text('Sports Engineering:\nRobo-Soccer & Robo-Race.', 318, 708, { width: 182, align: 'center' });
drawFooter(doc, 5);

// ---------------------------------------------------------------------------
// PAGE 6: FULL-PAGE LIVE STUDENT & MEDIA SHOWCASE COLLAGE
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
doc.image(img('img_856_1615x2115.jpg'), 16, 16, { width: W - 32, height: H - 52, fit: [W - 32, H - 52], align: 'center', valign: 'center' });
drawFooter(doc, 6);

// ---------------------------------------------------------------------------
// PAGE 7: THE INFRASTRUCTURE - TOOL PROGRESSION
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
drawSectionHeader(doc, 'THE KS\nINFRASTRUCTURE', 'A Proprietary Innovation Ecosystem', 26);

doc.fillColor(C.ink).font('Helvetica').fontSize(10.5)
  .text('- Our lab INFRA stack proves that your lab is not just a collection of kits, but a continuum of professional-grade tools that evolve as the student matures.\n- We research, build, and create products aligning with our proprietary curriculum, which is meticulously mapped with the NCERT curriculum.', 52, 86, {
    width: W - 104,
    lineGap: 4
  });

drawFramedRibbonTitle(doc, 'The Tool Progression: Scaling with the Learner', 150, 796, C.bg);

const gradeCols = [
  {
    hdr: 'Grades 3-5\nFoundation',
    col: C.amber,
    blocks: [
      ['Focus', 'Sensors, Controllers, Kinetic Energy, Simple Machines, and Basic Structures.'],
      ['Tool', 'A modular, "no-solder/plug and play method" electronic building system designed to make innovation projects safe and intuitive.'],
      ['Outcome', 'Students explore "Cause and Effect" logics connecting science and math.']
    ]
  },
  {
    hdr: 'Grades 6-7\nSTEAM Basics and Innovation thinking',
    col: C.orange,
    blocks: [
      ['Focus', 'Circuit Logic, Sensor Inputs, Machines, and Electronic Foundations.'],
      ['Tool', 'Professional resistors, transistors, capacitors, diode, IC, switches, and modular construction kit featuring 85 different types of engineering pieces including gears, pulleys, belt wheels, and motors.'],
      ['Outcome', 'Deep learning with STEAM project-based learning.']
    ]
  },
  {
    hdr: 'Grades 8-9\nSTEAM Integrated PBL & Kinetic Mastery',
    col: C.terracotta,
    blocks: [
      ['Focus', 'Mechatronics, Robotics, IoT, and Integrated Control Systems mapped to NCERT.'],
      ['Tool', 'Seamless integration of high-torque motors, advanced sensors, and complex control algorithms.'],
      ['High-Level Interface', 'Bridges the gap between mechanical structures and digital intelligence using modular components.'],
      ['Principles', 'Teaches mechanical advantage through Law of Lever, rocketry, drone, submarine, pulley systems, and Archimedes\' Screw.']
    ]
  }
];
gradeCols.forEach((gc, i) => {
  const gx = 36 + i * 178;
  doc.roundedRect(gx, 198, 168, 36, 8).fill(gc.col);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.5)
    .text(gc.hdr, gx + 6, 204, { width: 156, align: 'center' });
  let by = 236;
  gc.blocks.forEach((blk, bi) => {
    const bh = blk[1].length > 130 ? 114 : (blk[1].length > 80 ? 80 : 68);
    doc.rect(gx, by, 168, bh).fill(bi % 2 === 0 ? C.white : C.greyRow);
    doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10).text(blk[0], gx + 6, by + 6, { width: 156, align: 'center' });
    doc.fillColor(C.muted).font('Helvetica').fontSize(8.2).text(blk[1], gx + 8, by + 22, { width: 152, align: 'center', lineGap: 1.5 });
    by += bh + 4;
  });
});

// Grades 10+ Advance level row
doc.roundedRect(36, 560, 346, 34, 8).fill(C.crimson);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text('Grades 10+  Advance level', 40, 571, { width: 338, align: 'center' });

doc.rect(36, 598, 168, 74).fill(C.white);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10).text('Focus', 42, 604, { width: 156, align: 'center' });
doc.fillColor(C.muted).font('Helvetica').fontSize(8.2).text('Sensors, Controllers, Kinetic Energy, Simple Machines, and Advanced Mechatronics.', 44, 620, { width: 152, align: 'center' });

doc.rect(214, 598, 168, 74).fill(C.white);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10).text('Industrial Design', 220, 604, { width: 156, align: 'center' });
doc.fillColor(C.muted).font('Helvetica').fontSize(8.2).text('Advanced 3D Industrial Design, CAD modeling, and rapid prototyping.', 222, 620, { width: 152, align: 'center' });

doc.rect(36, 676, 168, 100).fill(C.greyRow);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10).text('High-End Robotics', 42, 682, { width: 156, align: 'center' });
doc.fillColor(C.muted).font('Helvetica').fontSize(8.2).text('Hands-on development using a 17 DOF Humanoid Robot and a 4DOF Robotic Arm with dual-core processors and digital metal servos.', 44, 698, { width: 152, align: 'center' });

doc.rect(214, 676, 168, 100).fill(C.greyRow);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10).text('Specialized Labs', 220, 682, { width: 156, align: 'center' });
doc.fillColor(C.muted).font('Helvetica').fontSize(8.2).text('Kits for DNA Analysis, Patient Monitoring (BioMedical Kit), and precision manufacturing via Laser Engraving Machines and Mini Lathes.', 222, 698, { width: 152, align: 'center' });

// Advanced Streams + Exploration on right column
doc.rect(392, 560, 168, 92).fill(C.white);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10).text('Advanced Streams', 398, 568, { width: 156, align: 'center' });
doc.fillColor(C.muted).font('Helvetica').fontSize(8.5).text('Mechatronics, Aerospace, AI & Bio-Engineering.', 400, 588, { width: 152, align: 'center' });

doc.rect(392, 658, 168, 118).fill(C.greyRow);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10).text('Exploration', 398, 668, { width: 156, align: 'center' });
doc.fillColor(C.muted).font('Helvetica').fontSize(8.5).text('Refractive Astronomical Telescopes and high-range Drones with Pixhawk flight controllers.', 400, 688, { width: 152, align: 'center' });
drawFooter(doc, 7);

// ---------------------------------------------------------------------------
// PAGE 8: BENEFITS OF PARTNERSHIPS & STUDENT BENEFITS
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
doc.polygon([52, 28], [68, 28], [52, 66], [36, 66]).fill(C.gold);
doc.polygon([70, 30], [326, 30], [312, 64], [56, 64]).fill(C.white);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(13).text('Benefits of partnerships with KS Lab', 72, 40, { width: 238 });
drawHeaderSlantBars(doc, 328, 30, 34);

doc.fillColor(C.ink).font('Helvetica').fontSize(10)
  .text('Partnering with KS Lab isn\'t just an infrastructure upgrade; it is a strategic shift towards a futuristic education model. By removing the operational burden from the school and the cognitive burden from the student, we create a high-performance ecosystem for 21st-century learning.', 36, 80, {
    width: 316,
    lineGap: 3
  });

doc.save().roundedRect(386, 68, 166, 134, 12).clip();
doc.image(img('img_1183_205x206.jpg'), 386, 68, { width: 166, height: 134, cover: [166, 134] });
doc.restore();

// Why KS STEAM Lab? Comparison Table
drawFramedRibbonTitle(doc, 'Why KS STEAM Lab?', 216, 514, C.bg);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5)
  .text('Strategic Comparison: Beyond Traditional STEM/Robotics', 40, 250, { width: W - 80 });
doc.fillColor(C.muted).font('Helvetica').fontSize(9.5)
  .text('Most schools have a "Robotics Lab" that focuses on assembly and basic coding. The KS STEAM Lab is fundamentally different - it is an Innovator\'s Toolkit designed to turn students into architects of the future economy.', 40, 266, {
    width: W - 80,
    lineGap: 2
  });

doc.rect(52, 308, 122, 28).fill(C.greyHeader);
doc.rect(176, 308, 180, 28).fill(C.greyHeader);
doc.rect(358, 308, 180, 28).fill(C.greyHeader);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10);
doc.text('Feature', 56, 317, { width: 114, align: 'center' });
doc.text('Traditional STEM/Robotics', 180, 317, { width: 172, align: 'center' });
doc.text('STEAM "Innovator\'s Toolkit"', 362, 317, { width: 172, align: 'center' });

const p8Rows = [
  ['Scope', 'Limited to electronic kits & building blocks.', 'Full Transdisciplinary Ecosystem.'],
  ['Focus', 'Technical assembly of robots.', 'Bio-mimicry & Nature-Inspired Engineering.'],
  ['Commercial Mindset', 'None; focuses on the "toy" aspect.', 'Financial Literacy & Ideation Mastery.'],
  ['Creative Value', 'Art is an afterthought.', 'The Orange Economy & IP Development.'],
  ['Outcome', 'Students follow a manual.', 'Students create Intellectual Property.']
];
p8Rows.forEach((r, i) => {
  const ry = 338 + i * 36;
  const col = BAND_COLORS[i % 4];
  doc.rect(52, ry, 122, 34).fill(col);
  doc.rect(176, ry, 180, 34).fill(C.greyRow);
  doc.rect(358, ry, 180, 34).fill(col);
  doc.fillColor(i % 4 === 0 ? C.ink : '#FFFFFF').font('Helvetica-Bold').fontSize(9.5).text(r[0], 56, ry + 11, { width: 114 });
  doc.fillColor(C.ink).font('Helvetica').fontSize(8.8).text(r[1], 182, ry + 10, { width: 168 });
  doc.fillColor(i % 4 === 0 ? C.ink : '#FFFFFF').font('Helvetica').fontSize(8.8).text(r[2], 364, ry + 10, { width: 168 });
});

// Student Benefits Radial Hub
doc.roundedRect(36, 540, 126, 22, 4).fill(C.gold);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text('Student Benefits', 40, 546, { width: 118, align: 'center' });

// Radial lines
doc.save().strokeColor(C.orange).lineWidth(2);
doc.moveTo(298, 678).lineTo(148, 616).stroke();
doc.moveTo(298, 678).lineTo(448, 616).stroke();
doc.moveTo(298, 678).lineTo(148, 740).stroke();
doc.moveTo(298, 678).lineTo(448, 740).stroke();
doc.restore();

// Center Gold Circle
doc.circle(298, 678, 54).fill(C.gold).strokeColor('#FFFFFF').lineWidth(3).stroke();
doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9)
  .text('Addressing the\n"Silent Struggles"\nof Students', 250, 660, { width: 96, align: 'center' });

const benCards = [
  { x: 48, y: 582, col: C.gold, t: 'Combatting Abstraction', d: 'We move from "too abstract" theories to "Golden Rules" derived from physical builds.' },
  { x: 378, y: 582, col: C.orange, t: 'Safe Failure Culture', d: 'We replace the "Correctness Culture" with an Iterative Mindset where mistakes drive improvement.' },
  { x: 48, y: 702, col: C.crimson, t: 'Building DIY Confidence', d: 'Instead of watching a teacher solve a problem, students engage in Scaffolded Inquiry.' },
  { x: 378, y: 702, col: C.terracotta, t: 'Developing Fluency', d: 'More time for practice and reflection helps students internalize technical vocabulary and logic.' }
];
benCards.forEach((b) => {
  doc.roundedRect(b.x, b.y, 174, 22, 6).fill(b.col);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9).text(b.t, b.x + 6, b.y + 6, { width: 162, align: 'center' });
  doc.roundedRect(b.x - 10, b.y + 20, 194, 62, 6).fill(C.white).strokeColor(b.col).lineWidth(1).stroke();
  doc.fillColor(C.ink).font('Helvetica').fontSize(8.2).text(b.d, b.x - 2, b.y + 28, { width: 178, align: 'center', lineGap: 1.5 });
});
drawFooter(doc, 8);

// ---------------------------------------------------------------------------
// PAGE 9: STAKEHOLDER BENEFITS: A 360 IMPACT
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
doc.roundedRect(36, 28, 250, 26, 6).fill(C.gold);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(12).text('Stakeholder Benefits: A 360 Impact', 42, 36, { width: 238, align: 'center' });

const stakeCols = [
  {
    y: 96, col: C.gold, hdr: 'For Teachers:\nEmpowering the Educator',
    items: [
      ['Co-Pilot Support', 'We don\'t teach; we facilitate to apply the concept. Teachers move from being the source of answers to the guides of discovery.'],
      ['Engagement Solved', 'Connected lab activities naturally increase learning outcomes. When students are "doing," the struggle for attention disappears.'],
      ['Professional Growth', 'Teachers gain expertise in Transdisciplinary Pedagogy, positioning them among global educators.']
    ]
  },
  {
    y: 64, col: C.amber, hdr: 'For the School:\nBrand Prestige & Operational Excellence',
    items: [
      ['The Admission Magnet', 'The KS Lab is the centerpiece of the campus - the "must-see" highlight for parent tours and enrolments.'],
      ['Seamless Integration', 'No separate lab sessions required. Curriculum is mapped to core academics rather than distracting from mainstream syllabus.'],
      ['NEP 2020 Compliance', 'Instantly meet national mandates for multidisciplinary, holistic, skills and vocational education.'],
      ['Showstopper Facility', 'High-energy orientations featuring Display Wall Live Demos serve as a powerful differentiator.']
    ]
  },
  {
    y: 96, col: C.orange, hdr: 'For Parents:\nThe Future-Proof Investment',
    items: [
      ['The Employment Edge', '75% of the world\'s fastest-growing occupations require STEAM skills. We prepare children as digital creators, not passive consumers.'],
      ['Unmatched Value', 'Metropolitan-quality tech education integrated right inside school, saving external coaching costs and commute time.'],
      ['Holistic Growth', 'Beyond marks, parents see students developing entrepreneurship, creativity, and resilience.']
    ]
  }
];
stakeCols.forEach((sc, i) => {
  const sx = 36 + i * 178;
  doc.roundedRect(sx, sc.y, 168, 42, 8).fill(sc.col);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.5)
    .text(sc.hdr, sx + 6, sc.y + 8, { width: 156, align: 'center' });
  let sy = sc.y + 44;
  sc.items.forEach((it, idx) => {
    const bh = sc.items.length === 4 ? 86 : 104;
    doc.rect(sx, sy, 168, bh).fill(idx % 2 === 0 ? C.white : C.greyRow);
    doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.5).text(it[0], sx + 8, sy + 8, { width: 152, align: 'center' });
    doc.fillColor(C.muted).font('Helvetica').fontSize(8.2).text(it[1], sx + 8, sy + 26, { width: 152, align: 'center', lineGap: 1.5 });
    sy += bh + 4;
  });
});

// Bottom Strategic Brand Advantage table
drawFramedRibbonTitle(doc, 'Strategic Brand Advantage: Elevate Your School\'s Brand Prestige', 504, 796, C.crimson);
const p9Rows = [
  ['The Admission Edge', 'Our high-energy Pre-Launch Orientations - featuring live AI and Robotics demos - act as a powerful magnet for prospective parents.'],
  ['Excellence Beyond Walls', 'We don\'t just teach; we compete. We groom your students for National Science Fairs, Robot Olympiads, and Global Hackathons.'],
  ['Integrated Event Presence', 'Transform your Annual Function and Sports Day into high-tech spectacles with student-led STEAM projects, Drone Demos, and Robo-Races.']
];
p9Rows.forEach((r, i) => {
  const ry = 550 + i * 76;
  const col = BAND_COLORS[i];
  doc.rect(54, ry, 134, 66).fill(col);
  doc.rect(190, ry, 348, 66).fill(C.white);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10).text(r[0], 60, ry + 22, { width: 122, align: 'center' });
  doc.fillColor(C.ink).font('Helvetica').fontSize(9.2).text(r[1], 202, ry + 18, { width: 324, lineGap: 2 });
});
drawFooter(doc, 9);

// ---------------------------------------------------------------------------
// PAGE 10: STRATEGIC BRAND ADVANTAGE & MEASURABLE OUTCOMES
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
drawSectionHeader(doc, 'STRATEGIC BRAND\nADVANTAGE', 'Elevate Your School\'s Brand Prestige', 26);

const p10Top = [
  { t: 'The Admission Edge', photo: img('img_1852_446x446.jpg'), d: 'Our high-energy Pre-Launch Orientations - featuring live AI and Robotics demos - act as a powerful magnet for prospective parents.', col: C.amber },
  { t: 'Excellence Beyond Walls', photo: img('img_1853_446x445.jpg'), d: 'We don\'t just teach; we compete. We groom your students for National Science Fairs, Robot Olympiads, and Global Hackathons.', col: C.orange },
  { t: 'Integrated Event Presence', photo: img('img_1854_445x445.jpg'), d: 'Transform your Annual Function and Sports Day into high-tech spectacles with student-led STEAM projects, Drone Demos, and Robo-Races.', col: C.terracotta }
];
p10Top.forEach((c, i) => {
  const cx = 36 + i * 178;
  doc.roundedRect(cx, 82, 168, 286, 10).fill(c.col);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text(c.t, cx + 8, 92, { width: 152, align: 'center' });
  doc.save().roundedRect(cx + 8, 114, 152, 148, 8).clip();
  doc.image(c.photo, cx + 8, 114, { width: 152, height: 148, cover: [152, 148] });
  doc.restore();
  doc.fillColor(C.ink).font('Helvetica').fontSize(8.8).text(c.d, cx + 10, 272, { width: 148, align: 'center', lineGap: 1.5 });
});

drawSectionHeader(doc, 'MEASURABLE\nOUTCOMES', 'Data-Driven Success & Global Exposure', 384);
doc.fillColor(C.ink).font('Helvetica').fontSize(10.5)
  .text('At KS Chartered Engineers, we believe that what gets measured gets improved.\nWe provide the data to prove your students are moving from "Knowing" to "Doing."', 44, 434, {
    width: W - 88,
    align: 'center',
    lineGap: 3
  });

const p10Bot = [
  { t: 'Assessment System', col: C.amber, d: 'Measurable Impact: Our proprietary tracking system monitors improvement in "Hard-Spot" comprehension, providing a clear view of academic growth throughout the year.', kind: 'assess' },
  { t: 'MIS System', col: C.orange, d: 'Transparency in Reporting: Stay in control without the effort. Receive detailed Weekly Implementation Plans (WIP) and Monthly Progress Reports on every project milestone.', kind: 'mis' },
  { t: 'Techfest, Bombay', col: C.crimson, d: 'The Road to TechFest: From National Robot Olympiads to high-level Science Exhibitions, we provide technical and presentation training for top performances.', kind: 'photo', photo: img('img_2401_445x445.jpg') }
];
p10Bot.forEach((c, i) => {
  const cx = 36 + i * 178;
  doc.roundedRect(cx, 474, 168, 304, 10).fill(c.col);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5).text(c.t, cx + 8, 484, { width: 152, align: 'center' });
  if (c.kind === 'photo') {
    doc.save().roundedRect(cx + 8, 506, 152, 148, 8).clip();
    doc.image(c.photo, cx + 8, 506, { width: 152, height: 148, cover: [152, 148] });
    doc.restore();
  } else {
    doc.roundedRect(cx + 8, 506, 152, 148, 8).fill('#FFFFFF');
    if (c.kind === 'assess') {
      doc.roundedRect(cx + 24, 524, 120, 76, 6).fill('#FEF2F2').strokeColor('#FCA5A5').lineWidth(1).stroke();
      doc.rect(cx + 38, 540, 26, 44).fill('#DC2626');
      doc.rect(cx + 72, 552, 26, 32).fill('#2563EB');
      doc.rect(cx + 106, 534, 26, 50).fill('#059669');
      doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(8.5).text('Skill Progress Matrix', cx + 16, 622, { width: 136, align: 'center' });
    } else {
      doc.roundedRect(cx + 24, 524, 120, 76, 6).fill('#EFF6FF').strokeColor('#93C5FD').lineWidth(1).stroke();
      doc.circle(cx + 50, 544, 10).fill('#2563EB');
      doc.circle(cx + 84, 544, 10).fill('#0EA5E9');
      doc.circle(cx + 118, 544, 10).fill('#4F46E5');
      doc.rect(cx + 36, 566, 96, 8).fill('#93C5FD');
      doc.rect(cx + 36, 580, 72, 8).fill('#60A5FA');
      doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(8.5).text('Weekly WIP & MIS', cx + 16, 622, { width: 136, align: 'center' });
    }
  }
  doc.fillColor(C.ink).font('Helvetica').fontSize(8.6).text(c.d, cx + 10, 666, { width: 148, align: 'center', lineGap: 1.5 });
});
drawFooter(doc, 10);

// ---------------------------------------------------------------------------
// PAGE 11: GETTING STARTED & SCALING
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);
drawSectionHeader(doc, 'GETTING STARTED\n& SCALING', 'Ready to Build the Future?', 26);

doc.fillColor(C.ink).font('Helvetica').fontSize(10.5)
  .text('We have streamlined the transition into a STEAM-powered school. Our "Plug-and-Play" model ensures that your focus remains on education while we handle the technical heavy lifting.', 36, 82, {
    width: W - 72,
    lineGap: 2.5
  });

// Frame 1: Our Simple 4 Step Implementation
drawFramedRibbonTitle(doc, 'Our Simple 4 Step Implementation', 136, 294, C.crimson);
const steps4 = [
  { t: 'LOI/Agreement\nSigning', col: C.gold },
  { t: 'Lab Setup', col: C.amber },
  { t: 'Pre-Launch\nOrientation', col: C.orange },
  { t: 'Full Operation', col: C.crimson }
];
steps4.forEach((s, i) => {
  const sx = 54 + i * 122;
  doc.polygon([sx, 184], [sx + 108, 184], [sx + 120, 224], [sx + 108, 264], [sx, 264], [sx + 12, 224]).fill(s.col);
  doc.fillColor(i === 0 ? C.ink : '#FFFFFF').font('Helvetica-Bold').fontSize(9.5)
    .text(s.t, sx + 14, 214, { width: 92, align: 'center' });
});

// Frame 2: School Infrastructure Requirements
drawFramedRibbonTitle(doc, 'School Infrastructure Requirements', 318, 494, C.crimson);
doc.fillColor(C.ink).font('Helvetica').fontSize(10)
  .text('To ensure the highest standards of safety and learning, the school provides:', 44, 358, { width: W - 88, align: 'center' });
const infraCards = [
  { t: 'Dedicated Space', d: 'A 1200 sq. ft. room\n(well-ventilated)', col: C.gold },
  { t: 'Digital Tools', d: '5 Computers/Laptops\nwith a projector or\nsmart screen', col: C.amber },
  { t: 'Connectivity', d: 'High-speed\nInternet access', col: C.orange },
  { t: 'Basics', d: 'Functional lab furniture\n(tables and chairs)', col: C.crimson }
];
infraCards.forEach((ic, i) => {
  const ix = 54 + i * 124;
  doc.roundedRect(ix, 384, 114, 92, 8).fill(ic.col);
  doc.rect(ix + 38, 396, 38, 26).lineWidth(1.5).strokeColor('#FFFFFF').stroke();
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.2).text(ic.t, ix + 6, 430, { width: 102, align: 'center' });
  doc.fillColor(i === 3 ? '#FFFFFF' : C.ink).font('Helvetica').fontSize(7.8).text(ic.d, ix + 6, 444, { width: 102, align: 'center' });
});

// Frame 3: Investment & Support Scaling by Us
drawFramedRibbonTitle(doc, 'Investment & Support Scaling by Us', 524, 796, C.crimson);
doc.fillColor(C.ink).font('Helvetica').fontSize(9.8)
  .text('Our model is built to scale with your school\'s growth. We adjust our human capital and material support based on student volume to maintain a high-quality mentor-to-student ratio.', 50, 562, {
    width: W - 100,
    align: 'center',
    lineGap: 2
  });

doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5);
doc.text('Student Volume', 58, 608, { width: 120, align: 'center' });
doc.text('Materials & SME Access', 184, 608, { width: 170, align: 'center' });
doc.text('Instructional Support', 360, 608, { width: 176, align: 'center' });

const scaleRows = [
  ['560 Students', '1 Instructor + 1 Mentor', 'Full Lab Kits, Consumables, Tabs, & Books'],
  ['1150 Students', '2 Instructors + 1 Mentor', 'Full Lab Kits, Consumables, Tabs, & Books'],
  ['1650 Students', '2 Instructors + 1 Mentors', 'Full Lab Kits, Consumables, Tabs, & Books']
];
scaleRows.forEach((r, i) => {
  const ry = 630 + i * 32;
  doc.rect(58, ry, 120, 26).fill(BAND_COLORS[i]);
  doc.rect(182, ry, 174, 26).fill(C.greyRow);
  doc.rect(360, ry, 176, 26).fill(BAND_COLORS[i]);
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9.5).text(r[0], 62, ry + 8, { width: 112, align: 'center' });
  doc.fillColor(C.ink).font('Helvetica').fontSize(9).text(r[1], 186, ry + 8, { width: 166, align: 'center' });
  doc.fillColor(C.ink).font('Helvetica').fontSize(8.2).text(r[2], 364, ry + 8, { width: 168, align: 'center' });
});
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(9)
  .text('Note: Minimum feasibility starts at 560 students. All fees are paid quarterly in advance to ensure a steady supply of consumables and hardware upgrades.', 56, 738, {
    width: W - 112,
    align: 'center',
    lineGap: 2
  });
drawFooter(doc, 11);

// ---------------------------------------------------------------------------
// PAGE 12: CONTACT US TO SCHEDULE A LIVE DEMO (100% KS CHARTERED ENGINEERS!)
// ---------------------------------------------------------------------------
doc.addPage({ size: 'A4', margin: 0 });
drawGeoBackground(doc);

// Top Gold Banner
doc.rect(54, 34, W - 108, 32).fill(C.gold);
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(15)
  .text('CONTACT US TO SCHEDULE A LIVE DEMO', 58, 42, { width: W - 116, align: 'center' });

// KS Chartered Engineers Brand Lockup (Replaces Padmanabh / Thath Sath logos)
drawKSBadge(doc, 72, 92, 52);
doc.fillColor('#0B1324').font('Helvetica-Bold').fontSize(22).text('KS CHARTERED ', 138, 98, { continued: true });
doc.fillColor('#0284C7').text('ENGINEERS');
doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(10.5)
  .text('Valuers & Technical Services  |  Led by Er. KS, B.Tech (IIT Roorkee), CEng (India) MIE', 138, 126);

// Info Cards (Head Office, Practice Coverage, Mobile, Email & Web)
function drawContactBox(x, y, w, h, pillCol, title, lines) {
  doc.roundedRect(x, y, w, h, 10).fill(C.bg).strokeColor(pillCol).lineWidth(2).stroke();
  doc.roundedRect(x, y, 136, 26, 6).fill(pillCol);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(11).text(title, x + 8, y + 7, { width: 120, align: 'center' });
  doc.fillColor(C.ink).font('Helvetica').fontSize(11)
    .text(lines.join('\n'), x + 12, y + 36, { width: w - 24, align: 'center', lineGap: 3 });
}

drawContactBox(54, 174, 224, 96, C.amber, 'Head Office', ['Jaipur, Rajasthan - 302019', 'India']);
drawContactBox(316, 174, 224, 96, C.orange, 'Pan-India Practice', ['Rajasthan, Delhi NCR, Gujarat,', 'Maharashtra & All Indian States']);
drawContactBox(54, 294, 224, 104, C.terracotta, 'Mobile / WhatsApp', ['+91 91586 58885', 'Direct Chief Engineer Desk']);
drawContactBox(316, 294, 224, 104, C.crimson, 'Email & Website', ['ms.charteredengineer@gmail.com', 'www.mscharteredengineer.com']);

// 3 Scannable KS QR Codes (Website, WhatsApp, LinkedIn)
const qrs = [
  { label: 'Website', url: 'https://www.mscharteredengineer.com', x: 74, col: C.amber },
  { label: 'WhatsApp', url: 'https://wa.me/919158658885', x: 234, col: C.orange },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/company/ms-chartered-engineers-valuers-technical-consultancy', x: 394, col: C.crimson }
];
qrs.forEach((q) => {
  doc.roundedRect(q.x, 428, 128, 28, 6).fill(q.col);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(11.5).text(q.label, q.x, 436, { width: 128, align: 'center' });
  doc.roundedRect(q.x, 452, 128, 134, 10).fill('#FFFFFF').strokeColor(q.col).lineWidth(2).stroke();
  drawQRMatrix(doc, q.url, q.x + 12, 464, 104);
  doc.link(q.x, 428, 128, 158, q.url);
});

// Bottom 4 Cognitive Process Circles
const bottomNodes = [
  { label: 'IMAGINATION', col: C.gold, x: 96 },
  { label: 'ATTENTION', col: C.amber, x: 226 },
  { label: 'EXPERIMENT', col: C.orange, x: 356 },
  { label: 'KNOWLEDGE TRANSMISSION', col: C.crimson, x: 486 }
];
doc.moveTo(96, 684).lineTo(486, 684).lineWidth(2).strokeColor(C.amber).stroke();
bottomNodes.forEach((bn, idx) => {
  doc.circle(bn.x, 684, 42).fill('#FFFFFF').lineWidth(5).strokeColor(bn.col).stroke();
  doc.circle(bn.x, 684, 30).fill('#F8FAFC');
  doc.save().strokeColor(bn.col).lineWidth(2);
  if (idx === 0) {
    // Lightbulb / Imagination
    doc.circle(bn.x, 678, 10).stroke();
    doc.moveTo(bn.x - 5, 691).lineTo(bn.x + 5, 691).stroke();
    doc.moveTo(bn.x - 4, 695).lineTo(bn.x + 4, 695).stroke();
  } else if (idx === 1) {
    // Target / Attention
    doc.circle(bn.x, 684, 13).stroke();
    doc.circle(bn.x, 684, 7).stroke();
    doc.circle(bn.x, 684, 2.5).fill(bn.col);
  } else if (idx === 2) {
    // Lab Flask / Experiment
    doc.moveTo(bn.x - 4, 671).lineTo(bn.x + 4, 671).stroke();
    doc.moveTo(bn.x - 3, 671).lineTo(bn.x - 11, 696).lineTo(bn.x + 11, 696).lineTo(bn.x + 3, 671).stroke();
  } else {
    // Open Book / Knowledge Transmission
    doc.rect(bn.x - 13, 674, 12, 18).stroke();
    doc.rect(bn.x + 1, 674, 12, 18).stroke();
  }
  doc.restore();
  doc.fillColor(C.ink).font('Helvetica-Bold').fontSize(7.8)
    .text(bn.label, bn.x - 52, 738, { width: 104, align: 'center' });
});

// Bottom gradient bar matching Padmanabh footer strip
const segCols = [C.gold, C.amber, C.orange, C.terracotta, C.crimson];
segCols.forEach((col, i) => {
  doc.rect((W / 5) * i, H - 32, W / 5 + 1, 32).fill(col);
});

doc.end();
outStream.on('finish', () => {
  const bytes = fs.statSync(OUT_PDF).size;
  console.log(`Generated ${OUT_PDF} (${bytes} bytes)`);
});
