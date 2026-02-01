"""
Flask application factory.
"""
from flask import Flask
from flask_cors import CORS

from app.config import Config


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    CORS(app, origins=[app.config["FRONTEND_URL"], "http://localhost:5173"], supports_credentials=True)

    from app.routes import products_bp, checkout_bp, orders_bp, stripe_webhooks_bp
    app.register_blueprint(products_bp, url_prefix="/api/products")
    app.register_blueprint(checkout_bp, url_prefix="/api")
    app.register_blueprint(orders_bp, url_prefix="/api/orders")
    app.register_blueprint(stripe_webhooks_bp, url_prefix="/api/webhooks")

    @app.route("/api/health")
    def health():
        return {"status": "ok"}

    return app
