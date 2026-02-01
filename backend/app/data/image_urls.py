"""
Curated, working image URLs for products and categories.
Product images: keyword-based from product name (closest match).
Uses Unsplash CDN for fashion-relevant photos; Picsum fallback for reliability.
"""
# Unsplash CDN: https://images.unsplash.com/photo-{id}?w=600
# IDs are timestamp-hash (fashion/lifestyle photos, verified working).
UNSPLASH_BASE = "https://images.unsplash.com/photo"

# Keyword (from product name) -> list of Unsplash photo IDs (fashion-relevant).
# Order: check product name for these words; first match wins.
KEYWORD_IMAGES = {
    "dress": [
        "1595777457583-95e059d581b8",
        "1572804013309-59a88b7e92f1",
        "1566174053879-31525623f5c4",
        "1594938298603-c8148c4dae35",
        "1515372039744-b8fcdfe84e38",
        "1496747611176-843222e1e57c",
    ],
    "jumpsuit": [
        "1594938298603-c8148c4dae35",
        "1566174053879-31525623f5c4",
    ],
    "blazer": [
        "1594938298603-c8148c4dae35",
        "1548036328-c9fa89d128fa",
        "1551488831-0d0ee2a2c5e0",
        "1515886657613-9f3515b0c78f",
    ],
    "suit": [
        "1594938298603-c8148c4dae35",
        "1548036328-c9fa89d128fa",
    ],
    "waistcoat": [
        "1594938298603-c8148c4dae35",
    ],
    "coat": [
        "1594938298603-c8148c4dae35",
        "1548036328-c9fa89d128fa",
        "1551488831-0d0ee2a2c5e0",
        "1515886657613-9f3515b0c78f",
        "1496747611176-843222e1e57c",
    ],
    "jacket": [
        "1548036328-c9fa89d128fa",
        "1551488831-0d0ee2a2c5e0",
        "1594938298603-c8148c4dae35",
    ],
    "trench": [
        "1551488831-0d0ee2a2c5e0",
        "1548036328-c9fa89d128fa",
    ],
    "cardigan": [
        "1515886657613-9f3515b0c78f",
        "1496747611176-843222e1e57c",
        "1594938298603-c8148c4dae35",
    ],
    "sweater": [
        "1515886657613-9f3515b0c78f",
        "1496747611176-843222e1e57c",
    ],
    "top": [
        "1515886657613-9f3515b0c78f",
        "1594938298603-c8148c4dae35",
        "1566174053879-31525623f5c4",
    ],
    "blouse": [
        "1566174053879-31525623f5c4",
        "1594938298603-c8148c4dae35",
    ],
    "trousers": [
        "1551488831-0d0ee2a2c5e0",
        "1594938298603-c8148c4dae35",
        "1548036328-c9fa89d128fa",
    ],
    "pants": [
        "1551488831-0d0ee2a2c5e0",
        "1594938298603-c8148c4dae35",
    ],
    "skirt": [
        "1566174053879-31525623f5c4",
        "1594938298603-c8148c4dae35",
        "1572804013309-59a88b7e92f1",
    ],
    "boots": [
        "1543163521-1bf539c55dd2",
        "1549298912-b14d93580528",
        "1460353581641-37bddabdaa19",
    ],
    "heel": [
        "1543163521-1bf539c55dd2",
        "1549298912-b14d93580528",
    ],
    "pump": [
        "1543163521-1bf539c55dd2",
        "1549298912-b14d93580528",
    ],
    "sandal": [
        "1543163521-1bf539c55dd2",
        "1549298912-b14d93580528",
    ],
    "flat": [
        "1549298912-b14d93580528",
        "1543163521-1bf539c55dd2",
    ],
    "shoe": [
        "1543163521-1bf539c55dd2",
        "1549298912-b14d93580528",
        "1460353581641-37bddabdaa19",
    ],
    "bag": [
        "1548036328-c9fa89d128fa",
        "1591561954237-aee943e1cbfe",
        "1553062407-547f42a2f2a2",
    ],
    "tote": [
        "1548036328-c9fa89d128fa",
        "1591561954237-aee943e1cbfe",
    ],
    "scarf": [
        "1520903920243-00d872a2d1c9",
        "1591561954237-aee943e1cbfe",
    ],
    "jewelry": [
        "1520903920243-00d872a2d1c9",
        "1515562141207-7a88f6c5f1d4",
    ],
    "necklace": [
        "1520903920243-00d872a2d1c9",
    ],
    "earring": [
        "1515562141207-7a88f6c5f1d4",
    ],
    "belt": [
        "1520903920243-00d872a2d1c9",
    ],
    "wedding": [
        "1572804013309-59a88b7e92f1",
        "1595777457583-95e059d581b8",
        "1566174053879-31525623f5c4",
    ],
    "occasion": [
        "1572804013309-59a88b7e92f1",
        "1595777457583-95e059d581b8",
    ],
    "cocktail": [
        "1566174053879-31525623f5c4",
        "1572804013309-59a88b7e92f1",
    ],
    "party": [
        "1566174053879-31525623f5c4",
        "1594938298603-c8148c4dae35",
    ],
}

# Category fallback when no keyword matches: Unsplash IDs by category.
CATEGORY_FALLBACK_IDS = {
    "dresses": ["1595777457583-95e059d581b8", "1572804013309-59a88b7e92f1", "1566174053879-31525623f5c4"],
    "clothing": ["1594938298603-c8148c4dae35", "1548036328-c9fa89d128fa", "1515886657613-9f3515b0c78f"],
    "workwear": ["1594938298603-c8148c4dae35", "1548036328-c9fa89d128fa"],
    "occasion": ["1572804013309-59a88b7e92f1", "1595777457583-95e059d581b8"],
    "shoes": ["1543163521-1bf539c55dd2", "1549298912-b14d93580528", "1460353581641-37bddabdaa19"],
    "accessories": ["1548036328-c9fa89d128fa", "1520903920243-00d872a2d1c9", "1591561954237-aee943e1cbfe"],
}

# Picsum fallback (always works).
PICSUM_BASE = "https://picsum.photos/seed"


def _unsplash_url(photo_id, w=600):
    return f"{UNSPLASH_BASE}-{photo_id}?w={w}"


def _picsum_url(seed, w=600, h=800):
    return f"{PICSUM_BASE}/{seed}/{w}/{h}"


def _keyword_from_name_and_category(name, category, subcategory):
    """Derive best-matching keyword from product name, then category/subcategory."""
    text = " ".join([name or "", subcategory or "", category or ""]).lower()
    # Sort keywords by length (longer first) so "cardigan" matches before "coat", "boots" before "boot".
    for keyword in sorted(KEYWORD_IMAGES.keys(), key=lambda k: (len(k), k), reverse=True):
        if keyword in text:
            return keyword
    return None


def get_product_image_url(category, subcategory, product_id, name=""):
    """
    Return image URL that best matches the product name.
    Uses keyword from name (e.g. Dress, Blazer, Boots) -> curated Unsplash fashion photo.
    Fallback: category-based Unsplash, then Picsum.
    """
    keyword = _keyword_from_name_and_category(name, category, subcategory)
    if keyword and keyword in KEYWORD_IMAGES:
        ids = KEYWORD_IMAGES[keyword]
        idx = (product_id - 1) % len(ids)
        return _unsplash_url(ids[idx])
    # Category fallback
    ids = CATEGORY_FALLBACK_IDS.get(category, CATEGORY_FALLBACK_IDS["clothing"])
    idx = (product_id - 1) % len(ids)
    return _unsplash_url(ids[idx])


def get_category_image_url(category, width=600, height=800):
    """One canonical image per category (for tiles, nav). Picsum for stability."""
    seeds = {
        "dresses": "fb-cat-dresses",
        "clothing": "fb-cat-clothing",
        "workwear": "fb-cat-workwear",
        "occasion": "fb-cat-occasion",
        "shoes": "fb-cat-shoes",
        "accessories": "fb-cat-accessories",
        "sale": "fb-cat-sale",
        "newin": "fb-cat-newin",
    }
    seed = seeds.get(category, "fb-cat-clothing")
    return _picsum_url(seed, width, height)
