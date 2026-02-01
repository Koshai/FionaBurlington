"""
Orders API: get order by ID (e.g. after payment).
Can be extended to store orders in Supabase and link to Stripe session.
"""
from flask import Blueprint, jsonify
from app.services.supabase_client import get_supabase

orders_bp = Blueprint("orders", __name__)


@orders_bp.route("/<order_id>", methods=["GET"])
def get_order(order_id):
    supabase = get_supabase()
    if supabase:
        try:
            r = supabase.table("orders").select("*").eq("id", order_id).execute()
            if r.data and len(r.data) > 0:
                return jsonify(order=r.data[0])
        except Exception:
            pass
    # No Supabase or not found: return minimal placeholder
    return jsonify(order={"id": order_id, "status": "completed"}), 200
