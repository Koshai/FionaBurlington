"""
Supabase client. Uses service key for server-side operations.
"""
from flask import current_app

_supabase = None


def get_supabase():
    global _supabase
    if _supabase is None:
        url = current_app.config.get("SUPABASE_URL")
        key = current_app.config.get("SUPABASE_SERVICE_KEY")
        if not url or not key:
            return None
        from supabase import create_client
        _supabase = create_client(url, key)
    return _supabase
