"""
Product service layer: business logic for products.
Abstracts Supabase vs mock data handling from routes.
"""
from app.services.supabase_client import get_supabase
from app.data.mock_products import MOCK_PRODUCTS


def _get_supabase_products(category=None, limit=None):
    """Fetch products from Supabase if configured."""
    supabase = get_supabase()
    if not supabase:
        return None
    try:
        q = supabase.table("products").select("*")
        if category:
            q = q.eq("category", category)
        if limit:
            q = q.limit(limit)
        r = q.execute()
        return [dict(row) for row in (r.data or [])]
    except Exception:
        return None


def _get_supabase_featured(limit=8):
    """Fetch featured products from Supabase."""
    supabase = get_supabase()
    if not supabase:
        return None
    try:
        r = supabase.table("products").select("*").eq("featured", True).limit(limit).execute()
        return [dict(row) for row in (r.data or [])]
    except Exception:
        return None


def _get_supabase_product_by_id(id_or_slug):
    """Fetch single product by ID or slug from Supabase."""
    supabase = get_supabase()
    if not supabase:
        return None
    try:
        by_id = supabase.table("products").select("*").eq("id", id_or_slug).execute()
        if by_id.data and len(by_id.data) > 0:
            return dict(by_id.data[0])
        by_slug = supabase.table("products").select("*").eq("slug", id_or_slug).execute()
        if by_slug.data and len(by_slug.data) > 0:
            return dict(by_slug.data[0])
        return None
    except Exception:
        return None


def get_products(category=None, limit=None):
    """Get products with optional category filter and limit."""
    data = _get_supabase_products(category=category, limit=limit)
    if data is None:
        data = list(MOCK_PRODUCTS)
        if category:
            data = [p for p in data if p.get("category") == category]
        if limit:
            data = data[:limit]
    return data


def get_featured_products(limit=8):
    """Get featured products sorted by likes."""
    data = _get_supabase_featured(limit=limit)
    if data is None:
        data = sorted(
            [p for p in MOCK_PRODUCTS if p.get("featured")],
            key=lambda x: x.get("likes", 0),
            reverse=True,
        )[:limit]
    return data


def get_product_by_id(id_or_slug):
    """Get a single product by ID or slug."""
    data = _get_supabase_product_by_id(id_or_slug)
    if data is None:
        for p in MOCK_PRODUCTS:
            if str(p["id"]) == str(id_or_slug) or p.get("slug") == id_or_slug:
                return p
    return data


def get_most_loved(category=None, limit=12):
    """Get products sorted by likes (most loved)."""
    data = _get_supabase_products(category=category)
    if data is None:
        data = list(MOCK_PRODUCTS)
        if category:
            data = [p for p in data if p.get("category") == category]
    data = sorted(data, key=lambda x: x.get("likes", 0), reverse=True)
    return data[:limit]


def get_top_by_category(categories):
    """Get one most-liked product per category."""
    data = _get_supabase_products()
    if data is None:
        data = list(MOCK_PRODUCTS)

    result = []
    for cat in categories[:8]:  # cap at 8
        in_cat = [p for p in data if p.get("category") == cat]
        if in_cat:
            top = max(in_cat, key=lambda x: x.get("likes", 0))
            result.append({**top, "category_label": cat.replace("-", " ").title()})
    return result


def search_products(query, limit=20):
    """Search products by name (case-insensitive)."""
    if not query:
        return []

    q = query.lower()
    data = _get_supabase_products()
    if data is None:
        data = list(MOCK_PRODUCTS)

    results = [
        p for p in data
        if q in p.get("name", "").lower()
        or q in p.get("category", "").lower()
        or q in p.get("subcategory", "").lower()
        or q in p.get("description", "").lower()
    ]
    return sorted(results, key=lambda x: x.get("likes", 0), reverse=True)[:limit]
