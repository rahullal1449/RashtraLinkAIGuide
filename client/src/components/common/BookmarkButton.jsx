import React, { useState, useEffect } from 'react';
import { Bookmark } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

export const BookmarkButton = ({ itemType, itemId, title, slug, subtitle = '', imageUrl = '', className = '' }) => {
  const { isAuthenticated } = useAuth();
  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarkId, setBookmarkId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch initial bookmark state if user is logged in
  useEffect(() => {
    if (!isAuthenticated) return;

    let isMounted = true;
    const checkBookmark = async () => {
      try {
        const response = await api.get(`/bookmarks?itemType=${itemType}`);
        if (response.success && isMounted) {
          const match = response.data?.find((b) => b.itemId === itemId || b.slug === slug);
          if (match) {
            setBookmarked(true);
            setBookmarkId(match._id);
          }
        }
      } catch (err) {
        // Silently ignore
      }
    };

    checkBookmark();
    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, itemId, itemType, slug]);

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      alert('Please log in or sign up to bookmark items and save them to your profile.');
      return;
    }

    if (loading) return;
    setLoading(true);

    try {
      if (bookmarked && bookmarkId) {
        await api.delete(`/bookmarks/${bookmarkId}`);
        setBookmarked(false);
        setBookmarkId(null);
      } else {
        const res = await api.post('/bookmarks', {
          itemType,
          itemId: String(itemId),
          title,
          slug,
          subtitle,
          imageUrl,
        });
        if (res.success) {
          setBookmarked(true);
          setBookmarkId(res.data?._id);
        }
      }
    } catch (err) {
      console.error('Bookmark toggle failed:', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      aria-label={bookmarked ? `Remove ${title} from bookmarks` : `Bookmark ${title}`}
      className={`p-2 rounded-full transition-all duration-200 backdrop-blur-md ${
        bookmarked
          ? 'bg-saffron-500 text-white shadow-md hover:bg-saffron-600'
          : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-saffron-600 dark:hover:text-saffron-400 hover:bg-white dark:hover:bg-slate-800 shadow-sm'
      } ${className}`}
    >
      <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
    </button>
  );
};
