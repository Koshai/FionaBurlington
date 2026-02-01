"""
Stripe service: create checkout sessions and handle payments.
"""
import stripe
from flask import current_app


def get_stripe():
    key = current_app.config.get("STRIPE_SECRET_KEY")
    if not key:
        return None
    stripe.api_key = key
    return stripe


def create_checkout_session(line_items, success_url, cancel_url, customer_email=None, metadata=None):
    """
    Create a Stripe Checkout Session.
    line_items: list of { price_data: { currency, product_data: { name, images? }, unit_amount }, quantity }
    or list of { price: price_id, quantity }
    """
    stripe_api = get_stripe()
    if not stripe_api:
        return None, "Stripe not configured"

    try:
        session = stripe_api.checkout.Session.create(
            mode="payment",
            line_items=line_items,
            success_url=success_url,
            cancel_url=cancel_url,
            customer_email=customer_email,
            metadata=metadata or {},
        )
        return {
            "sessionId": session.id,
            "url": session.url,
        }, None
    except stripe.StripeError as e:
        return None, str(e)
