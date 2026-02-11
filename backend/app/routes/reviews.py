"""
Reviews API: get reviews for a product, post a new review.
"""
from flask import Blueprint, request, jsonify
from app.data.mock_reviews import get_reviews, add_review, get_review_summary

reviews_bp = Blueprint("reviews", __name__)


@reviews_bp.route("/<product_id>/reviews", methods=["GET"])
def list_reviews(product_id):
    """Get reviews for a product with summary stats."""
    reviews = get_reviews(product_id)
    summary = get_review_summary(product_id)
    return jsonify(reviews=reviews, summary=summary)


@reviews_bp.route("/<product_id>/reviews", methods=["POST"])
def create_review(product_id):
    """Post a new review for a product."""
    data = request.get_json() or {}
    author = data.get("author", "").strip()
    rating = data.get("rating")
    comment = data.get("comment", "").strip()

    if not author:
        return jsonify(error="Author name is required"), 400
    if not rating or not (1 <= int(rating) <= 5):
        return jsonify(error="Rating must be between 1 and 5"), 400
    if not comment:
        return jsonify(error="Comment is required"), 400

    review = add_review(product_id, author, rating, comment)
    return jsonify(review=review), 201
