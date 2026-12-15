import { useState, type MouseEvent, type ReactNode } from 'react'
import './App.css'

type Lang = 'en' | '한국어'

interface Project {
  id: string
  title: string
  tag: string
  desc: Record<Lang, string>
  url: string
  repoUrl?: string
  icon: ReactNode
}

interface TechItem {
  name: string
  icon: string
}

const DISCORD_HANDLE = 'cstddef'
const SPOTIFY_URL =
  'https://open.spotify.com/user/31ssjpwvbyhqpubvhtqosxmzd2me?si=e5474ba04af94358'

const techStack: TechItem[] = [
  { name: 'Node.js', icon: '/node.webp' },
  { name: 'TypeScript', icon: '/ts.png' },
  { name: 'React', icon: '/react.webp' },
]

const links = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/godly-mlk',
    icon: '/github-light.svg',
  },
  {
    id: 'lastfm',
    label: 'Last.fm',
    url: 'https://www.last.fm/user/NSWER4',
    icon: '/lastfm.png',
  },
]

function PurgeFmIcon() {
  return (
    <svg
      className="project-icon-svg"
      viewBox="0 0 100 100"
      width="26"
      height="26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="42"
        stroke="#7df9ff"
        strokeWidth="5"
        strokeOpacity="0.9"
      />
      <circle
        cx="50"
        cy="50"
        r="34"
        fill="#05080c"
        stroke="#7df9ff"
        strokeWidth="1.8"
        strokeOpacity="0.4"
      />
      <rect x="33" y="42" width="5" height="16" rx="2.5" fill="#f1f7fc" />
      <rect x="42.5" y="31" width="5" height="38" rx="2.5" fill="#f1f7fc" />
      <rect x="52" y="36" width="5" height="28" rx="2.5" fill="#f1f7fc" />
      <rect x="61.5" y="44" width="5" height="12" rx="2.5" fill="#34d399" />
    </svg>
  )
}

const projects: Project[] = [
  {
    id: 'purgefm',
    title: 'PurgeFM',
    tag: 'Express · PostgreSQL',
    desc: {
      en: 'Spotify playback normalizer & Last.fm scrobbler.',
      한국어: 'Spotify 트랙 정규화 및 Last.fm 스크로블링',
    },
    url: 'https://purgefm.onrender.com',
    repoUrl: 'https://github.com/godly-mlk/PurgeFM',
    icon: <PurgeFmIcon />,
  },
]

function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [copied, setCopied] = useState(false)

  const handleTileSpotlight = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const gx = e.clientX - rect.left
    const gy = e.clientY - rect.top
    e.currentTarget.style.setProperty('--gx', `${gx}px`)
    e.currentTarget.style.setProperty('--gy', `${gy}px`)
  }

  const handleTilt = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    e.currentTarget.style.setProperty('--rx', `${-y * 22}deg`)
    e.currentTarget.style.setProperty('--ry', `${x * 22}deg`)
    e.currentTarget.style.setProperty('--gx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--gy', `${e.clientY - rect.top}px`)
  }

  const resetTilt = (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg')
    e.currentTarget.style.setProperty('--ry', '0deg')
  }

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(DISCORD_HANDLE)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="bento-grid">
      <section className="bento-tile profile-tile" onMouseMove={handleTileSpotlight}>
        <div className="top-bar">
          <span className="status-badge">
            <span className="dot" /> Online
          </span>
          <div className="lang-switch" role="group" aria-label="Language switch">
            <button
              type="button"
              className={lang === 'en' ? 'active' : ''}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === '한국어' ? 'active' : ''}
              onClick={() => setLang('한국어')}
            >
              한국어
            </button>
          </div>
        </div>

        <header className="profile-header">
          <img src="/profile.jpg" alt="mlk avatar" className="avatar" />
          <div>
            <h1>Hi, It's mlk!</h1>
            <p className="subtitle">
              {lang === 'en'
                ? 'Full-stack Developer, Audiophile.'
                : '풀스택 개발자, 음악 애호가.'}
            </p>
          </div>
        </header>

        <p className="bio-text">
          {lang === 'en'
            ? 'Building clean web apps and obsessing over lossless sound & scrobble stats.'
            : '깔끔한 웹 서비스를 만들고, 좋은 사운드와 음악 기록에 진심이에요.'}
        </p>

        <div className="links">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`link-chip ${link.id}`}
            >
              <img src={link.icon} alt="" aria-hidden="true" className="chip-icon" />
              <span>{link.label} ↗</span>
            </a>
          ))}

          <button
            type="button"
            onClick={handleCopyDiscord}
            title={lang === 'en' ? 'Click to copy Discord handle' : '클릭하면 디스코드 아이디가 복사 돼요!'}
            className={`link-chip discord-chip ${copied ? 'copied' : ''}`}
          >
            <img src="/discord.png" alt="" aria-hidden="true" className="chip-icon" />
            <span>
              {copied
                ? lang === 'en'
                  ? 'Copied!'
                  : '복사 완료!'
                : `Discord · ${DISCORD_HANDLE}`}
            </span>
          </button>
        </div>

        <div className="stack-section">
          <h2>{lang === 'en' ? 'Usually works with :' : '이런 도구로 개발해요 :'}</h2>
          <div className="stack-list">
            {techStack.map((item) => (
              <span key={item.name} className="stack-chip">
                <img src={item.icon} alt="" aria-hidden="true" className="stack-icon" />
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="bento-right">
        <a
          href={SPOTIFY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bento-tile spotify-3d-card"
          onMouseMove={handleTilt}
          onMouseLeave={resetTilt}
        >
          <img src="/spotify.webp" alt="Spotify" className="spotify-3d-img" />
          <div className="spotify-3d-info">
            <span className="spotify-label">My Spotify ↗</span>
            <p>
              {lang === 'en'
                ? 'Check out my playlists !'
                : '플레이리스트 구경 가요 !'}
            </p>
          </div>
        </a>

        <section className="bento-tile projects-tile" onMouseMove={handleTileSpotlight}>
          <h2>{lang === 'en' ? 'Projects' : '프로젝트'}</h2>
          <div className="project-list">
            {projects.map((project) => (
              <div
                key={project.id}
                role="link"
                tabIndex={0}
                className="project-card"
                onClick={() => window.open(project.url, '_blank', 'noopener,noreferrer')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    window.open(project.url, '_blank', 'noopener,noreferrer')
                  }
                }}
              >
                <div className="project-icon-wrap">{project.icon}</div>
                <div className="project-body">
                  <div className="project-top">
                    <h3>{project.title} ↗</h3>
                    <div className="project-actions">
                      <span className="tech-tag">{project.tag}</span>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-repo-btn"
                          title={lang === 'en' ? 'View source on GitHub' : 'GitHub 저장소 보기'}
                          aria-label={`${project.title} GitHub repository`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img src="/github-light.svg" alt="" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p>{project.desc[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bento-tile vibe-tile" onMouseMove={handleTileSpotlight}>
          <div className="vibe-header">
            <span className="vibe-kicker">
              {lang === 'en' ? 'PHILOSOPHY' : '개발 철학'}
            </span>
            <span className="vibe-eq" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
          <p className="vibe-text">
            {lang === 'en'
              ? 'Thoughtful architecture and clean structure behind every build.'
              : '모든 결과물 뒤에 단단한 구조와 아키텍처를 담습니다 ♥'}
          </p>
        </section>
      </div>
    </main>
  )
}

export default App