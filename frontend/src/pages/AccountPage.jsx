/**
 * Account page: user profile and settings.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Skeleton } from '../components/common/LoadingSkeleton';

export function AccountPage() {
  const { user, loading: authLoading, configured, isAuthenticated, signOut, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(user?.user_metadata?.full_name || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Show loading state
  if (authLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <Skeleton className="h-8 w-48 mb-6" />
        <Skeleton className="h-32" />
      </div>
    );
  }

  // Not configured
  if (!configured) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-[var(--color-brand)] mb-4">My Account</h1>
        <p className="text-[var(--color-brand-muted)] mb-6">
          Authentication is not configured.
        </p>
        <Link to="/" className="text-[var(--color-accent)] hover:underline">
          Return to Home
        </Link>
      </div>
    );
  }

  // Not logged in
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-[var(--color-brand)] mb-4">My Account</h1>
        <p className="text-[var(--color-brand-muted)] mb-6">
          Please sign in to view your account.
        </p>
        <Link to="/account/login">
          <Button variant="primary">Sign In</Button>
        </Link>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await updateProfile({ fullName });
      setEditing(false);
      setMessage('Profile updated successfully');
    } catch (err) {
      setMessage(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Customer';

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-brand)] mb-2">
        My Account
      </h1>
      <p className="text-[var(--color-brand-muted)] mb-8">
        Welcome back, {userName}
      </p>

      {message && (
        <div className="p-3 mb-6 bg-[var(--color-peach)]/30 border border-[var(--color-accent)]/20 text-[var(--color-brand)] text-sm rounded">
          {message}
        </div>
      )}

      <div className="space-y-8">
        {/* Profile Section */}
        <section className="bg-white border border-[var(--color-brand)]/10 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[var(--color-brand)]">Profile</h2>
            {!editing && (
              <button
                type="button"
                onClick={() => {
                  setFullName(user?.user_metadata?.full_name || '');
                  setEditing(true);
                }}
                className="text-sm text-[var(--color-accent)] hover:underline"
              >
                Edit
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <Input
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
              />
              <div className="flex gap-3">
                <Button type="submit" variant="primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-[var(--color-brand-muted)]">Name:</span>{' '}
                <span className="text-[var(--color-brand)]">{userName}</span>
              </div>
              <div>
                <span className="text-[var(--color-brand-muted)]">Email:</span>{' '}
                <span className="text-[var(--color-brand)]">{user?.email}</span>
              </div>
            </div>
          )}
        </section>

        {/* Orders Section */}
        <section className="bg-white border border-[var(--color-brand)]/10 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-[var(--color-brand)] mb-4">Orders</h2>
          <p className="text-sm text-[var(--color-brand-muted)]">
            You haven't placed any orders yet.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-4 text-sm text-[var(--color-accent)] hover:underline"
          >
            Start Shopping
          </Link>
        </section>

        {/* Wishlist Section */}
        <section className="bg-white border border-[var(--color-brand)]/10 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-[var(--color-brand)] mb-4">Wishlist</h2>
          <p className="text-sm text-[var(--color-brand-muted)]">
            Your wishlist is empty.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-4 text-sm text-[var(--color-accent)] hover:underline"
          >
            Browse Products
          </Link>
        </section>

        {/* Sign Out */}
        <div className="pt-4 border-t border-[var(--color-brand)]/10">
          <Button variant="ghost" onClick={handleSignOut}>
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
