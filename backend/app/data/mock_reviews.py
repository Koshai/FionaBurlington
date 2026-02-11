"""
Mock reviews: deterministic reviews per product.
Stored in-memory; user-submitted reviews are appended at runtime.
"""
import random
from datetime import datetime, timedelta

# Seed for deterministic mock reviews
_rng = random.Random(123)

REVIEWER_NAMES = [
    "Sarah M.", "Emma L.", "Charlotte B.", "Olivia P.", "Amelia K.",
    "Sophie T.", "Isabella R.", "Grace W.", "Mia H.", "Ella D.",
    "Lily F.", "Hannah J.", "Jessica S.", "Emily C.", "Ava N.",
    "Rebecca G.", "Louise A.", "Victoria Z.", "Alice Q.", "Chloe Y.",
]

REVIEW_TEMPLATES = {
    5: [
        "Absolutely love this piece! The quality is outstanding and it fits perfectly.",
        "Beautiful craftsmanship and arrived quickly. Couldn't be happier with my purchase.",
        "This has become my favourite item in my wardrobe. Worth every penny.",
        "Stunning quality and the colour is even more beautiful in person.",
        "Perfect for the office and evenings out. So versatile and well-made.",
        "Exceeded my expectations! The fabric feels luxurious and the fit is spot on.",
    ],
    4: [
        "Really lovely quality. Runs slightly small but otherwise perfect.",
        "Great piece for the price. Would recommend sizing up if between sizes.",
        "Beautiful design and well-made. Delivery was fast too.",
        "Love the style and fabric. Only wish there were more colour options.",
        "Wonderful addition to my wardrobe. The material is excellent quality.",
    ],
    3: [
        "Nice enough but the colour was slightly different from the photos.",
        "Good quality but not as flattering as I'd hoped. Still keeping it though.",
        "Decent for the price. The fit was a bit loose but wearable.",
        "The fabric is lovely but it arrived with a small imperfection.",
    ],
    2: [
        "Disappointed with the sizing. Had to return for a different size.",
        "Material wasn't quite what I expected from the photos. Adequate quality.",
    ],
    1: [
        "Not as described. The colour was completely different from the listing.",
    ],
}


def _generate_reviews_for_product(product_id, count):
    """Generate deterministic mock reviews for a product."""
    reviews = []
    # Weight towards positive reviews (realistic for a quality brand)
    rating_weights = [1, 2, 5, 15, 20]  # 1-star to 5-star weights

    for i in range(count):
        # Deterministic seeding per product + review index
        seed = hash(f"{product_id}-{i}") & 0xFFFFFFFF
        r = random.Random(seed)

        rating = r.choices([1, 2, 3, 4, 5], weights=rating_weights, k=1)[0]
        name = REVIEWER_NAMES[seed % len(REVIEWER_NAMES)]
        templates = REVIEW_TEMPLATES.get(rating, REVIEW_TEMPLATES[3])
        comment = templates[seed % len(templates)]
        days_ago = r.randint(1, 365)
        date = (datetime.now() - timedelta(days=days_ago)).strftime("%Y-%m-%d")

        reviews.append({
            "id": f"r-{product_id}-{i}",
            "productId": str(product_id),
            "author": name,
            "rating": rating,
            "comment": comment,
            "date": date,
            "verified": r.random() < 0.7,  # 70% verified purchases
        })

    return reviews


def _build_review_store():
    """Pre-generate reviews for all products."""
    from app.data.mock_products import MOCK_PRODUCTS

    store = {}
    for product in MOCK_PRODUCTS:
        pid = product["id"]
        # Number of reviews matches mock review_count (capped for performance)
        count = min(product.get("review_count", 5), 15)
        store[pid] = _generate_reviews_for_product(pid, count)

    return store


# Lazy-loaded store: built on first access
_review_store = None


def get_reviews_store():
    global _review_store
    if _review_store is None:
        _review_store = _build_review_store()
    return _review_store


def get_reviews(product_id):
    """Get all reviews for a product (mock + user-submitted)."""
    store = get_reviews_store()
    return store.get(str(product_id), [])


def add_review(product_id, author, rating, comment):
    """Add a user-submitted review (in-memory, lost on restart)."""
    store = get_reviews_store()
    pid = str(product_id)
    if pid not in store:
        store[pid] = []

    review = {
        "id": f"r-{pid}-user-{len(store[pid])}",
        "productId": pid,
        "author": author,
        "rating": int(rating),
        "comment": comment,
        "date": datetime.now().strftime("%Y-%m-%d"),
        "verified": False,
    }
    store[pid].insert(0, review)  # newest first
    return review


def get_review_summary(product_id):
    """Get average rating and count for a product."""
    reviews = get_reviews(product_id)
    if not reviews:
        return {"averageRating": 0, "totalReviews": 0, "distribution": {}}

    total = len(reviews)
    avg = sum(r["rating"] for r in reviews) / total
    dist = {}
    for star in range(1, 6):
        dist[str(star)] = sum(1 for r in reviews if r["rating"] == star)

    return {
        "averageRating": round(avg, 1),
        "totalReviews": total,
        "distribution": dist,
    }
