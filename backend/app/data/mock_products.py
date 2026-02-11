"""
Mock product data: 62 curated products with realistic names, prices, likes, reviews.
Categories: dresses, clothing, workwear, occasion, shoes, accessories.
Data is deterministic (seeded) so it stays consistent across restarts.
"""
import random
from app.data.image_urls import get_product_image_url

# Seed for reproducibility – same products every time the server starts.
random.seed(42)

# ---------------------------------------------------------------------------
# Categories & subcategories
# ---------------------------------------------------------------------------
CATEGORIES = [
    "dresses", "clothing", "workwear", "occasion", "shoes", "accessories",
]

SUBCATEGORIES = {
    "dresses": ["midi", "maxi", "occasion", "day", "work"],
    "clothing": ["coats", "jackets", "cardigans", "tops", "trousers", "skirts"],
    "workwear": ["suits", "blazers", "trousers", "tops"],
    "occasion": ["wedding-guest", "cocktail", "party"],
    "shoes": ["boots", "heels", "flats", "sandals"],
    "accessories": ["bags", "scarves", "jewelry", "belts"],
}

# ---------------------------------------------------------------------------
# Sizes & colours
# ---------------------------------------------------------------------------
SIZES_BY_CATEGORY = {
    "dresses": ["XS", "S", "M", "L", "XL"],
    "clothing": ["XS", "S", "M", "L", "XL"],
    "workwear": ["XS", "S", "M", "L", "XL"],
    "occasion": ["XS", "S", "M", "L", "XL"],
    "shoes": ["36", "37", "38", "39", "40", "41"],
    "accessories": ["One Size"],
}

ALL_COLORS = [
    {"name": "Black", "hex": "#1a1a1a"},
    {"name": "Navy", "hex": "#1b2a4a"},
    {"name": "Ivory", "hex": "#f5f0e8"},
    {"name": "Blush", "hex": "#e8c4b8"},
    {"name": "Camel", "hex": "#c5a87f"},
    {"name": "Burgundy", "hex": "#6b2d3e"},
    {"name": "Forest Green", "hex": "#2d5a3d"},
    {"name": "Slate Blue", "hex": "#6b8ba4"},
    {"name": "Charcoal", "hex": "#4a4a4a"},
    {"name": "Rose", "hex": "#d4848c"},
]


def _get_colors(product_id):
    """Deterministic colour selection based on product id."""
    pid = int(product_id) if str(product_id).isdigit() else 1
    count = 2 + (pid % 3)  # 2, 3, or 4 colours
    start = pid % len(ALL_COLORS)
    return [ALL_COLORS[(start + i) % len(ALL_COLORS)] for i in range(count)]


def _slug(name):
    return name.lower().replace(" ", "-").replace("'", "").replace("&", "and")


# ---------------------------------------------------------------------------
# Curated product catalogue – realistic names per category & subcategory
# ---------------------------------------------------------------------------
PRODUCT_CATALOGUE = {
    "dresses": [
        ("Marciella Silk Midi Dress", "midi", "A fluid silk midi dress with a flattering bias cut. Perfect for day-to-night dressing."),
        ("Viviana Floral Maxi Dress", "maxi", "Flowing maxi silhouette in a hand-painted floral print. Effortlessly elegant."),
        ("Ariel Wrap Dress", "midi", "Our bestselling wrap dress in a soft jersey fabric. Universally flattering."),
        ("Piper Linen Shirt Dress", "day", "Relaxed linen shirt dress with a detachable belt. A warm-weather essential."),
        ("Angelica Pleated Midi Dress", "midi", "Beautifully pleated midi dress with a metallic sheen. Occasion-ready."),
        ("Deborah Knit Bodycon Dress", "day", "Sleek knitted dress that skims the body. Modern minimalism at its best."),
        ("Brigitta Tiered Maxi Dress", "maxi", "Romantic tiered maxi dress in lightweight cotton voile. Summer dressing perfected."),
        ("Celeste A-Line Dress", "work", "Structured A-line dress in ponte fabric. Polished enough for the office."),
        ("Eloise Ruched Dress", "occasion", "Figure-flattering ruched detail in a luxe crepe. Your new go-to for events."),
        ("Seraphina Column Dress", "occasion", "Clean-lined column dress in double-faced crepe. Understated sophistication."),
        ("Florence Button-Front Dress", "day", "Charming button-front dress with a classic fit-and-flare shape."),
        ("Margaux Satin Slip Dress", "occasion", "Lustrous satin slip dress that transitions from day to cocktail hour."),
    ],
    "clothing": [
        ("Classic Wool Coat", "coats", "Timeless wool-blend coat with a double-breasted front. A wardrobe investment."),
        ("Structured Trench Coat", "coats", "The quintessential trench coat in water-resistant cotton. British heritage meets modern tailoring."),
        ("Cashmere Relaxed Cardigan", "cardigans", "Ultra-soft cashmere cardigan in a relaxed fit. Luxury for everyday."),
        ("Tailored Wool Blazer", "jackets", "Impeccably tailored blazer in Italian wool. Sharp and versatile."),
        ("Silk Blouse", "tops", "Effortless silk blouse with a soft drape. A desk-to-dinner staple."),
        ("Wide Leg Trousers", "trousers", "Flowing wide-leg trousers in a crepe fabric. Flattering and comfortable."),
        ("Merino V-Neck Sweater", "cardigans", "Lightweight merino wool sweater. Layer it under a blazer or wear on its own."),
        ("Linen Cropped Jacket", "jackets", "Relaxed linen jacket with cropped proportions. Perfect for spring layering."),
        ("Pleated Midi Skirt", "skirts", "Elegant pleated midi skirt that moves beautifully. Pair with knits or blouses."),
        ("Ponte Slim Trousers", "trousers", "Pull-on slim trousers in stretch ponte. All-day comfort, polished look."),
        ("Cotton Striped Top", "tops", "Classic Breton-stripe top in organic cotton. Casual elegance at its finest."),
    ],
    "workwear": [
        ("Pinstripe Suit Blazer", "blazers", "Razor-sharp pinstripe blazer with a nipped waist. Boardroom confidence."),
        ("Tailored Suit Trousers", "trousers", "Matching suit trousers with a clean, straight leg. Impeccable tailoring."),
        ("Wool Waistcoat", "suits", "Sleek fitted waistcoat in fine wool. Layer under blazers or wear solo."),
        ("Structured Pencil Skirt", "suits", "Classic pencil skirt in stretch suiting fabric. A power-dressing essential."),
        ("Silk Work Blouse", "tops", "Polished silk blouse with a concealed button placket. Refined and professional."),
        ("Double-Breasted Blazer", "blazers", "Statement double-breasted blazer in a rich textured weave."),
        ("Cropped Wide-Leg Trouser", "trousers", "Modern cropped trouser with a wide leg. A fresh take on office style."),
        ("Collarless Jacket", "blazers", "Sleek collarless jacket in bouclé tweed. Chanel-inspired elegance."),
        ("Belted Shirt Dress", "suits", "Crisp cotton shirt dress with a leather belt. Power dressing made easy."),
        ("Ponte Shift Dress", "tops", "Streamlined shift dress in stretch ponte. From meetings to after-work drinks."),
    ],
    "occasion": [
        ("Embellished Cocktail Dress", "cocktail", "Show-stopping cocktail dress with intricate beadwork. Designed to dazzle."),
        ("Draped One-Shoulder Gown", "party", "Sculptural one-shoulder gown in fluid jersey. Red-carpet ready."),
        ("Floral Wedding Guest Dress", "wedding-guest", "Romantic floral print dress perfect for spring and summer weddings."),
        ("Sequin Midi Dress", "party", "All-over sequin midi dress with a slim silhouette. Turn every head."),
        ("Lace Fit-and-Flare Dress", "wedding-guest", "Delicate lace dress with a nipped waist and full skirt. Utterly feminine."),
        ("Velvet Wrap Dress", "cocktail", "Luxurious velvet wrap dress in a jewel tone. Winter occasion perfection."),
        ("Cape-Sleeve Jumpsuit", "party", "Architectural cape-sleeve jumpsuit that makes a statement. Bold and modern."),
        ("Satin Column Gown", "cocktail", "Floor-length satin column gown with a subtle train. Black-tie elegance."),
        ("Printed Midi for Weddings", "wedding-guest", "Eye-catching printed midi dress designed for wedding guest dressing."),
        ("Feather-Trim Mini Dress", "party", "Playful feather-trimmed mini dress. For the nights that call for something special."),
    ],
    "shoes": [
        ("Leather Ankle Boots", "boots", "Classic leather ankle boots with a comfortable block heel. Season after season."),
        ("Suede Knee-High Boots", "boots", "Luxurious suede boots that sit just below the knee. A winter staple."),
        ("Patent Court Heels", "heels", "Sleek patent leather court shoes with a stiletto heel. Timelessly chic."),
        ("Block Heel Pumps", "heels", "Elegant pumps with a sturdy block heel. Comfort meets sophistication."),
        ("Leather Ballet Flats", "flats", "Soft leather ballet flats with a cushioned insole. Walk-all-day comfort."),
        ("Pointed Toe Flats", "flats", "Sharp pointed-toe flats in a buttery leather. Polished casual style."),
        ("Strappy Sandals", "sandals", "Delicate strappy sandals with a kitten heel. Summer evening dressing."),
        ("Espadrille Wedge Sandals", "sandals", "Rope-soled espadrille wedges in canvas. Holiday-ready."),
        ("Chelsea Boots", "boots", "Iconic Chelsea boots in smooth leather with elastic side panels."),
        ("Slingback Heels", "heels", "Sophisticated slingback heels with a midi heel height. All-day elegance."),
    ],
    "accessories": [
        ("Leather Tote Bag", "bags", "Spacious leather tote bag with an internal zip pocket. Your everyday companion."),
        ("Crossbody Saddle Bag", "bags", "Compact crossbody bag in pebbled leather. Hands-free and stylish."),
        ("Cashmere Scarf", "scarves", "Luxuriously soft cashmere scarf in a generous size. The perfect finishing touch."),
        ("Silk Print Scarf", "scarves", "Vibrant silk scarf with an exclusive Fiona Burlington print. Tie it, drape it, style it."),
        ("Gold Chain Necklace", "jewelry", "Delicate gold-plated chain necklace. Layer it or wear alone for minimal elegance."),
        ("Pearl Drop Earrings", "jewelry", "Classic pearl drop earrings with a modern twist. Timeless and versatile."),
        ("Leather Waist Belt", "belts", "Slim leather waist belt with a polished gold buckle. Define your silhouette."),
        ("Structured Clutch Bag", "bags", "Hard-cased clutch bag in metallic leather. Evening essentials only."),
        ("Statement Cuff Bracelet", "jewelry", "Bold gold-tone cuff bracelet. One piece, maximum impact."),
        ("Wool Fedora Hat", "scarves", "Structured wool fedora hat. Elevate any outfit with this finishing piece."),
    ],
}

# ---------------------------------------------------------------------------
# Price ranges per category (more realistic)
# ---------------------------------------------------------------------------
PRICE_RANGES = {
    "dresses": (89, 249),
    "clothing": (65, 299),
    "workwear": (99, 349),
    "occasion": (129, 399),
    "shoes": (79, 229),
    "accessories": (35, 169),
}


# ---------------------------------------------------------------------------
# Generate products
# ---------------------------------------------------------------------------
def generate_mock_products():
    products = []
    id_num = 1

    for category in CATEGORIES:
        items = PRODUCT_CATALOGUE.get(category, [])
        price_min, price_max = PRICE_RANGES.get(category, (49, 299))

        for name, sub, description in items:
            slug = f"{_slug(name)}-{id_num}"
            price = round(random.uniform(price_min, price_max), 2)
            on_sale = random.random() < 0.20
            sale_price = round(price * random.uniform(0.65, 0.85), 2) if on_sale else None
            likes = random.randint(30, 920)
            review_count = random.randint(5, 180)
            featured = random.random() < 0.35

            products.append({
                "id": str(id_num),
                "slug": slug,
                "name": name,
                "description": description,
                "price": price,
                "salePrice": sale_price,
                "category": category,
                "subcategory": sub,
                "imageUrl": get_product_image_url(category, sub, id_num, name),
                "featured": featured,
                "likes": likes,
                "review_count": review_count,
                "sizes": SIZES_BY_CATEGORY.get(category, ["S", "M", "L"]),
                "colors": _get_colors(id_num),
            })
            id_num += 1

    return products


MOCK_PRODUCTS = generate_mock_products()
