"""
Product API: list, get by id/slug, featured, most-loved.
Uses Supabase when configured; otherwise returns mock data for development.
"""
from flask import Blueprint, request, jsonify
from app.services.supabase_client import get_supabase
from app.data.mock_products import MOCK_PRODUCTS

products_bp = Blueprint("products", __name__)


def _products_from_supabase(category=None, limit=None):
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


def _featured_from_supabase(limit=8):
    supabase = get_supabase()
    if not supabase:
        return None
    try:
        r = supabase.table("products").select("*").eq("featured", True).limit(limit).execute()
        return [dict(row) for row in (r.data or [])]
    except Exception:
        return None


def _product_by_id_from_supabase(id_or_slug):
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


@products_bp.route("", methods=["GET"])
def list_products():
    category = request.args.get("category")
    limit = request.args.get("limit", type=int)
    data = _products_from_supabase(category=category, limit=limit)
    if data is None:
        data = MOCK_PRODUCTS
        if category:
            data = [p for p in data if p.get("category") == category]
        if limit:
            data = data[:limit]
    return jsonify(products=data)


@products_bp.route("/featured", methods=["GET"])
def featured():
    limit = request.args.get("limit", 8, type=int)
    data = _featured_from_supabase(limit=limit)
    if data is None:
        data = sorted(
            [p for p in MOCK_PRODUCTS if p.get("featured")],
            key=lambda x: x.get("likes", 0),
            reverse=True,
        )[:limit]
    return jsonify(products=data)


@products_bp.route("/top-by-category", methods=["GET"])
def top_by_category():
    """One most-liked product per requested category (for spotlight tiles)."""
    raw = request.args.get("categories", "dresses,clothing,shoes,accessories")
    categories = [c.strip() for c in raw.split(",") if c.strip()]
    data = _products_from_supabase()
    if data is None:
        data = list(MOCK_PRODUCTS)
    result = []
    for cat in categories[:8]:  # cap at 8
        in_cat = [p for p in data if p.get("category") == cat]
        if in_cat:
            top = max(in_cat, key=lambda x: x.get("likes", 0))
            result.append({**top, "category_label": cat.replace("-", " ").title()})
    return jsonify(products=result)


@products_bp.route("/most-loved", methods=["GET"])
def most_loved():
    """Products sorted by likes (Hobbs-style 'Most Loved')."""
    limit = request.args.get("limit", 12, type=int)
    category = request.args.get("category")
    data = _products_from_supabase(category=category, limit=limit)
    if data is None:
        data = list(MOCK_PRODUCTS)
        if category:
            data = [p for p in data if p.get("category") == category]
        data = sorted(data, key=lambda x: x.get("likes", 0), reverse=True)[:limit]
    else:
        data = sorted(data, key=lambda x: x.get("likes", 0), reverse=True)[:limit]
    return jsonify(products=data)


@products_bp.route("/<id_or_slug>", methods=["GET"])
def get_product_by_id(id_or_slug):
    data = _product_by_id_from_supabase(id_or_slug)
    if data is None:
        for p in MOCK_PRODUCTS:
            if str(p["id"]) == str(id_or_slug) or p.get("slug") == id_or_slug:
                data = p
                break
    if data is None:
        return jsonify(error="Product not found"), 404
    return jsonify(product=data)
