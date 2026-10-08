import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionHeader from '@/components/ui/SectionHeader'
import Badge from '@/components/ui/Badge'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'

/* ─── Projects data ──────────────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    number: '01',
    title: 'Car Detailing Business Website',
    description:
      'Website built for a local car detailing business. Includes service packages with pricing, an image gallery, and Google Maps integration. Built for speed, clear structure, and easy booking flow.',
    tags: ['Next.js', 'TailwindCSS', 'Google Maps', 'Vercel', 'Resend'],
    tagColors: ['cyan', 'cyan', 'indigo', 'slate', 'orange'] as const,
    status: 'Live',
    statusColor: 'emerald',
    githubUrl: 'https://github.com/Mare88888/car-detailing-website',
    liveUrl: 'https://ashine.si',
    accentColor: '#22D3EE',
    gradient: 'from-cyan-500/10 to-cyan-900/5',
  },
  {
    id: 2,
    number: '02',
    title: 'Personal Trainer Website',
    description:
      'Landing page for a personal trainer with transformation photos, service details, client testimonials, and an email signup form. Designed to make it easy for visitors to get in touch.',
    tags: ['Next.js', 'TailwindCSS', 'Resend', 'Responsive'],
    tagColors: ['cyan', 'cyan', 'orange', 'slate'] as const,
    status: 'Live',
    statusColor: 'emerald',
    githubUrl: 'https://github.com/Mare88888/personal-trainer-website',
    liveUrl: 'https://personal-trainer-website-ten.vercel.app/',
    accentColor: '#F97316',
    gradient: 'from-orange-500/10 to-orange-900/5',
  },
  {
    id: 3,
    number: '03',
    title: 'Date With Me',
    description:
      'Interactive date-invitation app. You create a link, send it, and the other person goes through six steps: yes/no, date and time, activity, details, a message, then confirmation. Answers are stored in PostgreSQL (Neon) and the app runs on Vercel. Includes a playful “No” button, dark mode, confetti at the end, and shareable links with Open Graph previews.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'TailwindCSS', 'Zod'],
    tagColors: ['cyan', 'indigo', 'green', 'slate', 'cyan', 'orange'] as const,
    status: 'Live',
    statusColor: 'emerald',
    githubUrl: 'https://github.com/Mare88888/AskOnDate',
    liveUrl: 'https://ask-on-date-lac.vercel.app/',
    accentColor: '#F472B6',
    gradient: 'from-rose-500/10 to-rose-900/5',
  },
]

/* ─── ProjectCard ────────────────────────────────────────────────────── */
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const statusColors = {
    emerald: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
    amber: 'bg-amber-400/10 text-amber-400 border-amber-400/20',
  }

  return (
    <AnimatedSection delay={index * 0.1} className="h-full">
      <article
        className="relative h-full glass-card rounded-2xl overflow-hidden flex flex-col group"
        aria-label={project.title}
      >
        {/* Gradient header area */}
        <div
          className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
          aria-hidden="true"
        >
          {/* Decorative number */}
          <span
            className="font-display font-black select-none opacity-[0.07] leading-none"
            style={{
              fontSize: 'clamp(6rem, 12vw, 9rem)',
              color: project.accentColor,
            }}
          >
            {project.number}
          </span>

          {/* Subtle animated glow on hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(ellipse at center, ${project.accentColor}12 0%, transparent 70%)`,
            }}
          />

          {/* Status badge */}
          <div className="absolute top-4 right-4">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border ${statusColors[project.statusColor as keyof typeof statusColors]
                }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${project.statusColor === 'emerald' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                  }`}
              />
              {project.status}
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="flex flex-col flex-1 p-6 sm:p-7">
          {/* Title */}
          <h3 className="font-display font-bold text-white text-xl leading-tight mb-3 group-hover:text-gradient transition-all duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">
            {project.description}
          </p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 mb-6" aria-label="Technologies used">
            {project.tags.map((tag, i) => (
              <Badge key={tag} color={project.tagColors[i]}>
                {tag}
              </Badge>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-3 pt-5 border-t border-white/[0.06]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors duration-200"
            >
              <Github size={15} aria-hidden="true" />
              GitHub
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live demo of ${project.title}`}
                className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 ml-auto"
                style={{ color: project.accentColor }}
              >
                Live Demo
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <span className="ml-auto text-xs text-slate-600 font-mono flex items-center gap-1.5">
                <ExternalLink size={12} aria-hidden="true" />
                Demo coming soon
              </span>
            )}
          </div>
        </div>
      </article>
    </AnimatedSection>
  )
}

/* ─── Projects Section ───────────────────────────────────────────────── */
export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 sm:py-32 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <SectionHeader
              label="04 // Projects"
              title="What I've Built"
              subtitle="A selection of projects - from real client work to personal explorations."
            />
            <a
              href="https://github.com/Mare88888"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-accent transition-colors duration-200 shrink-0 self-start sm:self-auto"
              aria-label="View all projects on GitHub"
            >
              <Github size={15} aria-hidden="true" />
              All projects
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </AnimatedSection>

        {/* Project grid: 3 columns on desktop */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
