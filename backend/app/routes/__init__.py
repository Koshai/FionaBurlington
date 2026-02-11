from app.routes.products import products_bp
from app.routes.checkout import checkout_bp
from app.routes.orders import orders_bp
from app.routes.stripe_webhooks import stripe_webhooks_bp
from app.routes.reviews import reviews_bp

__all__ = ["products_bp", "checkout_bp", "orders_bp", "stripe_webhooks_bp", "reviews_bp"]
