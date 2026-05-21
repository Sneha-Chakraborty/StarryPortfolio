"""Recolor royal blue blazer to black while preserving shirt, tie, skin, background."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

SRC = Path(
    r"C:\Users\sneha\.cursor\projects\d-SnehaPortfolio\assets"
    r"\c__Users_sneha_AppData_Roaming_Cursor_User_workspaceStorage_ca7823af5bc724fe34a66b95d7cf847e_images"
    r"_My_Pic-f71cf84a-2871-4850-bf7c-f1f094c38c1a.png"
)
OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "profile.png"


def main() -> None:
    img = Image.open(SRC).convert("RGB")
    arr = np.array(img, dtype=np.float32)
    h, w = arr.shape[:2]
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]

    # White shirt
    white = (r > 185) & (g > 185) & (b > 185)

    # Skin tones
    skin = (r > 95) & (g > 60) & (b > 45) & (r > g) & (r > b) & (r - b < 90)

    # Gray tie (low saturation, mid brightness)
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    sat = (mx - mn) / (mx + 1e-6)
    gray = (sat < 0.18) & (mx > 80) & (mx < 210)

    # Royal blue blazer: strong blue channel, moderate green, low red
    blazer_blue = (
        (b > 95)
        & (b > r + 25)
        & (b > g + 8)
        & (r < 130)
        & (g < 200)
        & (sat > 0.22)
    )

    yy, xx = np.mgrid[0:h, 0:w]
    # Blazer covers shoulders & chest; exclude face
    region = (yy > h * 0.40) & (yy < h * 0.97) & (xx > w * 0.08) & (xx < w * 0.92)

    # Center shirt/tie column
    shirt_tie = (xx > w * 0.36) & (xx < w * 0.64) & (yy > h * 0.48) & (yy < h * 0.88)

    # Background cyan (right): more green relative to red
    bg_cyan = (xx > w * 0.72) & (g > r + 15) & (b > r + 20) & (yy < h * 0.55)

    # Background navy (left edge, very dark)
    bg_navy = (xx < w * 0.15) & (mx < 70)

    jacket = (
        blazer_blue
        & region
        & ~white
        & ~skin
        & ~gray
        & ~shirt_tie
        & ~bg_cyan
        & ~bg_navy
    )

    mask_img = Image.fromarray((jacket.astype(np.uint8) * 255))
    mask_img = mask_img.filter(ImageFilter.MaxFilter(5))
    mask_img = mask_img.filter(ImageFilter.GaussianBlur(3))
    mask = np.array(mask_img, dtype=np.float32) / 255.0

    lum = 0.299 * r + 0.587 * g + 0.114 * b
    lum_n = np.clip((lum - 30) / 120.0, 0, 1)

    # Rich black with fabric texture
    coat_r = 8 + lum_n * 35
    coat_g = 8 + lum_n * 35
    coat_b = 10 + lum_n * 40

    result = arr.copy()
    for c, coat in enumerate([coat_r, coat_g, coat_b]):
        result[..., c] = arr[..., c] * (1 - mask) + coat * mask

    OUT.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(np.clip(result, 0, 255).astype(np.uint8)).save(OUT, quality=95)
    print(f"Saved: {OUT}")


if __name__ == "__main__":
    main()
