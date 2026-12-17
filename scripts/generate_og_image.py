import os
from PIL import Image, ImageDraw, ImageFont


def create_og_banner():
    W, H = 1200, 630
    banner = Image.new("RGBA", (W, H), (4, 9, 20, 255))
    draw = ImageDraw.Draw(banner, "RGBA")

    # 1. Background gradient
    for y in range(H):
        t = y / float(H)
        r = int(4 * (1 - t) + 8 * t)
        g = int(9 * (1 - t) + 20 * t)
        b = int(20 * (1 - t) + 44 * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Glow overlay layer
    glow_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow_layer, "RGBA")

    # Cyan radial glow behind the logo
    cx_glow, cy_glow = 240, 315
    for rad in range(340, 0, -6):
        alpha = int(52 * (1.0 - rad / 340.0))
        glow_draw.ellipse(
            [cx_glow - rad, cy_glow - rad, cx_glow + rad, cy_glow + rad],
            fill=(56, 189, 248, alpha),
        )
    # Warm gold glow in top right
    for rad in range(260, 0, -8):
        alpha = int(34 * (1.0 - rad / 260.0))
        glow_draw.ellipse(
            [1050 - rad, 110 - rad, 1050 + rad, 110 + rad],
            fill=(245, 158, 11, alpha),
        )

    banner = Image.alpha_composite(banner, glow_layer)

    # Subtle decorative grid layer (properly alpha-composited)
    grid_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    grid_draw = ImageDraw.Draw(grid_layer, "RGBA")
    for gx in range(0, W, 60):
        grid_draw.line([(gx, 0), (gx, H)], fill=(148, 163, 184, 18), width=1)
    for gy in range(0, H, 60):
        grid_draw.line([(0, gy), (W, gy)], fill=(148, 163, 184, 18), width=1)
    banner = Image.alpha_composite(banner, grid_layer)

    draw = ImageDraw.Draw(banner, "RGBA")

    # Outer accent border
    draw.rectangle([12, 12, W - 12, H - 12], outline=(56, 189, 248, 70), width=2)
    draw.rectangle([18, 18, W - 18, H - 18], outline=(245, 158, 11, 45), width=1)

    # 2. Render transparent KS Emblem Logo
    logo_path = os.path.join(os.path.dirname(__file__), "..", "client", "public", "logo_transparent.png")
    if os.path.exists(logo_path):
        logo_img = Image.open(logo_path).convert("RGBA")
    else:
        from generate_brand_icons import render_master_icon
        logo_img = render_master_icon(size=512, solid_bg=False)

    logo_size = 310
    logo_resized = logo_img.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
    logo_x = 80
    logo_y = (H - logo_size) // 2
    banner.paste(logo_resized, (logo_x, logo_y), logo_resized)

    # 3. Typography
    font_dir = os.path.join(os.environ.get("WINDIR", "C:\\Windows"), "Fonts")

    def get_font(font_name, size):
        try:
            return ImageFont.truetype(os.path.join(font_dir, font_name), size)
        except Exception:
            return ImageFont.load_default()

    font_badge = get_font("segoeuib.ttf", 19)
    font_title = get_font("segoeuib.ttf", 46)
    font_subtitle = get_font("segoeuib.ttf", 28)
    font_creds = get_font("segoeui.ttf", 23)
    font_pills = get_font("segoeuib.ttf", 18)
    font_footer = get_font("segoeuib.ttf", 20)

    text_x = 440

    # A. Top Category Badge Capsule
    badge_text = "GOVT. REGISTERED VALUER  |  CHARTERED ENGINEER (IEI)"
    bbox = draw.textbbox((0, 0), badge_text, font=font_badge)
    bw = bbox[2] - bbox[0]
    bh = bbox[3] - bbox[1]

    badge_pad_x, badge_pad_y = 18, 8
    badge_rect = [text_x, 96, text_x + bw + (badge_pad_x * 2), 96 + bh + (badge_pad_y * 2)]
    draw.rounded_rectangle(
        badge_rect,
        radius=8,
        fill=(15, 30, 60, 230),
        outline=(56, 189, 248, 170),
        width=1,
    )
    draw.text(
        (text_x + badge_pad_x, 96 + badge_pad_y - 2),
        badge_text,
        fill=(56, 189, 248, 255),
        font=font_badge,
    )

    # B. Main Brand Title
    title_y = 158
    draw.text((text_x, title_y), "KS CHARTERED ENGINEERS", fill=(255, 255, 255, 255), font=font_title)

    # C. Secondary Brand Name (Gold)
    sub_y = title_y + 58
    draw.text((text_x, sub_y), "Valuers & Technical Services", fill=(245, 158, 11, 255), font=font_subtitle)

    # D. Founder & Academic Credential (Er. KS)
    cred_y = sub_y + 48
    draw.text(
        (text_x, cred_y),
        "Er. KS  •  IIT Roorkee Alumnus (B.Tech)  •  CEng (India) MIE",
        fill=(226, 232, 240, 255),
        font=font_creds,
    )

    # E. Services Tags Pills
    pills = [
        "Plant & Machinery Valuation",
        "Bank Loan & Capital Gains",
        "DGFT & Customs CE Cert.",
        "CEIG Solar Drawing Approvals",
    ]

    pill_y = cred_y + 52
    curr_x = text_x
    for pill in pills[:2]:
        pbbox = draw.textbbox((0, 0), pill, font=font_pills)
        pw = pbbox[2] - pbbox[0]
        ph = pbbox[3] - pbbox[1]
        prect = [curr_x, pill_y, curr_x + pw + 24, pill_y + ph + 16]
        draw.rounded_rectangle(prect, radius=7, fill=(15, 23, 42, 235), outline=(56, 189, 248, 120), width=1)
        draw.text((curr_x + 12, pill_y + 5), pill, fill=(226, 232, 240, 255), font=font_pills)
        curr_x += pw + 38

    pill_y_2 = pill_y + 46
    curr_x = text_x
    for pill in pills[2:]:
        pbbox = draw.textbbox((0, 0), pill, font=font_pills)
        pw = pbbox[2] - pbbox[0]
        ph = pbbox[3] - pbbox[1]
        prect = [curr_x, pill_y_2, curr_x + pw + 24, pill_y_2 + ph + 16]
        draw.rounded_rectangle(prect, radius=7, fill=(15, 23, 42, 235), outline=(56, 189, 248, 120), width=1)
        draw.text((curr_x + 12, pill_y_2 + 5), pill, fill=(226, 232, 240, 255), font=font_pills)
        curr_x += pw + 38

    # F. Bottom Verified Bar (clean typography, zero tofu emojis)
    bar_y = H - 86
    draw.line([(text_x, bar_y), (W - 55, bar_y)], fill=(56, 189, 248, 80), width=1)

    footer_text = "Jaipur, Rajasthan (302019)   |   Pan-India Services   |   +91 91586 58885"
    draw.text((text_x, bar_y + 18), footer_text, fill=(203, 213, 225, 255), font=font_footer)

    final_banner = banner.convert("RGB")

    target_paths = [
        os.path.join(os.path.dirname(__file__), "..", "client", "public", "og-image.png"),
        os.path.join(os.path.dirname(__file__), "..", "client", "public", "og-image-ks.png"),
        os.path.join(os.path.dirname(__file__), "..", "client", "dist", "og-image.png"),
        os.path.join(os.path.dirname(__file__), "..", "client", "dist", "og-image-ks.png"),
    ]

    for p in target_paths:
        os.makedirs(os.path.dirname(p), exist_ok=True)
        final_banner.save(p, "PNG", optimize=True)
        print(f"Generated: {p} ({W}x{H})")


if __name__ == "__main__":
    create_og_banner()
