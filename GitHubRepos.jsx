import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiStar, FiGitBranch, FiExternalLink, FiCode } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';

const langColors = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python:     '#3572A5',
  Java:       '#b07219',
  HTML:       '#e34c26',
  CSS:        '#563d7c',
  C:          '#555555',
  'C++':      '#f34b7d',
  SQL:        '#e38c00',
  Shell:      '#89e051',
};

const SkeletonCard = ({ isDark }) => (
  <div style={{
    borderRadius: 20, padding: '1.5rem',
    background: isDark ? 'rgba(255,255,255,0.04)' : '#f9fafb',
    border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid #e5e7eb',
    animation: 'pulse 1.5s ease-in-out infinite',
  }}>
    <div style={{ height: 16, borderRadius: 8, background: isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb', marginBottom: 12, width: '60%' }} />
    <div style={{ height: 12, borderRadius: 8, background: isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6', marginBottom: 8 }} />
    <div style={{ height: 12, borderRadius: 8, background: isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6', width: '75%', marginBottom: 20 }} />
    <div style={{ display: 'flex', gap: 12 }}>
      <div style={{ height: 10, borderRadius: 8, background: isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb', width: 60 }} />
      <div style={{ height: 10, borderRadius: 8, background: isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb', width: 40 }} />
    </div>
  </div>
);

const RepoCard = ({ repo, isDark, index, isInView }) => (
  <motion.a
    href={repo.html_url}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 30 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    whileHover={{ y: -6 }}
    style={{
      display: 'block', textDecoration: 'none',
      borderRadius: 20, padding: '1.5rem',
      background: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
      border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e5e7eb',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = '#6366f1';
      e.currentTarget.style.boxShadow = '0 12px 40px rgba(99,102,241,0.15)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = isDark ? 'rgba(255,255,255,0.08)' : '#e5e7eb';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    {/* Header */}
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <FiCode size={15} color={isDark ? '#818cf8' : '#6366f1'} />
        <span style={{
          fontWeight: 700, fontSize: '0.9rem',
          color: isDark ? '#e5e7eb' : '#111',
          fontFamily: 'Inter, sans-serif',
        }}>
          {repo.name}
        </span>
      </div>
      <FiExternalLink size={14} color={isDark ? '#4b5563' : '#9ca3af'} />
    </div>

    {/* Description */}
    <p style={{
      fontSize: '0.8rem', lineHeight: 1.6, marginBottom: '1rem',
      color: isDark ? '#6b7280' : '#9ca3af',
      fontFamily: 'Inter, sans-serif',
      display: '-webkit-box', WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical', overflow: 'hidden',
    }}>
      {repo.description || 'No description provided.'}
    </p>

    {/* Footer */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
      {repo.language && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{
            width: 10, height: 10, borderRadius: '50%',
            background: langColors[repo.language] || '#8b949e',
            display: 'inline-block',
          }} />
          <span style={{ fontSize: '0.75rem', color: isDark ? '#9ca3af' : '#6b7280', fontFamily: 'Inter, sans-serif' }}>
            {repo.language}
          </span>
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <FiStar size={12} color="#f59e0b" />
        <span style={{ fontSize: '0.75rem', color: isDark ? '#9ca3af' : '#6b7280', fontFamily: 'Inter, sans-serif' }}>
          {repo.stargazers_count}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <FiGitBranch size={12} color={isDark ? '#6b7280' : '#9ca3af'} />
        <span style={{ fontSize: '0.75rem', color: isDark ? '#9ca3af' : '#6b7280', fontFamily: 'Inter, sans-serif' }}>
          {repo.forks_count}
        </span>
      </div>
      {repo.updated_at && (
        <span style={{ fontSize: '0.7rem', color: isDark ? '#4b5563' : '#d1d5db', marginLeft: 'auto', fontFamily: 'monospace' }}>
          {new Date(repo.updated_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
        </span>
      )}
    </div>
  </motion.a>
);

const GitHubRepos = () => {
  const { isDark } = useTheme();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRepos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=6&type=public`
      );
      if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
      const data = await res.json();
      setRepos(data.slice(0, 6));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRepos(); }, []);

  return (
    <section
      ref={ref}
      style={{
        padding: '5rem 1.5rem',
        background: isDark ? '#0f0f1a' : '#f9fafb',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <p style={{
                fontSize: '0.8rem', fontFamily: 'monospace', letterSpacing: '0.15em',
                color: '#6366f1', marginBottom: 8, fontWeight: 600,
              }}>
                OPEN SOURCE
              </p>
              <h2 style={{
                fontSize: 'clamp(1.8rem,4vw,2.5rem)', fontWeight: 900,
                color: isDark ? '#fff' : '#111', fontFamily: 'Inter, sans-serif',
              }}>
                GitHub{' '}
                <span style={{
                  background: 'linear-gradient(135deg,#6366f1,#a855f7)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                  Repositories
                </span>
              </h2>
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '10px 20px', borderRadius: 12, textDecoration: 'none',
                background: 'linear-gradient(135deg,#6366f1,#a855f7)',
                color: '#fff', fontWeight: 600, fontSize: '0.875rem',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <FiGithub size={16} />
              View GitHub Profile
            </a>
          </div>

          {/* Divider */}
          <div style={{
            height: 1, marginTop: '1.5rem',
            background: isDark ? 'rgba(255,255,255,0.06)' : '#e5e7eb',
          }} />
        </motion.div>

        {/* Error */}
        {error && !loading && (
          <div style={{
            padding: '1.5rem', borderRadius: 16, marginBottom: '1.5rem', textAlign: 'center',
            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
          }}>
            <p style={{ color: '#f87171', fontSize: '0.875rem', fontFamily: 'Inter, sans-serif' }}>
              Could not load repositories — {error}
            </p>
            <button
              onClick={fetchRepos}
              style={{
                marginTop: 8, background: 'none', border: 'none',
                color: '#818cf8', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline',
              }}
            >
              Try again
            </button>
          </div>
        )}

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem',
        }}>
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} isDark={isDark} />)
            : repos.map((repo, i) => (
                <RepoCard key={repo.id} repo={repo} isDark={isDark} index={i} isInView={isInView} />
              ))
          }
        </div>

        {/* Empty state */}
        {!loading && !error && repos.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: isDark ? '#4b5563' : '#9ca3af' }}>
            <FiGithub size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
            <p style={{ fontFamily: 'Inter, sans-serif' }}>No public repositories found.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default GitHubRepos;
