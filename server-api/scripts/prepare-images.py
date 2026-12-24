"""
Eski projenin (HTTrack aynası) içindeki ürün fotoğraflarını tek tip hale getirir:
800x1000 (4:5), #f1f1f1 zemin, JPEG q80. Hoca, hedef sitenin ürün görsellerinin kullanılabileceğini belirtti
(eğitim amaçlı, yayımlanmayan proje). Yeni indirme YAPILMAZ; yalnızca eldeki dosyalar dönüştürülür.
Kullanım: python3 prepare-images.py <eski_proje/Coach> <cikti/public/images>
"""
import sys, json, os
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
S7 = os.path.join(src, "coach.scene7.com/is/image/Coach")
BK = os.path.join(src, "backend/public/media/products")
BG = (241, 241, 241)

# set id -> (renk adı, hex, dosyalar)
SETS = {
  # --- çantalar (backend/products) ---
  "brooklyn-26": ("Black", "#1b1b1b", [f"{BK}/brooklyn-shoulder-bag-26-cft34/{i}.jpg" for i in range(3)]),
  "brooklyn-28": ("Black", "#1b1b1b", [f"{BK}/brooklyn-shoulder-bag-28-cu068/{i}.jpg" for i in range(3)]),
  "brooklyn-39": ("Black", "#1b1b1b", [f"{BK}/brooklyn-shoulder-bag-39-cu044/{i}.jpg" for i in range(3)]),
  "chelsea-26": ("Black", "#1b1b1b", [f"{BK}/chelsea-shoulder-bag-26-cfr23/{i}.jpg" for i in range(3)]),
  "chelsea-30": ("Black", "#1b1b1b", [f"{BK}/chelsea-shoulder-bag-30-cds58/{i}.jpg" for i in range(3)]),
  "chelsea-chain": ("Black", "#1b1b1b", [f"{BK}/chelsea-shoulder-bag-30-with-chain-cds61/{i}.jpg" for i in range(3)]),
  "jet": ("Black", "#1b1b1b", [f"{BK}/jet-shoulder-bag-cam16/{i}.jpg" for i in range(3)]),
  "soft-jacquard": ("Signature Tan", "#b48a6a", [f"{BK}/soft-tabby-shoulder-bag-20-in-crystal-signature-jacquard-cfq99/{i}.jpg" for i in range(3)]),
  "chain-xbody": ("Black", "#1b1b1b", [f"{BK}/tabby-chain-crossbody-bag-19-cbf14/{i}.jpg" for i in range(3)]),
  "chain-xbody-quilt": ("Black", "#1b1b1b", [f"{BK}/tabby-chain-crossbody-bag-19-with-quilting-cbh23/{i}.jpg" for i in range(3)]),
  "tabby20-a": ("Black", "#1b1b1b", [f"{BK}/tabby-shoulder-bag-20-cm546/{i}.jpg" for i in range(3)]),
  "tabby20-b": ("Black", "#1b1b1b", [f"{BK}/tabby-shoulder-bag-20-cy201/{i}.jpg" for i in range(3)]),
  "tabby20-quilt": ("Black", "#1b1b1b", [f"{BK}/tabby-shoulder-bag-20-with-pillow-quilting-cp149/{i}.jpg" for i in range(3)]),
  "tabby26-black": ("Black", "#1b1b1b", [f"{BK}/tabby-shoulder-bag-26-ch857/{i}.jpg" for i in range(3)]),
  "tabby26-jacquard": ("Signature Tan", "#b48a6a", [f"{BK}/tabby-shoulder-bag-26-in-crystal-signature-jacquard-cdz34/{i}.jpg" for i in range(3)]),
  "tabby26-quilt": ("Black", "#1b1b1b", [f"{BK}/tabby-shoulder-bag-26-with-pillow-quilting-cp150/{i}.jpg" for i in range(3)]),
  # --- çantalar (scene7) ---
  "tabby26-chalk": ("Chalk", "#ece6da", [f"{S7}/ch857_b4ha_a0f449.jpg", f"{S7}/ch857_b4ha_a21f449.jpg", f"{S7}/ch857_b4ha_a3f449.jpg", f"{S7}/ch857_b4ha_a5f449.jpg"]),
  "tabby26-saddle": ("Saddle", "#8b5a2b", [f"{S7}/ch857_b4yu1_a01e26.jpg"]),
  "tabby-burgundy": ("Burgundy", "#6e1f2d", [f"{S7}/ccx04_b4mpl_a0f449.jpg"]),
  "tabby-denim": ("Denim", "#3d5a80", [f"{S7}/ccx32_b4ymw_a01e26.jpg"]),
  "tabby-cherry": ("Denim", "#3d5a80", [f"{S7}/cdz33_b4ei_a01e26.jpg"]),
  "tabby-chain-sig": ("Signature Brown", "#5a3a28", [f"{S7}/cfq96_b4z5d_a0490d.png", f"{S7}/cfq96_b4z5d_a04bd2.png", f"{S7}/cfq96_b4z5d_a01ad5.png"]),
  "hobo-burgundy": ("Burgundy", "#6e1f2d", [f"{S7}/ccu00_b4mpl_a0f449.jpg"]),
  "hobo-burgundy-2": ("Burgundy", "#6e1f2d", [f"{S7}/cfr18_b4mpl_a0f449.jpg"]),
  "hobo-black": ("Black", "#1b1b1b", [f"{S7}/cu068_b4bk_a0f449.jpg"]),
  "hobo-check": ("Chalk", "#ece6da", [f"{S7}/cu192_l77_a01e26.jpg"]),
  "shoulder-black": ("Black", "#1b1b1b", [f"{S7}/cfq81_b4bk_a0490d.png", f"{S7}/cfq81_b4bk_a04bd2.png", f"{S7}/cfq81_b4bk_a01ad5.png"]),
  "shoulder-suede": ("Saddle", "#8b5a2b", [f"{S7}/cfr34_b4to_a0490d.png", f"{S7}/cfr34_b4to_a04bd2.png", f"{S7}/cfr34_b4to_a01ad5.png"]),
  "chelsea-olive": ("Forest", "#4f5a2e", [f"{S7}/cds58_b4yth_a0f449.jpg"]),
  "xbody-suede": ("Saddle", "#8b5a2b", [f"{S7}/cfr73_tek_a0490d.png", f"{S7}/cfr73_tek_a04bd2.png", f"{S7}/cfr73_tek_a01ad5.png"]),
  "xbody-sig": ("Signature Tan", "#b48a6a", [f"{S7}/cem79_b4z38_a01e26.jpg"]),
  "tote-taupe": ("Taupe", "#8f8174", [f"{S7}/cal17_imv2r_a06896.jpg", f"{S7}/cal17_imv2r_a0fa80.jpg"]),
  "tote-black": ("Black", "#1b1b1b", [f"{S7}/ccx21_b4bk_a0f449.jpg"]),
  "bucket-shearling": ("Taupe", "#c9a77c", [f"{S7}/cfp34_imnat_a01e26.jpg"]),
  "satchel-suede": ("Saddle", "#5a3a28", [f"{S7}/cfn68_b4z5d_a01e26.jpg"]),
  "satchel-chalk": ("Chalk", "#ece6da", [f"{S7}/cfn69_lhchk_a0f449.jpg"]),
  "satchel-sig": ("Signature Tan", "#b48a6a", [f"{S7}/cv959_imxhe_a01e26.jpg"]),
  "frame-sig": ("Signature Tan", "#b48a6a", [f"{S7}/cce08_b4bar_a01e26.jpg"]),
  "backpack": ("Black", "#1b1b1b", [f"{S7}/cfr82_oy2_a01e26.jpg"]),
  # --- diğer ---
  "wallet-sig": ("Signature Tan", "#b48a6a", [f"{S7}/cx244_b4ms_a01e26.jpg"]),
  "sneaker": ("Chalk", "#ece6da", [f"{S7}/cde17_l77_a01e26.jpg"]),
  "boot-suede": ("Saddle", "#8b5a2b", [f"{S7}/cfy91_ced_a01e26.jpg"]),
  "sandal": ("Black", "#1b1b1b", [f"{S7}/cr866_blk_a06896.jpg", f"{S7}/cr866_blk_a0fa80.jpg"]),
  "dress-denim": ("Denim", "#3d5a80", [f"{S7}/cdh82_mbl_a01e26.jpg"]),
  "tee-brown": ("Saddle", "#7a4f33", [f"{S7}/cdw13_brn_a01e26.jpg"]),
  "jacket-denim-w": ("Denim", "#3d5a80", [f"{S7}/ccy91_xsg_a01e26.jpg"]),
  "jacket-denim-w2": ("Denim", "#3d5a80", [f"{S7}/cfb44_z7q_a01e26.jpg"]),
  "jacket-leather": ("Saddle", "#5a3a28", [f"{S7}/cdh71_myb_a01e26.jpg"]),
  "jacket-denim-m": ("Denim", "#3d5a80", [f"{S7}/cer04_z7v_a01e26.jpg"]),
  "jacket-suede-m": ("Saddle", "#6b4630", [f"{S7}/cgh10_dbr_a01e26.jpg"]),
  "jacket-quilt-m": ("Forest", "#4f5a2e", [f"{S7}/cy556_mgr_a01e26.jpg"]),
  "charm-moon": ("Gold", "#c9a14a", [f"{S7}/cds55_a31_a01e26.jpg"]),
  "hood-red": ("Red", "#b3121d", [f"{S7}/cfz70_pop_a01e26.jpg"]),
  "fragrance-blue": ("Blue", "#22446b", [f"{S7}/b1088_l38_a01e26.jpg"]),
  "fragrance-pink": ("Blush", "#e3b7b0", [f"{S7}/c5198_l38_a01e26.jpg"]),
  "fragrance-red": ("Red", "#b3121d", [f"{S7}/cl875_l38_a01e26.jpg"]),
}
BANNERS = {"model-1": f"{S7}/ch857_b4ha_a92f449.jpg", "model-2": f"{S7}/ch857_b4ha_a61f449.jpg"}

def fit(path, w=800, h=1000):
    im = Image.open(path)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); bg = Image.new("RGBA", im.size, BG + (255,)); bg.alpha_composite(im); im = bg
    im = im.convert("RGB")
    # saf beyaz zemini (PNG'ler) diğer fotoğraflarla aynı griye çek
    px = im.load(); W, H = im.size
    for y in range(H):
        for x in range(W):
            r, g, b = px[x, y]
            if r > 250 and g > 250 and b > 250: px[x, y] = BG
    im.thumbnail((w, h), Image.LANCZOS)
    canvas = Image.new("RGB", (w, h), BG)
    canvas.paste(im, ((w - im.width) // 2, (h - im.height) // 2))
    return canvas

manifest = {}
for sid, (cname, hexv, files) in SETS.items():
    urls = []
    for i, f in enumerate(files):
        fit(f).save(f"{out}/products/{sid}-{i}.jpg", quality=80, optimize=False, progressive=True)
        urls.append(f"/images/products/{sid}-{i}.jpg")
    manifest[sid] = {"colorName": cname, "colorHex": hexv, "images": urls}
for bid, f in BANNERS.items():
    fit(f, 800, 1000).save(f"{out}/banners/{bid}.jpg", quality=82, progressive=True)
json.dump(manifest, open(os.path.join(os.path.dirname(__file__), "..", "data", "image-sets.json"), "w"), indent=1)
print(len(manifest), "sets")
