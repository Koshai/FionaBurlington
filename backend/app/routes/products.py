"""
Product API routes.
Business logic delegated to product_service.
"""
from flask import Blueprint, request, jsonify
from app.services.product_service import (
    get_products,
    get_featured_products,
    get_product_by_id,
    get_most_loved,
    get_top_by_category,
    search_products,
)

products_bp = Blueprint("products", __name__)


@products_bp.route("", methods=["GET"])
def list_products():
    """List products with optional category filter."""
    category = request.args.get("category")
    limit = request.args.get("limit", type=int)
    data = get_products(category=category, limit=limit)
    return jsonify(products=data)


@products_bp.route("/featured", methods=["GET"])
def featured():
    """Featured products (sorted by likes)."""
    limit = request.args.get("limit", 8, type=int)
    data = get_featured_products(limit=limit)
    return jsonify(products=data)


@products_bp.route("/top-by-category", methods=["GET"])
def top_by_category():
    """One most-liked product per requested category."""
    raw = request.args.get("categories", "dresses,clothing,shoes,accessories")
    categories = [c.strip() for c in raw.split(",") if c.strip()]
    data = get_top_by_category(categories)
    return jsonify(products=data)


@products_bp.route("/most-loved", methods=["GET"])
def most_loved():
    """Products sorted by likes (Most Loved section)."""
    limit = request.args.get("limit", 12, type=int)
    category = request.args.get("category")
    data = get_most_loved(category=category, limit=limit)
    return jsonify(products=data)


@products_bp.route("/search", methods=["GET"])
def search():
    """Search products by query string."""
    query = request.args.get("q", "").strip()
    limit = request.args.get("limit", 20, type=int)
    if not query:
        return jsonify(products=[], query="")
    data = search_products(query, limit=limit)
    return jsonify(products=data, query=query)


@products_bp.route("/<id_or_slug>", methods=["GET"])
def get_product(id_or_slug):
    """Get single product by ID or slug."""
    data = get_product_by_id(id_or_slug)
    if data is None:
        return jsonify(error="Product not found"), 404
    return jsonify(product=data)
