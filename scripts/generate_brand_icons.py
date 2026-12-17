import math
import os
from PIL import Image, ImageDraw, ImageFont


def render_master_icon(size=2048, solid_bg=False):
    # Render at 2x scale then downsample for ultra-crisp anti-aliased edges
    ss = size * 2
    bg_color = (4, 9, 20, 255) if solid_bg else (0, 0, 0, 0)
    img = Image.new("RGBA", (ss, ss), bg_color)
    draw = ImageDraw.Draw(img, "RGBA")

    cx, cy = ss / 2.0, ss / 2.0

    # 1. Dark circular badge container (#040914)
    r_badge = ss * 0.49
    draw.ellipse(
        [cx - r_badge, cy - r_badge, cx + r_badge, cy + r_badge],
        fill=(4, 9, 20, 255),
    )

    # 2. Outer mechanical gear teeth (12 rounded pill segments matching logo.svg)
    r_gear = ss * 0.42
    half_stroke = ss * 0.034
    num_teeth = 12
    tooth_angle_span = (2 * math.pi) / num_teeth

    for i in range(num_teeth):
        start_rad = i * tooth_angle_span
        tooth_rad = tooth_angle_span * 0.56
        end_rad = start_rad + tooth_rad

        # Draw smooth arc polygon with rounded caps
        steps = 24
        outer_pts = []
        inner_pts = []
        for s in range(steps + 1):
            a = start_rad + (end_rad - start_rad) * (s / steps)
            outer_pts.append((cx + (r_gear + half_stroke) * math.cos(a), cy + (r_gear + half_stroke) * math.sin(a)))
            inner_pts.insert(0, (cx + (r_gear - half_stroke) * math.cos(a), cy + (r_gear - half_stroke) * math.sin(a)))

        # Diagonal gradient from top-left (#38bdf8) to bottom-right (#1e40af)
        mid_a = (start_rad + end_rad) / 2.0
        diag_t = (math.cos(mid_a - math.pi / 4.0) + 1.0) / 2.0  # 1 at top-left, 0 at bottom-right
        diag_t = 1.0 - diag_t
        r_col = int(56 * (1 - diag_t) + 30 * diag_t)
        g_col = int(189 * (1 - diag_t) + 64 * diag_t)
        b_col = int(248 * (1 - diag_t) + 175 * diag_t)
        color = (r_col, g_col, b_col, 255)

        draw.polygon(outer_pts + inner_pts, fill=color)
        # Rounded endcaps
        for cap_a in (start_rad, end_rad):
            cap_x = cx + r_gear * math.cos(cap_a)
            cap_y = cy + r_gear * math.sin(cap_a)
            draw.ellipse(
                [cap_x - half_stroke, cap_y - half_stroke, cap_x + half_stroke, cap_y + half_stroke],
                fill=color,
            )

    # 3. Inner structural ring (r=0.335, clean gap from teeth and white core ring)
    r_inner_ring = ss * 0.338
    stroke_inner = max(2, int(ss * 0.026))
    draw.ellipse(
        [cx - r_inner_ring, cy - r_inner_ring, cx + r_inner_ring, cy + r_inner_ring],
        outline=(56, 189, 248, 225),
        width=stroke_inner,
    )

    # 4. Core circular emblem (r=0.26, fill=#040914, crisp white border)
    r_center = ss * 0.26
    stroke_center = max(2, int(ss * 0.028))
    draw.ellipse(
        [cx - r_center, cy - r_center, cx + r_center, cy + r_center],
        fill=(4, 9, 20, 255),
        outline=(255, 255, 255, 255),
        width=stroke_center,
    )

    # 5. Dashed cyan accent ring (r=0.20)
    r_accent = ss * 0.205
    accent_width = max(2, int(ss * 0.011))
    num_dashes = 20
    dash_span = (2 * math.pi) / num_dashes
    for i in range(num_dashes):
        a0 = i * dash_span
        a1 = a0 + dash_span * 0.52
        draw.arc(
            [cx - r_accent, cy - r_accent, cx + r_accent, cy + r_accent],
            start=math.degrees(a0),
            end=math.degrees(a1),
            fill=(56, 189, 248, 125),
            width=accent_width,
        )

    # 6. Bold centered "KS" monogram
    font_size = int(ss * 0.275)
    font_path = "C:/Windows/Fonts/segoeuib.ttf"
    if not os.path.exists(font_path):
        font_path = "C:/Windows/Fonts/arialbd.ttf"

    font = ImageFont.truetype(font_path, font_size)
    text = "KS"
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]

    tx = cx - tw / 2.0 - bbox[0]
    ty = cy - th / 2.0 - bbox[1]
    draw.text((tx, ty), text, font=font, fill=(255, 255, 255, 255))

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main():
    print("Rendering master 2048x2048 brand emblem...")
    master = render_master_icon(2048, solid_bg=False)
    master_solid = render_master_icon(2048, solid_bg=True)

    base_dirs = [
        os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "client", "public")),
        os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "client", "dist")),
        os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "whatsapp-crm-frontend", "public")),
    ]

    transparent_sizes = {
        "logo.png": 512,
        "logo-512x512.png": 512,
        "logo_transparent.png": 512,
        "favicon-192x192.png": 192,
        "favicon-96x96.png": 96,
        "favicon-48x48.png": 48,
        "favicon.png": 192,
    }

    svg_content = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
  <defs>
    <linearGradient id="blueGear" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#1e40af" />
    </linearGradient>
  </defs>
  <circle cx="50" cy="50" r="49" fill="#040914" />
  <circle cx="50" cy="50" r="42" fill="none" stroke="url(#blueGear)" stroke-width="7" stroke-dasharray="14 9" stroke-linecap="round" />
  <circle cx="50" cy="50" r="35" fill="none" stroke="url(#blueGear)" stroke-width="3" opacity="0.9" />
  <circle cx="50" cy="50" r="26" fill="#040914" stroke="#ffffff" stroke-width="3" />
  <circle cx="50" cy="50" r="20" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 3" opacity="0.5" />
  <text x="50" y="60.5" font-family="Segoe UI, Arial, sans-serif" font-weight="900" font-size="28" fill="#ffffff" text-anchor="middle" letter-spacing="1">KS</text>
</svg>"""

    for bdir in base_dirs:
        if not os.path.exists(bdir):
            continue

        with open(os.path.join(bdir, "favicon.svg"), "w", encoding="utf-8") as f:
            f.write(svg_content)
        with open(os.path.join(bdir, "logo.svg"), "w", encoding="utf-8") as f:
            f.write(svg_content)

        for filename, sz in transparent_sizes.items():
            resized = master.resize((sz, sz), Image.Resampling.LANCZOS)
            resized.save(os.path.join(bdir, filename), "PNG", optimize=True)
            print(f"Saved {filename} ({sz}x{sz}) to {bdir}")

        # Apple touch icon uses solid dark background so iOS doesn't render black fringes
        apple_icon = master_solid.resize((180, 180), Image.Resampling.LANCZOS)
        apple_icon.save(os.path.join(bdir, "apple-touch-icon.png"), "PNG", optimize=True)
        print(f"Saved apple-touch-icon.png (180x180) to {bdir}")

        ico_48 = master.resize((48, 48), Image.Resampling.LANCZOS)
        ico_path = os.path.join(bdir, "favicon.ico")
        ico_48.save(ico_path, format="ICO", sizes=[(48, 48), (32, 32), (16, 16)])
        print(f"Saved multi-resolution favicon.ico to {bdir}")

    print("Brand icons generation complete!")


if __name__ == "__main__":
    main()
