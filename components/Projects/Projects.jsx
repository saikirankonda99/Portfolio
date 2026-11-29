'use client'

import { useRef } from 'react'
import Image from 'next/image'
import pilotThumbnail from '@/public/images/agentic-ai-private-pilot-thumbnail.png'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import styles from './Projects.module.css'

const PROJECTS = [
  {
    id: 'ai-analytics',
    flagship: true,
    title: 'Sales Studio · Agentic AI Analytics Platform',
    description:
      'A private guided pilot that turns sales CSVs into deterministic calculations, charts and downloadable reports, with optional AI review. A separate administrator workflow generates and validates read-only SQL against an example database.',
    evidence: 'Sample-data checks cover customer/admin flows and CSV/Markdown exports. Engineering includes PostgreSQL persistence, durable jobs, execution telemetry, automated tests, monitoring and backup/restore tooling.',
    scope: 'Early pilot using fictional data. Real-customer reconciliation and connector acceptance remain pending. AI interpretations need human review; sample results are not customer outcomes or proof of enterprise readiness or regulatory certification.',
    tags: ['Python', 'SQL', 'FastAPI', 'LangGraph', 'OpenAI API', 'PostgreSQL', 'Streamlit', 'pandas', 'Plotly', 'Docker Compose', 'Google Cloud IAP', 'pytest', 'Playwright', 'GitHub Actions'],
    github: 'https://github.com/saikirankonda99/agentic-ai-analytics-platform',
  },
  {
    id: 'financial-risk',
    title: 'Financial Risk & Portfolio Analytics',
    description:
      'VaR and Monte Carlo risk models for a portfolio, with a fully automated data pipeline that keeps the numbers current.',
    tags: ['Python', 'Airflow', 'AWS'],
    github: 'https://github.com/saikirankonda99/financial-risk-dashboard',
  },
  {
    id: 'healthcare-claims',
    title: 'Healthcare Claims Analytics Pipeline',
    description:
      'Claims data pipeline with PII masking and data-governance controls built in from the start.',
    tags: ['Python', 'SQL', 'Data Governance'],
    github: 'https://github.com/saikirankonda99/healthcare-claims-analytics',
  },
  {
    id: 'anjali-boutique',
    title: 'Anjali Boutique',
    description:
      'E-commerce platform I built and run — web storefront, mobile app, and a FastAPI backend.',
    tags: ['Next.js', 'React Native', 'FastAPI'],
    github: 'https://github.com/saikirankonda99/anjali-boutique',
  },
]

function ArrowIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 6.5h9M8 3l3.5 3.5L8 10" />
    </svg>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  useScrollReveal(sectionRef)

  return (
    <section id="projects" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>

        <span className={styles.sectionLabel} data-reveal>Projects</span>

        <h2 className={styles.headline} data-reveal data-reveal-delay="0.08">
          Selected work.
        </h2>

        <div className={styles.grid}>
          {PROJECTS.map((p, i) => (
            <article
              key={p.id}
              className={`${styles.card} ${p.flagship ? styles.flagship : ''}`}
              data-reveal
              data-reveal-delay={String(0.06 + i * 0.1)}
            >
              {p.flagship && (
                <figure className={styles.projectCover}>
                  <Image
                    src={pilotThumbnail}
                    alt="Agentic AI Analytics Platform — Sales Studio. Private guided pilot. Fictional data; human-reviewed AI."
                    sizes="(max-width: 599px) calc(100vw - 106px), (max-width: 1279px) 80vw, 1042px"
                    className={styles.coverImage}
                  />
                  <figcaption className={styles.coverCaption}>
                    Illustrative cover · Fictional data · AI interpretations require human review
                  </figcaption>
                </figure>
              )}
              {p.flagship && (
                <span className={styles.flagshipBadge} aria-label="Flagship project">
                  Private guided pilot
                </span>
              )}

              <h3 className={styles.cardTitle}>{p.title}</h3>

              <p className={styles.cardDesc}>{p.description}</p>
              {p.evidence && <p className={styles.cardDesc}>{p.evidence}</p>}
              {p.scope && <p className={styles.pilotScope}>{p.scope}</p>}

              <ul className={styles.tags} aria-label="Technologies">
                {p.tags.map((tag) => (
                  <li key={tag} className={styles.tag}>{tag}</li>
                ))}
              </ul>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.githubLink}
              >
                View on GitHub
                <ArrowIcon />
              </a>
              {p.flagship && (
                <a href="#contact" className={styles.pilotLink}>
                  Ask about a guided session <ArrowIcon />
                </a>
              )}
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
