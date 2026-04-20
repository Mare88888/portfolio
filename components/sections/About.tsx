import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { Code2, Zap, Target, Globe } from "lucide-react";

const traits = [
  {
    icon: Code2,
    label: "Clean Code",
    description:
      "Emphasis on readable, maintainable, and well-structured code across every project.",
  },
  {
    icon: Zap,
    label: "Performance First",
    description:
      "Building fast, optimized applications that deliver an exceptional user experience.",
  },
  {
    icon: Target,
    label: "Detail-Oriented",
    description:
      "Precision in UI implementation, functionality, and the edge cases that matter.",
  },
  {
    icon: Globe,
    label: "Shipping Real Products",
    description:
      "Focused on end-to-end delivery — from concept to deployed, live product.",
  },
];

/* ─── About ──────────────────────────────────────────────────────────── */
export default function About() {
  const today = new Date();
  const birthDate = new Date(2003, 4, 18); // Months are 0-indexed: 4 = May
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const hasHadBirthdayThisYear =
    monthDiff > 0 ||
    (monthDiff === 0 && today.getDate() >= birthDate.getDate());
  if (!hasHadBirthdayThisYear) {
    age -= 1;
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 sm:py-32 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* ── Left: Text content ─────────────────────────────────── */}
          <AnimatedSection direction="left">
            <SectionHeader
              label="01 // About"
              title="Who Am I?"
              className="mb-8"
            />

            <div className="space-y-5 text-slate-400 text-base sm:text-[1.0625rem] leading-relaxed">
              <p>
                I&apos;m a{" "}
                <span className="text-slate-200 font-medium">
                  {age}-year-old software developer
                </span>{" "}
                from the Maribor area, Slovenia, with a Bachelor&apos;s degree in
                Computer Science and Information Technology from the University
                of Maribor.
              </p>
              <p>
                My focus is on building{" "}
                <span className="text-slate-200 font-medium">
                  modern, high-quality web applications
                </span>{" "}
                that load fast, look clean, and solve real problems. I care
                about UI details, clear structure, and code that stays easy to
                maintain as a project grows.
              </p>
              <p>
                Whether I&apos;m building a client website or a full-stack app,
                I bring a{" "}
                <span className="text-slate-200 font-medium">
                  strong problem-solving mindset
                </span>{" "}
                and attention to detail to every part of the stack. I&apos;m
                looking for opportunities where I can keep improving and
                contribute to products that people actually use.
              </p>
              <p>
                Outside of coding, I&apos;m into fitness and building tools that
                help track and improve performance.
              </p>
            </div>

            {/* Status badge */}
            <div className="mt-8 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06]">
              <span
                className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                aria-hidden="true"
              />
              <span className="text-emerald-400 text-sm font-mono">
                Open to remote, relocation, and on-site roles.
              </span>
            </div>
          </AnimatedSection>

          {/* ── Right: Trait cards ─────────────────────────────────── */}
          <AnimatedSection direction="right" delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {traits.map(({ icon: Icon, label, description }, index) => (
                <AnimatedSection key={label} delay={0.1 + index * 0.08}>
                  <div className="glass-card rounded-xl p-5 h-full group cursor-default">
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/15 transition-colors duration-200">
                      <Icon
                        size={18}
                        className="text-accent"
                        aria-hidden="true"
                      />
                    </div>
                    {/* Content */}
                    <h3 className="font-display font-semibold text-white text-base mb-2">
                      {label}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
