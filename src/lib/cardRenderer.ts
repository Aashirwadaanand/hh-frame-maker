import type { BuilderData } from "../types/builder";

/**
 * High-resolution HTML5 Canvas renderer for the HH Goa 2026 Builder Card.
 * Consumes BuilderData, PhotoSettings, and photoUrl to compose
 * the card layout, double frames, corner motifs, custom fonts, and crop coordinates
 * into a downloadable PNG file.
 */
export async function renderCardToPng(
  data: BuilderData,
  photoUrl: string | null
): Promise<string> {
  const canvas = document.createElement("canvas");
  // Set high-density card aspect ratio (600 x 800)
  canvas.width = 600;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not acquire 2D context");
  }

  // 1. Draw Background
  ctx.fillStyle = "#04241c"; // Deep forest green canvas
  ctx.fillRect(0, 0, 600, 800);

  // 2. Draw Double Gold Borders
  ctx.strokeStyle = "#f5be18"; // Poster golden yellow
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 580, 780);

  ctx.strokeStyle = "rgba(245, 190, 24, 0.15)";
  ctx.lineWidth = 1;
  ctx.strokeRect(18, 18, 564, 764);

  // Helper to draw Symmetrical Corner Ornaments
  const drawCornerOrnament = (x: number, y: number, rot: "tl" | "tr" | "bl" | "br") => {
    ctx.save();
    ctx.translate(x, y);
    if (rot === "tr") ctx.rotate(Math.PI / 2);
    else if (rot === "br") ctx.rotate(Math.PI);
    else if (rot === "bl") ctx.rotate(-Math.PI / 2);

    // Structural border ticks
    ctx.strokeStyle = "#f5be18";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(2, 38);
    ctx.lineTo(2, 2);
    ctx.lineTo(38, 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(245, 190, 24, 0.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(6, 38);
    ctx.lineTo(6, 6);
    ctx.lineTo(38, 6);
    ctx.stroke();

    // Arcs
    ctx.beginPath();
    ctx.arc(2, 2, 24, 0, Math.PI / 2);
    ctx.stroke();

    // Central pink focal dot
    ctx.fillStyle = "#ec4899"; // Pink
    ctx.beginPath();
    ctx.arc(11, 11, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  // Draw 4 Corner ornaments inside bounds
  drawCornerOrnament(12, 12, "tl");
  drawCornerOrnament(588, 12, "tr");
  drawCornerOrnament(12, 788, "bl");
  drawCornerOrnament(588, 788, "br");

  // 3. Draw Header Section
  // HH GOA 2026 Logo
  ctx.font = "bold 17px Oswald, 'Arial Condensed', sans-serif";
  ctx.fillStyle = "#f5be18";
  ctx.fillText("HH GOA", 30, 48);

  ctx.fillStyle = "#faf9f6";
  ctx.fillText("2026", 88, 48);

  // Hindi "गोवा" Accent
  ctx.font = "italic bold 15px 'Playfair Display', Georgia, serif";
  ctx.fillStyle = "#ec4899";
  ctx.fillText("गोवा", 132, 48);

  // Header Dates
  ctx.font = "10px 'JetBrains Mono', Consolas, monospace";
  ctx.fillStyle = "rgba(250, 249, 246, 0.5)";
  ctx.fillText("28 — 31 OCT 2026", 30, 64);

  // Builder ID Badge (Right side)
  const getBuilderId = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const idNum = Math.abs(hash % 9000) + 1000;
    return `HHG26-${idNum}`;
  };
  const builderId = getBuilderId(data.name);

  ctx.strokeStyle = "rgba(245, 190, 24, 0.3)";
  ctx.fillStyle = "rgba(245, 190, 24, 0.05)";
  ctx.fillRect(470, 32, 100, 30);
  ctx.strokeRect(470, 32, 100, 30);

  ctx.font = "bold 11px 'JetBrains Mono', Consolas, monospace";
  ctx.fillStyle = "#f5be18";
  ctx.textAlign = "center";
  ctx.fillText(builderId, 520, 51);
  ctx.textAlign = "left"; // reset

  // Divider Line
  ctx.strokeStyle = "rgba(245, 190, 24, 0.3)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 80);
  ctx.lineTo(570, 80);
  ctx.stroke();

  // 4. Draw Photo Centerpiece
  const boxX = 60;
  const boxY = 100;
  const boxW = 480;
  const boxH = 460;

  // Background box
  ctx.fillStyle = "#020d09";
  ctx.fillRect(boxX, boxY, boxW, boxH);

  // Border double
  ctx.strokeStyle = "rgba(245, 190, 24, 0.6)";
  ctx.lineWidth = 3;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  ctx.strokeStyle = "rgba(245, 190, 24, 0.15)";
  ctx.lineWidth = 1;
  ctx.strokeRect(boxX + 4, boxY + 4, boxW - 8, boxH - 8);

  if (photoUrl) {
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = photoUrl;
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error("Failed to load image asset"));
      });

      ctx.save();
      // Clip inside double border bounds
      ctx.beginPath();
      ctx.rect(boxX + 5, boxY + 5, boxW - 10, boxH - 10);
      ctx.clip();

      const w = img.width;
      const h = img.height;
      const s = Math.max(boxW / w, boxH / h);
      const dw = w * s;
      const dh = h * s;

      // Crop panning & translation coordinates
      const zoom = data.photoSettings.zoom;
      const offsetX = dw * (data.photoSettings.x / 100);
      const offsetY = dh * (data.photoSettings.y / 100);

      ctx.translate(boxX + boxW / 2, boxY + boxH / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(offsetX, offsetY);
      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
    } catch (e) {
      console.error("Canvas image load failed:", e);
      ctx.fillStyle = "rgba(245, 190, 24, 0.1)";
      ctx.fillRect(boxX + 5, boxY + 5, boxW - 10, boxH - 10);
      ctx.font = "italic 12px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#ec4899";
      ctx.fillText("[IMAGE_DECODING_ERROR]", boxX + 180, boxY + 230);
    }
  }

  // 5. Draw Footer Text Section
  const textStartY = 590;

  // Name
  ctx.font = "bold 32px Oswald, 'Arial Condensed', sans-serif";
  ctx.fillStyle = "#f5be18";
  ctx.fillText((data.name || "ANONYMOUS BUILDER").toUpperCase(), 30, textStartY + 30);

  // Generated Title
  ctx.font = "bold 14px 'JetBrains Mono', Consolas, monospace";
  ctx.fillStyle = "#ec4899";
  ctx.fillText(data.generatedTitle.toUpperCase(), 30, textStartY + 50);

  // Decorative Pink Flower Mark on footer
  const drawFlowerMark = (fx: number, fy: number, r: number) => {
    ctx.save();
    ctx.fillStyle = "#ec4899";
    // Left petal
    ctx.beginPath();
    ctx.ellipse(fx - r, fy + r/3, r * 1.2, r * 0.7, -Math.PI / 6, 0, Math.PI * 2);
    ctx.fill();
    // Right petal
    ctx.beginPath();
    ctx.ellipse(fx + r, fy + r/3, r * 1.2, r * 0.7, Math.PI / 6, 0, Math.PI * 2);
    ctx.fill();
    // Top petal
    ctx.beginPath();
    ctx.ellipse(fx, fy - r/3, r * 0.7, r * 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
    // Yellow center
    ctx.fillStyle = "#f5be18";
    ctx.beginPath();
    ctx.arc(fx, fy + r/3, r * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawFlowerMark(545, textStartY + 25, 7);

  // Divider
  ctx.strokeStyle = "rgba(245, 190, 24, 0.2)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(30, textStartY + 65);
  ctx.lineTo(570, textStartY + 65);
  ctx.stroke();

  // 6. Draw Tags (Tech Stacks & Role)
  ctx.font = "9px 'JetBrains Mono', Consolas, monospace";
  ctx.fillStyle = "rgba(250, 249, 246, 0.35)";
  ctx.fillText("TECH STACKS", 30, textStartY + 80);
  ctx.fillText("DISCIPLINE", 490, textStartY + 80);

  // Loop and draw tech tags
  let tagX = 30;
  ctx.font = "bold 9px 'JetBrains Mono', Consolas, monospace";
  ctx.fillStyle = "#faf9f6";
  
  data.stack.slice(0, 3).forEach((tech) => {
    const textWidth = ctx.measureText(tech).width;
    const paddingX = 8;
    const boxWidth = textWidth + paddingX * 2;
    const boxHeight = 16;

    // Draw Tag Fill
    ctx.fillStyle = "#020d09";
    ctx.fillRect(tagX, textStartY + 90, boxWidth, boxHeight);
    
    // Draw Tag Stroke
    ctx.strokeStyle = "rgba(245, 190, 24, 0.15)";
    ctx.strokeRect(tagX, textStartY + 90, boxWidth, boxHeight);

    // Draw Tag Text
    ctx.fillStyle = "rgba(250, 249, 246, 0.7)";
    ctx.fillText(tech, tagX + paddingX, textStartY + 102);

    tagX += boxWidth + 6;
  });

  if (data.stack.length === 0) {
    ctx.font = "9px 'JetBrains Mono', Consolas, monospace";
    ctx.fillStyle = "rgba(250, 249, 246, 0.3)";
    ctx.fillText("—", 30, textStartY + 102);
  }

  // Draw Discipline Role Tag
  ctx.font = "bold 9px 'JetBrains Mono', Consolas, monospace";
  const roleText = data.role.toUpperCase();
  const roleWidth = ctx.measureText(roleText).width;
  ctx.fillStyle = "rgba(245, 190, 24, 0.1)";
  ctx.fillRect(570 - roleWidth - 16, textStartY + 90, roleWidth + 16, 18);

  ctx.strokeStyle = "rgba(245, 190, 24, 0.3)";
  ctx.strokeRect(570 - roleWidth - 16, textStartY + 90, roleWidth + 16, 18);

  ctx.fillStyle = "#faf9f6";
  ctx.fillText(roleText, 570 - roleWidth - 8, textStartY + 102);

  // 7. Draw Mini Landscape Strip
  const landY = 742;
  ctx.strokeStyle = "rgba(245, 190, 24, 0.5)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(30, landY + 12);
  ctx.lineTo(570, landY + 12);
  ctx.stroke();

  // Draw house outlines
  ctx.strokeStyle = "rgba(245, 190, 24, 0.5)";
  ctx.lineWidth = 1;
  // House 1
  ctx.strokeRect(275, landY + 6, 15, 6);
  ctx.beginPath();
  ctx.moveTo(273, landY + 6);
  ctx.lineTo(282.5, landY + 1);
  ctx.lineTo(292, landY + 6);
  ctx.stroke();

  // House 2
  ctx.strokeRect(292, landY + 7, 12, 5);
  ctx.beginPath();
  ctx.moveTo(290, landY + 7);
  ctx.lineTo(298, landY + 3);
  ctx.lineTo(306, landY + 7);
  ctx.stroke();

  // Palm Left
  ctx.save();
  ctx.strokeStyle = "rgba(245, 190, 24, 0.6)";
  ctx.translate(140, landY + 12);
  ctx.beginPath();
  ctx.arc(0, 0, 16, Math.PI * 0.8, Math.PI * 1.5);
  ctx.stroke();
  
  ctx.strokeStyle = "#ec4899";
  // Fronds
  ctx.beginPath();
  ctx.arc(-8, -12, 6, 0, Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(4, -10, 6, 0, Math.PI);
  ctx.stroke();
  ctx.restore();

  // Palm Right
  ctx.save();
  ctx.strokeStyle = "rgba(245, 190, 24, 0.6)";
  ctx.translate(460, landY + 12);
  ctx.beginPath();
  ctx.arc(0, 0, 16, Math.PI * 1.2, Math.PI * 0.2);
  ctx.stroke();
  ctx.restore();

  // Export Canvas to PNG URL
  return canvas.toDataURL("image/png");
}
