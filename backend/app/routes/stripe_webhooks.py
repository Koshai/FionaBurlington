"""
Stripe webhooks: handle payment success, etc.
Configure your Stripe webhook to POST to /api/webhooks/stripe with the raw body.
"""
import stripe
from flask import Blueprint, request, jsonify, current_app

stripe_webhooks_bp = Blueprint("stripe_webhooks", __name__)


@stripe_webhooks_bp.route("/stripe", methods=["POST"])
def stripe_webhook():
    payload = request.get_data()
    sig_header = request.headers.get("Stripe-Signature", "")
    webhook_secret = current_app.config.get("STRIPE_WEBHOOK_SECRET")
    if not webhook_secret:
        return jsonify(message="Webhook secret not configured"), 200

    try:
        event = stripe.Webhook.construct_event(payload, sig_header, webhook_secret)
    except ValueError:
        return jsonify(error="Invalid payload"), 400
    except stripe.SignatureVerificationError:
        return jsonify(error="Invalid signature"), 400

    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        # Optional: persist order in Supabase, send confirmation email, etc.
        # order_id = session.get("id")
        # customer_email = session.get("customer_email")
        pass

    return jsonify(status="ok")
