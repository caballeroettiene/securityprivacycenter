'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

interface RedirectConfig {
  slug: string;
  targetUrl: string;
  delay: number;
  instant: boolean;
  createdAt: string;
  isDefault?: boolean;
}

const DEFAULT_REDIRECT_KEY = '__default__';

export default function AdminRedirectPage() {
  const [redirects, setRedirects] = useState<RedirectConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'instant' | 'delay'>('all');
  const [formData, setFormData] = useState({
    slug: '',
    targetUrl: '',
    delay: 5,
    instant: false,
  });
  const [defaultUrl, setDefaultUrl] = useState('');
  const [defaultDelay, setDefaultDelay] = useState(5);
  const [defaultInstant, setDefaultInstant] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);

  useEffect(() => {
    fetchRedirects();
    fetchDefaultUrl();
  }, []);

  const fetchDefaultUrl = async () => {
    try {
      const res = await fetch('/api/redirects/default');
      if (res.ok) {
        const data = await res.json();
        setDefaultUrl(data.defaultUrl || process.env.NEXT_PUBLIC_DEFAULT_URL || '');
        setDefaultDelay(data.defaultDelay ?? parseInt(process.env.NEXT_PUBLIC_DEFAULT_DELAY || '5'));
        setDefaultInstant(data.defaultInstant ?? process.env.NEXT_PUBLIC_DEFAULT_INSTANT === 'true');
      }
    } catch (error) {
      console.error('Error fetching default URL:', error);
    }
  };

  const fetchRedirects = async () => {
    try {
      const res = await fetch('/api/redirects');
      if (res.ok) {
        const data = await res.json();
        setRedirects(data);
      }
    } catch (error) {
      console.error('Error fetching redirects:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setMessage(null);

    try {
      const res = await fetch('/api/redirects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setMessage({ type: 'success', text: editingSlug ? 'Cập nhật chuyển hướng thành công!' : 'Tạo chuyển hướng thành công!' });
        setFormData({ slug: '', targetUrl: '', delay: 5, instant: false });
        setEditingSlug(null);
        fetchRedirects();
      } else {
        const data = await res.json();
        setMessage({ type: 'error', text: data.error || 'Có lỗi xảy ra' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Có lỗi xảy ra khi tạo chuyển hướng' });
    } finally {
      setIsCreating(false);
    }
  };

  const handleEdit = (redirect: RedirectConfig) => {
    setEditingSlug(redirect.slug);
    setFormData({
      slug: redirect.slug,
      targetUrl: redirect.targetUrl,
      delay: redirect.delay,
      instant: redirect.instant,
    });
  };

  const handleCancelEdit = () => {
    setEditingSlug(null);
    setFormData({ slug: '', targetUrl: '', delay: 5, instant: false });
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(`Bạn có chắc muốn xóa chuyển hướng "${slug}"?`)) return;

    try {
      const res = await fetch(`/api/redirects?slug=${slug}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Xóa chuyển hướng thành công!' });
        fetchRedirects();
      } else {
        setMessage({ type: 'error', text: 'Có lỗi xảy ra khi xóa' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Có lỗi xảy ra khi xóa chuyển hướng' });
    }
  };

  const handleSaveDefaultUrl = async () => {
    if (!defaultUrl) return;

    try {
      const res = await fetch('/api/redirects/default', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ defaultUrl, defaultDelay, defaultInstant }),
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Lưu URL mặc định thành công!' });
      } else {
        setMessage({ type: 'error', text: 'Có lỗi khi lưu URL mặc định' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Có lỗi khi lưu URL mặc định' });
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  };

  const handleCopyLink = async (slug: string) => {
    const fullUrl = `${window.location.origin}/${slug}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const filteredRedirects = redirects.filter(redirect => {
    const matchesSearch = redirect.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          redirect.targetUrl.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' ||
                          (filterType === 'instant' && redirect.instant) ||
                          (filterType === 'delay' && !redirect.instant);
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: redirects.length,
    instant: redirects.filter(r => r.instant).length,
    delayed: redirects.filter(r => !r.instant).length,
  };

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="#0866FF">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span>ReDirect</span>
        </div>
        <nav className={styles.nav}>
          <a href="#" className={`${styles.navItem} ${styles.active}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9,22 9,12 15,12 15,22"/>
            </svg>
            Dashboard
          </a>
          <a href="#" className={styles.navItem}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
            </svg>
            Redirects
          </a>
          <a href="#" className={styles.navItem}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            Settings
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <div>
            <h1 className={styles.pageTitle}>Dashboard</h1>
            <p className={styles.pageSubtitle}>Manage your URL redirects</p>
          </div>
          <div className={styles.headerActions}>
            <a href="/" target="_blank" className={styles.viewSiteBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15,3 21,3 21,9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              View Site
            </a>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>
        </header>

        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: 'rgba(66, 133, 244, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#4285f4">
                <path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/>
              </svg>
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.total}</span>
              <span className={styles.statLabel}>Total Redirects</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: 'rgba(52, 168, 83, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#34a853">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.delayed}</span>
              <span className={styles.statLabel}>Delayed</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: 'rgba(234, 67, 53, 0.1)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#ea4335">
                <path d="M13.65 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/>
              </svg>
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stats.instant}</span>
              <span className={styles.statLabel}>Instant</span>
            </div>
          </div>
        </div>

        {message && (
          <div className={`${styles.message} ${styles[message.type]}`}>
            {message.text}
            <button onClick={() => setMessage(null)} className={styles.closeMessage}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        )}

        <div className={styles.contentGrid}>
          {/* Default URL Card */}
          <div className={styles.formCard}>
            <h2 className={styles.cardTitle}>Default Redirect URL</h2>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
              Khi slug không tồn tại, sẽ chuyển hướng đến URL này
            </p>
            <div className={styles.formGroup}>
              <label className={styles.label}>URL mặc định</label>
              <input
                type="url"
                value={defaultUrl}
                onChange={(e) => setDefaultUrl(e.target.value)}
                placeholder="https://example.com"
                className={styles.inputFull}
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Loại chuyển hướng</label>
              <div className={styles.radioGroup}>
                <label className={`${styles.radioLabel} ${!defaultInstant ? styles.radioChecked : ''}`}>
                  <input
                    type="radio"
                    checked={!defaultInstant}
                    onChange={() => setDefaultInstant(false)}
                  />
                  <span className={styles.radioCustom}></span>
                  <span className={styles.radioTitle}>Delayed</span>
                </label>
                <label className={`${styles.radioLabel} ${defaultInstant ? styles.radioChecked : ''}`}>
                  <input
                    type="radio"
                    checked={defaultInstant}
                    onChange={() => setDefaultInstant(true)}
                  />
                  <span className={styles.radioCustom}></span>
                  <span className={styles.radioTitle}>Instant</span>
                </label>
              </div>
            </div>
            {!defaultInstant && (
              <div className={styles.formGroup}>
                <label className={styles.label}>Delay (giây)</label>
                <input
                  type="number"
                  value={defaultDelay}
                  onChange={(e) => setDefaultDelay(parseInt(e.target.value) || 5)}
                  min="1"
                  max="60"
                  className={styles.inputSmall}
                />
              </div>
            )}
            <button
              type="button"
              onClick={handleSaveDefaultUrl}
              className={styles.submitBtn}
              style={{ marginTop: '8px' }}
            >
              Lưu URL mặc định
            </button>
          </div>

          {/* Form Card */}
          <div className={styles.formCard}>
            <h2 className={styles.cardTitle}>
              {editingSlug ? 'Edit Redirect' : 'Create New Redirect'}
            </h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Slug</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputPrefix}>/</span>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                    placeholder="your-slug"
                    className={styles.input}
                    required
                    disabled={editingSlug !== null}
                  />
                </div>
                <span className={styles.hint}>Example: demo will create link /demo</span>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Target URL</label>
                <input
                  type="url"
                  value={formData.targetUrl}
                  onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
                  placeholder="https://example.com"
                  className={styles.inputFull}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Redirect Type</label>
                <div className={styles.radioGroup}>
                  <label className={`${styles.radioLabel} ${!formData.instant ? styles.radioChecked : ''}`}>
                    <input
                      type="radio"
                      name="instant"
                      checked={!formData.instant}
                      onChange={() => setFormData({ ...formData, instant: false })}
                    />
                    <span className={styles.radioCustom}></span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <div>
                      <span className={styles.radioTitle}>Delayed</span>
                      <span className={styles.radioDesc}>Show verification page</span>
                    </div>
                  </label>
                  <label className={`${styles.radioLabel} ${formData.instant ? styles.radioChecked : ''}`}>
                    <input
                      type="radio"
                      name="instant"
                      checked={formData.instant}
                      onChange={() => setFormData({ ...formData, instant: true })}
                    />
                    <span className={styles.radioCustom}></span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13.65 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/>
                    </svg>
                    <div>
                      <span className={styles.radioTitle}>Instant</span>
                      <span className={styles.radioDesc}>Direct redirect</span>
                    </div>
                  </label>
                </div>
              </div>

              {!formData.instant && (
                <div className={styles.formGroup}>
                  <label className={styles.label}>Delay (seconds)</label>
                  <input
                    type="number"
                    value={formData.delay}
                    onChange={(e) => setFormData({ ...formData, delay: parseInt(e.target.value) || 0 })}
                    min="1"
                    max="60"
                    className={styles.inputSmall}
                  />
                  <span className={styles.hint}>Wait time after verification</span>
                </div>
              )}

              <div className={styles.formActions}>
                {editingSlug && (
                  <button type="button" onClick={handleCancelEdit} className={styles.cancelBtn}>
                    Cancel
                  </button>
                )}
                <button type="submit" className={styles.submitBtn} disabled={isCreating}>
                  {isCreating ? 'Processing...' : (editingSlug ? 'Update Redirect' : 'Create Redirect')}
                </button>
              </div>
            </form>
          </div>

          {/* List Card */}
          <div className={styles.listCard}>
            <div className={styles.listHeader}>
              <h2 className={styles.cardTitle}>All Redirects</h2>
              <div className={styles.listActions}>
                <div className={styles.searchBox}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.35-4.35"/>
                  </svg>
                  <input
                    type="text"
                    placeholder="Search redirects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={styles.searchInput}
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value as any)}
                  className={styles.filterSelect}
                >
                  <option value="all">All Types</option>
                  <option value="instant">Instant</option>
                  <option value="delay">Delayed</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <span>Loading redirects...</span>
              </div>
            ) : filteredRedirects.length === 0 ? (
              <div className={styles.empty}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
                <span>No redirects found</span>
              </div>
            ) : (
              <div className={styles.redirectList}>
                {filteredRedirects.map((redirect) => (
                  <div key={redirect.slug} className={styles.redirectItem}>
                    <div className={styles.redirectInfo}>
                      <div className={styles.redirectSlug}>
                        <span className={styles.slugValue}>{redirect.slug}</span>
                        <span className={`${styles.badge} ${redirect.instant ? styles.badgeInstant : styles.badgeDelay}`}>
                          {redirect.instant ? 'Instant' : `${redirect.delay}s`}
                        </span>
                      </div>
                      <div className={styles.redirectUrl}>{redirect.targetUrl}</div>
                      <div className={styles.redirectMeta}>
                        <span className={styles.metaDate}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                            <line x1="16" y1="2" x2="16" y2="6"/>
                            <line x1="8" y1="2" x2="8" y2="6"/>
                            <line x1="3" y1="10" x2="21" y2="10"/>
                          </svg>
                          {new Date(redirect.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>
                    <div className={styles.redirectActions}>
                      <button
                        onClick={() => handleCopyLink(redirect.slug)}
                        className={`${styles.actionBtn} ${copiedSlug === redirect.slug ? styles.copied : ''}`}
                        title="Copy Link"
                      >
                        {copiedSlug === redirect.slug ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                          </svg>
                        )}
                      </button>
                      <a
                        href={`/${redirect.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.actionBtn}
                        title="Preview"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      </a>
                      <button
                        onClick={() => handleEdit(redirect)}
                        className={styles.actionBtn}
                        title="Edit"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(redirect.slug)}
                        className={`${styles.actionBtn} ${styles.deleteBtn}`}
                        title="Delete"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6"/>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
