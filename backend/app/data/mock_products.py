"""
Mock product data: 60+ products with likes and review_count for "Most Loved" style.
Categories: dresses, clothing, workwear, occasion, shoes, accessories, sale.
Images from image_urls: category- and product-name-relevant, no broken links.
"""
import random
from app.data.image_urls import get_product_image_url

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

NAMES_POOL = [
    "Marciella", "Deborah", "Ariel", "Viviana", "Angelica", "Brigitta", "Piper",
    "Classic", "Elegant", "Silk", "Wool", "Linen", "Cashmere", "Structured",
    "Flowing", "Tailored", "Relaxed", "Midi", "Maxi", "Petite", "Wide",
    "Blazer", "Trench", "Coat", "Dress", "Jumpsuit", "Cardigan", "Top",
    "Trousers", "Skirt", "Blouse", "Jacket", "Boots", "Pumps", "Sandals",
    "Tote", "Scarf", "Belt", "Necklace", "Earrings", "Suit", "Waistcoat",
]

def _slug(name):
    return name.lower().replace(" ", "-").replace("'", "")

def generate_mock_products():
    products = []
    used_names = set()
    id_num = 1

    for category in CATEGORIES:
        subcats = SUBCATEGORIES.get(category, [category])
        # 10–12 products per category to reach 60+
        n = 11 if category in ("dresses", "clothing") else 10
        for _ in range(n):
            # Unique name
            for _ in range(20):
                part1 = random.choice(NAMES_POOL)
                part2 = random.choice(NAMES_POOL)
                if part1 == part2:
                    continue
                name = f"{part1} {part2}"
                if name in used_names:
                    continue
                used_names.add(name)
                break
            else:
                name = f"{category.title()} Style {id_num}"

            sub = random.choice(subcats)
            slug = f"{_slug(name)}-{id_num}"
            price = round(random.uniform(49, 299), 2)
            on_sale = random.random() < 0.25
            sale_price = round(price * random.uniform(0.6, 0.85), 2) if on_sale else None
            likes = random.randint(12, 890)
            review_count = random.randint(3, 156)
            featured = random.random() < 0.35

            products.append({
                "id": str(id_num),
                "slug": slug,
                "name": name,
                "description": f"Elegant {sub} piece for your wardrobe. Quality fabric and timeless design.",
                "price": price,
                "salePrice": sale_price,
                "category": category,
                "subcategory": sub,
                "imageUrl": get_product_image_url(category, sub, id_num, name),
                "featured": featured,
                "likes": likes,
                "review_count": review_count,
            })
            id_num += 1

    return products


MOCK_PRODUCTS = generate_mock_products()
