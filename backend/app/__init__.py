"""
Flask application factory.
"""
from flask import Flask
from flask_cors import CORS

from app.config import Config


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
    frontend_url = app.config.get("FRONTEND_URL", "").strip()
    if frontend_url:
        for url in frontend_url.split(","):
            url = url.strip()
            if url and url not in origins:
                origins.append(url)
    CORS(app, origins=origins, supports_credentials=True)

    from app.routes import products_bp, checkout_bp, orders_bp, stripe_webhooks_bp, reviews_bp
    app.register_blueprint(products_bp, url_prefix="/api/products")
    app.register_blueprint(checkout_bp, url_prefix="/api")
    app.register_blueprint(orders_bp, url_prefix="/api/orders")
    app.register_blueprint(stripe_webhooks_bp, url_prefix="/api/webhooks")
    app.register_blueprint(reviews_bp, url_prefix="/api/products")

    @app.route("/api/health")
    def health():
        return {"status": "ok"}

    return app
