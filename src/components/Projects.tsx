'use client'

import { useMemo, useState } from 'react'

type Project = {
  id: string
  name: string
  area: string
  stack: string
  technologies: string[]
  description: string
  link?: string
}

const PROJECTS: Project[] = [
  { id: '01', name: 'AWS Cloud Migration & Infrastructure Automation', area: 'Cloud / DevOps', stack: 'Infrastructure automation', technologies: ['AWS EC2', 'RDS', 'S3', 'IAM', 'VPC', 'Terraform', 'Ansible', 'MySQL'], description: 'Migrated a WordPress application and MySQL database to AWS with repeatable infrastructure and server configuration.', link: 'https://github.com/ebzeal/wordpress-migration-to-aws' },
  { id: '02', name: 'AWS Auto Scaling & High Availability', area: 'Cloud / DevOps', stack: 'Cloud architecture', technologies: ['EC2', 'ALB', 'Auto Scaling Groups', 'CloudWatch', 'Terraform'], description: 'Designed an elastic web application infrastructure that adjusts compute capacity according to demand.', link: 'https://github.com/ebzeal/AWS-Auto-Scaling-Web-Application' },
  { id: '03', name: 'CI/CD Automation & Container Deployment', area: 'Cloud / DevOps', stack: 'CI/CD & containers', technologies: ['Jenkins', 'GitHub Actions', 'Docker', 'ECS', 'ECR', 'Terraform'], description: 'Automated the path from application source code to containerized AWS deployment.', link: 'https://github.com/ebzeal/aws-jenkins-deployment' },
  { id: '04', name: 'Kubernetes & Cloud-Native Infrastructure', area: 'Cloud / DevOps', stack: 'Cloud-native infrastructure', technologies: ['Amazon EKS', 'Kubernetes', 'Helm', 'Prometheus', 'Grafana', 'CloudWatch'], description: 'Deployed and operated containerized workloads on a managed Kubernetes platform.', link: 'https://github.com/ebzeal/cloud-enterprise-capstone' },
  { id: '05', name: 'Voice-Enabled Inventory Management', area: 'AI & Automation', stack: 'Voice automation', technologies: ['n8n', 'Voice agent', 'Workflow automation'], description: 'Built inventory-management automation with a conversational voice interface.', link: 'https://www.linkedin.com/feed/update/urn:li:activity:7530951913773834241/' },
  { id: '06', name: 'Telephone Voice Customer Support', area: 'AI & Automation', stack: 'Voice automation', technologies: ['n8n', 'Voice agent', 'Telephony integration'], description: 'Built a telephone-based voice customer support experience for a computer hardware store.' },
  { id: '07', name: 'AI-Powered Digital Twin', area: 'AI Engineering', stack: 'RAG application', technologies: ['Python', 'LangChain', 'RAG'], description: 'Built a conversational portfolio assistant that answers questions about professional experience and expertise.', link: 'https://github.com/ebzeal/portfolio' },
  { id: '08', name: 'Agentic AI Customer Support System', area: 'AI Engineering', stack: 'Multi-agent systems', technologies: ['Python', 'Django', 'LangChain', 'Claude API', 'Gemini API', 'ChromaDB', 'MySQL', 'SSE'], description: 'Built a multi-agent support system for inquiries, order tracking, refunds and fraud-risk workflows.', link: 'https://github.com/ebzeal/AgentWorks' },
  { id: '09', name: 'MediNotes Pro', area: 'AI Engineering', stack: 'Generative AI', technologies: ['AI-assisted medical document generation'], description: 'Developed an AI medical documentation application focused on generating medical document drafts.', link: 'https://www.linkedin.com/in/ebzeal/' },
  { id: '10', name: 'FIFA World Cup Predictor', area: 'Data & AI', stack: 'Data science', technologies: ['Python', 'pandas', 'Ranking API', 'Simulation engine'], description: 'Built a data-driven football tournament predictor using team ranking information and simulation.' },
]

function Filter({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="flex flex-col gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 normal-case tracking-normal text-sm text-slate-200 outline-none transition focus:border-sky-400">
        <option value="">All {label.toLowerCase()}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  )
}

export function Projects() {
  const [technology, setTechnology] = useState('')
  const [stack, setStack] = useState('')
  const [area, setArea] = useState('')
  const technologies = useMemo(() => Array.from(new Set(PROJECTS.flatMap((project) => project.technologies))).sort(), [])
  const stacks = useMemo(() => Array.from(new Set(PROJECTS.map((project) => project.stack))).sort(), [])
  const areas = useMemo(() => Array.from(new Set(PROJECTS.map((project) => project.area))).sort(), [])
  const projects = PROJECTS.filter((project) => (!technology || project.technologies.includes(technology)) && (!stack || project.stack === stack) && (!area || project.area === area))

  return (
    <section className="py-24 px-6" id="projects">
      <div className="mx-auto max-w-6xl">
        <p className="section-label">Independent portfolio</p>
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-100 md:text-4xl">Projects, across the stack</h2>
            <p className="mt-4 max-w-2xl text-slate-400">Explore independent work in cloud infrastructure, automation, AI engineering and data-driven applications.</p>
          </div>
          <p className="text-sm text-slate-500">{projects.length} of {PROJECTS.length} projects</p>
        </div>

        <div className="mb-10 grid gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4 sm:grid-cols-3">
          <Filter label="Area" value={area} onChange={setArea} options={areas} />
          <Filter label="Technical stack" value={stack} onChange={setStack} options={stacks} />
          <Filter label="Technology" value={technology} onChange={setTechnology} options={technologies} />
        </div>

        {projects.length ? (
          <ul className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.id}>
                <article className="card-hover flex h-full flex-col rounded-xl border border-slate-700/60 bg-slate-900/40 p-6">
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <span className="font-mono text-sm text-slate-500">{project.id}</span>
                    <span className="rounded-full bg-sky-400/10 px-2.5 py-1 text-xs font-medium text-sky-300">{project.area}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-100">{project.name}</h3>
                  <p className="mt-2 text-sm text-sky-400">{project.stack}</p>
                  <p className="mt-4 flex-1 text-sm leading-6 text-slate-400">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((item) => <span key={item} className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">{item}</span>)}
                  </div>
                  {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-6 text-sm font-medium text-sky-400 transition hover:text-sky-300">View project <span aria-hidden="true">→</span></a>}
                </article>
              </li>
            ))}
          </ul>
        ) : <p className="rounded-xl border border-dashed border-slate-700 py-12 text-center text-slate-400">No projects match these filters.</p>}
      </div>
    </section>
  )
}
