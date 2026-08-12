// Hacker House Goa 2026 - Tropical Hacker Canvas Rendering Engine

/**
 * Draw a rectangular box with thick black border and optional hard offset shadow
 */
function drawBrutalBox(ctx, x, y, width, height, fillStyle = '#FFFFFF', shadowOffset = 0, shadowColor = '#111111') {
  if (shadowOffset > 0) {
    ctx.save();
    ctx.fillStyle = shadowColor;
    ctx.fillRect(x + shadowOffset, y + shadowOffset, width, height);
    ctx.restore();
  }

  ctx.save();
  ctx.fillStyle = fillStyle;
  ctx.fillRect(x, y, width, height);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, width, height);
  ctx.restore();
}

/**
 * Smart Cover-Fit Image Rendering Algorithm
 * Automatically centers and fills any aspect ratio image (portrait/landscape/square)
 * while respecting manual user pan & zoom offsets.
 */
function drawCoverImage(ctx, image, cropX, cropY, cropW, cropH, panX = 0, panY = 0, zoom = 1, rotation = 0) {
  if (!image) return;

  ctx.save();
  // Clip to target crop region
  ctx.beginPath();
  ctx.rect(cropX, cropY, cropW, cropH);
  ctx.clip();

  const centerX = cropX + cropW / 2;
  const centerY = cropY + cropH / 2;

  ctx.translate(centerX + panX, centerY + panY);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.scale(zoom, zoom);

  // Calculate default Cover dimensions
  const imgAspect = image.width / image.height;
  const cropAspect = cropW / cropH;

  let drawW, drawH;
  if (imgAspect > cropAspect) {
    drawH = cropH;
    drawW = cropH * imgAspect;
  } else {
    drawW = cropW;
    drawH = cropW / imgAspect;
  }

  ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
}

/**
 * Helper to draw text along a circular path
 */
function drawTextAlongArc(ctx, text, centerX, centerY, radius, startAngle) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const chars = text.split('');
  const numChars = chars.length;
  const anglePerChar = 0.085;
  let currentAngle = startAngle - (numChars * anglePerChar) / 2;

  for (let i = 0; i < numChars; i++) {
    const char = chars[i];
    ctx.save();
    ctx.translate(
      centerX + radius * Math.cos(currentAngle),
      centerY + radius * Math.sin(currentAngle)
    );
    ctx.rotate(currentAngle + Math.PI / 2);
    ctx.fillText(char, 0, 0);
    ctx.restore();
    currentAngle += anglePerChar;
  }

  ctx.restore();
}

/**
 * Render Format A: PFP Frame (1200 x 1200 px)
 */
export function renderFormatA(canvas, options) {
  const {
    image,
    style = 'sunset', // 'sunset', 'matrix', 'gold', 'cyan'
    panX = 0,
    panY = 0,
    zoom = 1,
    rotation = 0,
    customTitle = 'HACKER HOUSE GOA 2026'
  } = options;

  const ctx = canvas.getContext('2d');
  const size = 1200;
  canvas.width = size;
  canvas.height = size;

  // Clear Canvas with Warm Cream Background
  ctx.fillStyle = '#F3F0E8';
  ctx.fillRect(0, 0, size, size);

  // Background Dot Matrix
  ctx.save();
  ctx.fillStyle = '#111111';
  for (let x = 20; x < size; x += 40) {
    for (let y = 20; y < size; y += 40) {
      ctx.beginPath();
      ctx.arc(x, y, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Outer Border Box
  drawBrutalBox(ctx, 40, 40, size - 80, size - 80, '#FFFFFF', 0);

  // Photo Crop Circle Region
  const centerX = size / 2;
  const centerY = size / 2;
  const photoRadius = 420;

  // Render User Photo
  if (image) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, photoRadius, 0, Math.PI * 2);
    ctx.clip();

    // Default cover crop inside bounding circle
    const cropX = centerX - photoRadius;
    const cropY = centerY - photoRadius;
    const cropSize = photoRadius * 2;
    drawCoverImage(ctx, image, cropX, cropY, cropSize, cropSize, panX, panY, zoom, rotation);
    ctx.restore();
  } else {
    // Empty Placeholder
    ctx.save();
    ctx.fillStyle = '#E5E0D8';
    ctx.beginPath();
    ctx.arc(centerX, centerY, photoRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111111';
    ctx.font = '800 36px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('UPLOAD PHOTO', centerX, centerY);
    ctx.restore();
  }

  // Circular Frame Outer Border
  ctx.save();
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(centerX, centerY, photoRadius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Theme Accent Rings & Details
  let mainAccent = '#D7FF3F';
  let secondaryAccent = '#FF5C35';

  if (style === 'matrix') {
    mainAccent = '#D7FF3F'; secondaryAccent = '#B5E7FF';
  } else if (style === 'gold') {
    mainAccent = '#B5E7FF'; secondaryAccent = '#FF5C35';
  } else if (style === 'cyan') {
    mainAccent = '#FFFFFF'; secondaryAccent = '#D7FF3F';
  }

  // Outer Accent Ring Line
  ctx.save();
  ctx.strokeStyle = mainAccent;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(centerX, centerY, photoRadius + 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Arc Header Text
  ctx.save();
  ctx.fillStyle = '#111111';
  ctx.font = '900 42px "Space Grotesk", sans-serif';
  drawTextAlongArc(ctx, customTitle.toUpperCase(), centerX, centerY, photoRadius + 44, -Math.PI / 2);
  ctx.restore();

  // Top Header Banner Pill
  ctx.save();
  const topTagW = 480; const topTagH = 54;
  const topTagX = centerX - topTagW / 2;
  const topTagY = 60;
  drawBrutalBox(ctx, topTagX, topTagY, topTagW, topTagH, mainAccent, 6);
  ctx.fillStyle = '#111111';
  ctx.font = '800 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BUILD / BEACH / BELONG', centerX, topTagY + topTagH / 2);
  ctx.restore();

  // Bottom Hashtag Stamp Pill
  ctx.save();
  const badgeW = 460; const badgeH = 74;
  const badgeX = centerX - badgeW / 2;
  const badgeY = centerY + photoRadius - 35;
  drawBrutalBox(ctx, badgeX, badgeY, badgeW, badgeH, secondaryAccent, 8);
  ctx.fillStyle = '#111111';
  ctx.font = '900 34px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('#FrameInGoa 🌴', centerX, badgeY + badgeH / 2);
  ctx.restore();

  // Bottom Dates Metadata
  ctx.save();
  ctx.fillStyle = '#111111';
  ctx.font = '800 20px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('28—31 OCT 2026 • GOA, INDIA', centerX, size - 70);
  ctx.restore();
}

/**
 * Render Format B: Builder ID Card (1080 x 1350 px)
 */
export function renderFormatB(canvas, options) {
  const {
    image,
    name = 'SATOSHI NAKAMOTO',
    handle = '@satoshi',
    title = 'Solana Sunset Wizard 🌅',
    role = 'VIP HACKER',
    stack = 'Solana • Rust • Anchor',
    motto = 'Building the future of decentralized web in paradise.',
    theme = 'sunset', // 'sunset', 'cyber', 'gold', 'emerald'
    panX = 0,
    panY = 0,
    zoom = 1,
    rotation = 0
  } = options;

  const ctx = canvas.getContext('2d');
  const width = 1080;
  const height = 1350;
  canvas.width = width;
  canvas.height = height;

  // Background Cream
  ctx.fillStyle = '#F3F0E8';
  ctx.fillRect(0, 0, width, height);

  // Background Grid Matrix
  ctx.save();
  ctx.fillStyle = '#111111';
  for (let x = 20; x < width; x += 40) {
    for (let y = 20; y < height; y += 40) {
      ctx.beginPath();
      ctx.arc(x, y, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Color Theme Tokens
  let headerBg = '#D7FF3F';
  let badgeBg = '#FF5C35';

  if (theme === 'cyber') {
    headerBg = '#B5E7FF'; badgeBg = '#D7FF3F';
  } else if (theme === 'gold') {
    headerBg = '#F3F0E8'; badgeBg = '#FF5C35';
  } else if (theme === 'emerald') {
    headerBg = '#111111'; badgeBg = '#D7FF3F';
  }

  // 1. Outer Ticket / Card Container
  const pad = 40;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;
  const cardX = pad;
  const cardY = pad;

  drawBrutalBox(ctx, cardX, cardY, cardW, cardH, '#FFFFFF', 12);

  // Lanyard Punch Hole (Top Center)
  const holeW = 140; const holeH = 24;
  const holeX = width / 2 - holeW / 2;
  const holeY = cardY + 20;
  ctx.save();
  ctx.fillStyle = '#F3F0E8';
  ctx.fillRect(holeX, holeY, holeW, holeH);
  ctx.strokeStyle = '#111111';
  ctx.lineWidth = 3;
  ctx.strokeRect(holeX, holeY, holeW, holeH);
  ctx.restore();

  // 2. Header Banner Block
  const headerY = cardY + 65;
  const headerH = 120;
  drawBrutalBox(ctx, cardX + 24, headerY, cardW - 48, headerH, headerBg, 0);

  ctx.fillStyle = headerBg === '#111111' ? '#FFFFFF' : '#111111';
  ctx.font = '900 44px "Space Grotesk", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('HACKER HOUSE GOA', cardX + 50, headerY + 54);

  ctx.font = '800 20px "JetBrains Mono", monospace';
  ctx.fillText('GOA, INDIA • 28—31 OCT 2026', cardX + 50, headerY + 92);

  // Header Year Badge
  const yearW = 100; const yearH = 44;
  const yearX = cardX + cardW - 170; const yearY = headerY + 38;
  drawBrutalBox(ctx, yearX, yearY, yearW, yearH, '#FF5C35', 4);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('2026', yearX + yearW / 2, yearY + 28);

  // 3. Attendee Photo Box
  const photoW = 380;
  const photoH = 380;
  const photoX = cardX + 50;
  const photoY = headerY + headerH + 40;

  drawBrutalBox(ctx, photoX, photoY, photoW, photoH, '#E5E0D8', 6);

  if (image) {
    drawCoverImage(ctx, image, photoX, photoY, photoW, photoH, panX, panY, zoom, rotation);
    // Outer photo border stroke
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 4;
    ctx.strokeRect(photoX, photoY, photoW, photoH);
  } else {
    ctx.fillStyle = '#111111';
    ctx.font = '800 24px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('UPLOAD PHOTO', photoX + photoW / 2, photoY + photoH / 2);
  }

  // Verified Stamp over photo corner
  ctx.save();
  const stampX = photoX + photoW - 120;
  const stampY = photoY + photoH - 24;
  drawBrutalBox(ctx, stampX, stampY, 130, 36, '#FF5C35', 3);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('VERIFIED 2026', stampX + 65, stampY + 23);
  ctx.restore();

  // 4. Right Side Attendee Details
  const infoX = photoX + photoW + 40;
  const infoY = photoY + 10;
  const maxInfoW = cardX + cardW - infoX - 30;

  // Role Access Pass Pill
  drawBrutalBox(ctx, infoX, infoY, 220, 44, badgeBg, 4);
  ctx.fillStyle = badgeBg === '#111111' ? '#FFFFFF' : '#111111';
  ctx.font = '900 20px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(role.toUpperCase(), infoX + 110, infoY + 28);

  // Attendee Name (Auto-Fit Font Size for Long Names!)
  ctx.fillStyle = '#111111';
  let nameFontSize = 46;
  ctx.font = `900 ${nameFontSize}px "Space Grotesk", sans-serif`;
  while (ctx.measureText(name.toUpperCase()).width > maxInfoW && nameFontSize > 24) {
    nameFontSize -= 2;
    ctx.font = `900 ${nameFontSize}px "Space Grotesk", sans-serif`;
  }
  ctx.textAlign = 'left';
  ctx.fillText(name.toUpperCase(), infoX, infoY + 105);

  // Twitter Handle
  ctx.fillStyle = '#FF5C35';
  ctx.font = '800 26px "JetBrains Mono", monospace';
  const cleanHandle = handle.startsWith('@') ? handle : `@${handle}`;
  ctx.fillText(cleanHandle, infoX, infoY + 150);

  // Builder Title
  ctx.fillStyle = '#69675F';
  ctx.font = '800 14px "JetBrains Mono", monospace';
  ctx.fillText('BUILDER TITLE', infoX, infoY + 200);

  ctx.fillStyle = '#111111';
  let titleFontSize = 26;
  ctx.font = `800 ${titleFontSize}px "Space Grotesk", sans-serif`;
  while (ctx.measureText(title).width > maxInfoW && titleFontSize > 18) {
    titleFontSize -= 2;
    ctx.font = `800 ${titleFontSize}px "Space Grotesk", sans-serif`;
  }
  ctx.fillText(title, infoX, infoY + 232);

  // 5. Primary Tech Stack Section
  const stackY = photoY + photoH + 45;
  ctx.fillStyle = '#69675F';
  ctx.font = '800 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PRIMARY TECH STACK', photoX, stackY);

  const stacksList = stack.split('•').map(s => s.trim());
  let curPillX = photoX;
  const pillY = stackY + 14;

  stacksList.forEach(tech => {
    ctx.font = '800 20px "JetBrains Mono", monospace';
    const textW = ctx.measureText(tech).width;
    const pW = textW + 30;
    const pH = 42;

    if (curPillX + pW < cardX + cardW - 50) {
      drawBrutalBox(ctx, curPillX, pillY, pW, pH, '#D7FF3F', 3);
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'center';
      ctx.fillText(tech, curPillX + pW / 2, pillY + 27);
      curPillX += pW + 14;
    }
  });

  // 6. Bio Quote Box
  const mottoY = stackY + 85;
  const mottoW = cardW - 100;
  const mottoH = 76;
  drawBrutalBox(ctx, photoX, mottoY, mottoW, mottoH, '#F3F0E8', 4);

  ctx.fillStyle = '#111111';
  ctx.font = '500 20px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`"${motto}"`, photoX + mottoW / 2, mottoY + mottoH / 2 + 6);

  // 7. Footer (QR Code Mockup + Pass Barcode + #FrameInGoa)
  const footerY = cardY + cardH - 180;
  const qrSize = 130;
  const qrX = cardX + cardW - qrSize - 50;

  // Simple QR Code Mockup
  ctx.fillStyle = '#111111';
  ctx.fillRect(qrX, footerY, qrSize, qrSize);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX + 8, footerY + 8, qrSize - 16, qrSize - 16);
  ctx.fillStyle = '#111111';
  ctx.fillRect(qrX + 20, footerY + 20, 35, 35);
  ctx.fillRect(qrX + qrSize - 55, footerY + 20, 35, 35);
  ctx.fillRect(qrX + 20, footerY + qrSize - 55, 35, 35);

  // Barcode
  const barX = photoX;
  const barY = footerY + 30;
  ctx.fillStyle = '#111111';
  const barWidths = [4, 8, 3, 10, 4, 12, 6, 4, 10, 3, 8];
  let curBarX = barX;
  for (let i = 0; i < barWidths.length; i++) {
    ctx.fillRect(curBarX, barY, barWidths[i], 40);
    curBarX += barWidths[i] + 6;
  }

  ctx.fillStyle = '#69675F';
  ctx.font = '800 14px "JetBrains Mono", monospace';
  ctx.fillText('PASS ID: HH-GOA-2026-X99', barX, barY + 62);

  // Footer Hashtag Pill
  const footerPillW = 340; const footerPillH = 50;
  const footerPillX = cardX + cardW / 2 - footerPillW / 2;
  const footerPillY = cardY + cardH - 50;
  drawBrutalBox(ctx, footerPillX, footerPillY, footerPillW, footerPillH, '#FF5C35', 4);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 24px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('#FrameInGoa 🌴', cardX + cardW / 2, footerPillY + 32);
}
