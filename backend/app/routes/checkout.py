"""
Checkout API: create Stripe Checkout Session.
"""
from flask import Blueprint, request, jsonify, current_app
from app.services.stripe_service import create_checkout_session
from app.services.supabase_client import get_supabase
from app.data.mock_products import MOCK_PRODUCTS

checkout_bp = Blueprint("checkout", __name__)


def _get_product_price(product_id):
    """Resolve product price from Supabase or mock. Returns (unit_amount_cents, name, image_url)."""
    supabase = get_supabase()
    if supabase:
        try:
            r = supabase.table("products").select("price, name, image_url").eq("id", product_id).execute()
            if r.data and len(r.data) > 0:
                row = r.data[0]
                price = float(row.get("price", 0))
                return int(round(price * 100)), row.get("name", "Product"), row.get("image_url") or []
        except Exception:
            pass
    # Mock fallback: look up in MOCK_PRODUCTS
    sid = str(product_id)
    for p in MOCK_PRODUCTS:
        if str(p["id"]) == sid:
            price = p.get("salePrice") or p.get("price", 0)
            return int(round(float(price) * 100)), p.get("name", "Product"), p.get("imageUrl") or []
    return 0, "Product", []


@checkout_bp.route("/checkout/create-session", methods=["POST"])
def create_session():
    data = request.get_json() or {}
    items = data.get("items", [])
    success_url = data.get("successUrl", "").replace("{CHECKOUT_SESSION_ID}", "{CHECKOUT_SESSION_ID}")
    cancel_url = data.get("cancelUrl", "")
    customer_email = data.get("customerEmail") or None

    if not items:
        return jsonify(error="No items provided"), 400
    if not success_url or not cancel_url:
        return jsonify(error="successUrl and cancelUrl required"), 400

    line_items = []
    for item in items:
        product_id = item.get("productId")
        quantity = max(1, int(item.get("quantity", 1)))
        unit_cents, name, images = _get_product_price(product_id)
        if unit_cents <= 0:
            return jsonify(error=f"Invalid product: {product_id}"), 400
        img_list = [images] if isinstance(images, str) else (images or [])
        line_items.append({
            "price_data": {
                "currency": "usd",
                "product_data": {
                    "name": name,
                    "images": img_list if img_list else None,
                },
                "unit_amount": unit_cents,
            },
            "quantity": quantity,
        })

    result, err = create_checkout_session(
        line_items=line_items,
        success_url=success_url,
        cancel_url=cancel_url,
        customer_email=customer_email,
    )
    if err:
        return jsonify(error=err), 400
    return jsonify(result)
