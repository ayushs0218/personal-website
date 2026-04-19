import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  Download,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  Workflow,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BorderBeam } from "@/components/magicui/border-beam";
import { MagicCard } from "@/components/magicui/magic-card";

const supportPillars = [
  {
    icon: Wrench,
    title: "IT Support",
    description:
      "Remote and in-person troubleshooting across users, devices, software, and access workflows.",
  },
  {
    icon: Workflow,
    title: "Data Science",
    description:
      "A growing focus on data-driven thinking, analysis, and technical problem solving across modern workflows.",
  },
  {
    icon: Briefcase,
    title: "Automation",
    description:
      "Power Automate and Copilot Studio workflows that reduce repetitive tasks and improve internal knowledge access.",
  },
];

const quickStats = [
  { label: "Current", value: "Bay Cities" },
  { label: "Focus", value: "Data Science" },
  { label: "Background", value: "Computer Science" },
];

const experience = [
  {
    period: "2023 - Present",
    company: "Bay Cities Container",
    role: "IT Tier 1 Support Technician",
    summary:
      "Supporting users with helpdesk issues, Active Directory access, asset management, provisioning, and day-to-day technical troubleshooting.",
  },
  {
    period: "2022 - 2023",
    company: "Jet Propulsion Laboratory",
    role: "Student Software Engineer",
    summary:
      "Modernized VR Trek for OpenXR, redesigned interface flows, and worked with NASA JPL API data to create immersive 3D moon terrain experiences.",
  },
  {
    period: "2023",
    company: "S. Sharma Tax Inc.",
    role: "Data Entry Clerk",
    summary:
      "Handled secure file uploads, client information updates, and communication throughout tax submission workflows.",
  },
];

const projects = [
  {
    title: "VR Trek",
    subtitle: "NASA Jet Propulsion Laboratory",
    period: "2022 - 2023",
    href: "https://ascent.cysun.org/project/project/view/202",
    repoHref: "https://github.com/LyJacky/VR-Trek",
    image: "VR Trek.jpg",
    summary: [
      "The VR Trek Project is a virtual reality application that lets users explore NASA planetary data from the Solar System Treks platform, including 3D terrain and satellite imagery of Mars. The prototype was built in Unity with SteamVR for HTC Vive headsets, allowing users to view Mars, toggle data layers, measure distance and elevation, and highlight areas for closer analysis.",
      "The goal of the project was to modernize the experience using tools like Unity and OpenXR so it could support multiple VR headsets, including Oculus devices, and be more flexible for future expansion. Long term, the platform could expand beyond Mars to other planetary bodies like the Moon, making it a stronger tool for collaborative visualization, research, and education.",
    ],
  },
  {
    title: "Power BI Reporting",
    subtitle: "Dashboards and data visibility",
    period: "In Progress",
    href: null,
    repoHref: null,
    image: null,
    summary:
      "Currently working on Power BI reporting and dashboard development in my current occupation.",
  },
  {
    title: "Automation",
    subtitle: "Workflows, scripting, and process improvement",
    period: "In Progress",
    href: null,
    repoHref: null,
    image: null,
    summary:
      "Currently working on automation and workflow improvement in my current occupation.",
  },
];

const strengths = [
  {
    title: "IT Support & Administration",
    summary:
      "Ticketing systems, hardware/software troubleshooting, remote support, onboarding/offboarding, and Microsoft user administration across Active Directory, Entra ID, and Admin Centers.",
  },
  {
    title: "Data & Visualization (Power BI)",
    summary:
      "Dashboard creation, data modeling, reporting, and actionable insights from business data.",
  },
  {
    title: "Automation, Scripting & Development",
    summary:
      "Power Automate, Python, PowerShell, JavaScript, Node.js, C#, and SQL for workflow optimization, integration, and solution building.",
  },
];

const highlights = [
  "Built Copilot Agents for department-specific AI knowledge bases.",
  "Used Power Automate to streamline user workflows and increase efficiency.",
  "Graduated Cum Laude from Cal State LA with a 3.6 GPA in Computer Science.",
];

const sectionNavItems = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "toolkit", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const contactLinks = [
  {
    label: "Email",
    value: "ayush.m.singh01@gmail.com",
    href: "mailto:ayush.m.singh01@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ayushmsingh",
    href: "https://www.linkedin.com/in/ayushmsingh/",
    icon: Link2,
  },
  {
    label: "Location",
    value: "El Monte, CA",
    href: null,
    icon: MapPin,
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const typedSequence = [
  { text: "I", delay: 120 },
  { text: "IT", delay: 115 },
  { text: "IT ", delay: 95 },
  { text: "IT S", delay: 95 },
  { text: "IT Su", delay: 90 },
  { text: "IT Sup", delay: 90 },
  { text: "IT Supp", delay: 90 },
  { text: "IT Suppo", delay: 90 },
  { text: "IT Support", delay: 120 },
  { text: "IT Support.", delay: 240 },
  { text: "IT Support. ", delay: 95 },
  { text: "IT Support. D", delay: 95 },
  { text: "IT Support. Da", delay: 90 },
  { text: "IT Support. Dat", delay: 90 },
  { text: "IT Support. Data", delay: 100 },
  { text: "IT Support. Data ", delay: 90 },
  { text: "IT Support. Data S", delay: 90 },
  { text: "IT Support. Data Sc", delay: 90 },
  { text: "IT Support. Data Sci", delay: 90 },
  { text: "IT Support. Data Scie", delay: 90 },
  { text: "IT Support. Data Scien", delay: 90 },
  { text: "IT Support. Data Scienc", delay: 90 },
  { text: "IT Support. Data Science", delay: 120 },
  { text: "IT Support. Data Science.", delay: 260 },
  { text: "IT Support. Data Science. ", delay: 95 },
  { text: "IT Support. Data Science. A", delay: 95 },
  { text: "IT Support. Data Science. Au", delay: 90 },
  { text: "IT Support. Data Science. Aut", delay: 90 },
  { text: "IT Support. Data Science. Auto", delay: 90 },
  { text: "IT Support. Data Science. Autom", delay: 90 },
  { text: "IT Support. Data Science. Automa", delay: 90 },
  { text: "IT Support. Data Science. Automat", delay: 90 },
  { text: "IT Support. Data Science. Automatt", delay: 240 },
  { text: "IT Support. Data Science. Automat", delay: 220 },
  { text: "IT Support. Data Science. Automati", delay: 110 },
  { text: "IT Support. Data Science. Automatio", delay: 110 },
  { text: "IT Support. Data Science. Automation", delay: 170 },
  { text: "IT Support. Data Science. Automation.", delay: 520 },
];

function ScrollSection({
  children,
  className = "",
  id,
  offset = ["start 0.9", "end 0.2"],
  sectionRef,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.82, 1], [0.22, 1, 1, 0.62]);
  const y = useTransform(scrollYProgress, [0, 1], [72, -42]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 1], [0.95, 1, 0.965]);

  return (
    <motion.section
      id={id}
      ref={(node) => {
        ref.current = node;
        if (typeof sectionRef === "function") {
          sectionRef(node);
        } else if (sectionRef) {
          sectionRef.current = node;
        }
      }}
      className={className}
      style={{ opacity, y, scale }}
    >
      {children}
    </motion.section>
  );
}

export default function AppShell() {
  const landingRef = useRef(null);
  const experienceRef = useRef(null);
  const projectsRef = useRef(null);
  const toolkitSectionRef = useRef(null);
  const toolkitRef = useRef(null);
  const contactRef = useRef(null);
  const [openProject, setOpenProject] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const [typedHeadline, setTypedHeadline] = useState("");
  const { scrollYProgress: landingProgress } = useScroll({
    target: landingRef,
    offset: ["start start", "end start"],
  });
  const landingY = useTransform(landingProgress, [0, 1], [0, -64]);
  const landingOpacity = useTransform(landingProgress, [0, 0.7, 1], [1, 0.93, 0.82]);
  const landingHeadlineY = useTransform(landingProgress, [0, 1], [0, -44]);
  const landingHeadlineScale = useTransform(landingProgress, [0, 1], [1, 0.935]);

  useEffect(() => {
    let index = 0;
    let timeoutId;

    const runStep = () => {
      const step = typedSequence[index];
      if (!step) {
        return;
      }

      setTypedHeadline(step.text);
      index += 1;

      if (index < typedSequence.length) {
        timeoutId = window.setTimeout(runStep, step.delay);
      }
    };

    timeoutId = window.setTimeout(runStep, 120);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const sectionRefs = [
      { id: "home", ref: landingRef },
      { id: "experience", ref: experienceRef },
      { id: "projects", ref: projectsRef },
      { id: "toolkit", ref: toolkitSectionRef },
      { id: "contact", ref: contactRef },
    ];

    const updateActiveSection = () => {
      const viewportCenter = window.innerHeight / 2;
      let nearestSection = "home";
      let nearestDistance = Number.POSITIVE_INFINITY;

      sectionRefs.forEach(({ id, ref }) => {
        const element = ref.current;
        if (!element) {
          return;
        }

        const rect = element.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestSection = id;
        }
      });

      setActiveSection(nearestSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const scrollToSection = (element, mode = "center") => {
    if (!element) {
      return;
    }

    if (mode === "top") {
      const absoluteTop = window.scrollY + element.getBoundingClientRect().top;
      window.scrollTo({ top: Math.max(0, absoluteTop - 24), behavior: "smooth" });
      return;
    }

    const rect = element.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const targetTop = Math.max(
      0,
      absoluteTop - (window.innerHeight - rect.height) / 2,
    );

    window.scrollTo({
      top: targetTop,
      behavior: "smooth",
    });
  };

  const scrollToToolkit = () => {
    scrollToSection(toolkitRef.current);
  };

  const scrollToExperience = () => {
    scrollToSection(experienceRef.current);
  };

  const handleSidebarNavigation = (sectionId) => {
    if (sectionId === "home") {
      scrollToSection(landingRef.current, "top");
      return;
    }

    if (sectionId === "experience") {
      scrollToExperience();
      return;
    }

    if (sectionId === "projects") {
      scrollToSection(projectsRef.current);
      return;
    }

    if (sectionId === "toolkit") {
      scrollToToolkit();
      return;
    }

    if (sectionId === "contact") {
      scrollToSection(contactRef.current);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(220,38,38,0.075),_transparent_26%),linear-gradient(180deg,_#070707_0%,_#0b0b0c_42%,_#101012_100%)] text-zinc-50">
      {lightboxImage ? (
        <button
          type="button"
          aria-label="Close image preview"
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
          onClick={() => setLightboxImage(null)}
        >
          <img
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            className="max-h-[88vh] w-auto max-w-[92vw] rounded-2xl border border-white/10 bg-black object-contain shadow-2xl shadow-black/50"
          />
        </button>
      ) : null}

      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.06]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(239,68,68,0.135),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(148,163,184,0.14),transparent_28%),radial-gradient(circle_at_70%_80%,rgba(244,244,245,0.08),transparent_30%),radial-gradient(circle_at_20%_75%,rgba(239,68,68,0.075),transparent_24%)]" />

      <aside className="fixed left-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block">
        <div className="px-1 py-2">
          <div className="space-y-1">
            {sectionNavItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSidebarNavigation(item.id)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm transition ${
                    isActive
                      ? "bg-white/8 text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full transition ${
                      isActive ? "bg-red-400 shadow-[0_0_12px_rgba(248,113,113,0.5)]" : "bg-zinc-700"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-4 pb-16 sm:px-6 lg:px-8 lg:pl-32 xl:pl-36">
        <motion.section
          ref={landingRef}
          id="home"
          className="landing-screen relative flex min-h-screen flex-col py-3 md:min-h-[680px] md:py-4 lg:h-auto lg:min-h-screen lg:justify-between"
          style={{ y: landingY, opacity: landingOpacity }}
        >
          <nav className="mb-4 grid flex-none grid-cols-[1fr_auto] items-center rounded-full border border-white/12 bg-black/30 px-4 py-2.5 backdrop-blur md:mb-5 md:px-6 lg:mb-7 lg:grid-cols-[1fr_auto_1fr]">
            <motion.div
              className="flex items-center gap-3 lg:col-start-2 lg:justify-self-center"
              initial={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
            >
              <div>
                <motion.p
                  className="text-sm font-semibold tracking-[0.24em] text-zinc-200 uppercase md:text-[0.95rem] lg:text-[1.05rem]"
                  initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                  animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 0.78, ease: "easeOut", delay: 0.42 }}
                >
                  Ayush Singh
                </motion.p>
                <motion.p
                  className="text-xs text-zinc-400 md:text-sm"
                  initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                  animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                  transition={{ duration: 0.72, ease: "easeOut", delay: 1.15 }}
                >
                  Tier 1 Support Technician
                </motion.p>
              </div>
            </motion.div>

            <div className="flex items-center justify-self-end gap-3 lg:hidden">
              <button
                className="cursor-pointer text-sm text-zinc-300 transition hover:text-white"
                onClick={scrollToExperience}
                type="button"
              >
                Experience
              </button>
              <a
                className="text-sm text-zinc-300 transition hover:text-white"
                href="#contact"
              >
                Contact
              </a>
            </div>
          </nav>

          <div className="grid min-h-0 flex-1 content-center items-start gap-4 lg:gap-5">
            <motion.div
              className="space-y-3.5 lg:space-y-4"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <AnimatedShinyText className="text-sm font-medium text-zinc-300">
                  Bridging support, data science, automation, and software engineering.
                </AnimatedShinyText>
              </div>

              <motion.div
                className="grid items-center gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(220px,0.65fr)] lg:gap-3 xl:gap-4"
                style={{ y: landingHeadlineY, scale: landingHeadlineScale }}
              >
                <div className="space-y-4">
                  <div className="space-y-3">
                    <h1 className="font-display w-full text-[2.05rem] font-semibold leading-[1.02] tracking-[-0.03em] text-zinc-50 sm:text-[2.55rem] lg:text-[3.2rem] xl:text-[3.45rem]">
                    {typedHeadline}
                    <span className="ml-1 inline-block h-[0.9em] w-[0.08em] translate-y-1 bg-zinc-200/80 animate-pulse" />
                  </h1>
                  </div>
                  <p className="max-w-2xl text-sm leading-6 text-zinc-300 sm:text-base lg:text-[1rem]">
                    I&apos;m Ayush Singh, an IT Tier 1 Support Technician with a Computer Science background, 
                    specializing in user support, technical issue resolution, 
                    and workflow optimization through data science and automation.
                  </p>
                </div>

                <motion.div
                  className="mx-auto w-full max-w-[240px] lg:mx-0 lg:justify-self-start xl:max-w-[270px]"
                  initial={{ opacity: 0, x: 20, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.22, ease: "easeOut", delay: 0.2 }}
                >
                  <MagicCard className="overflow-hidden rounded-full border border-white/10 bg-black/25 p-2.5 shadow-2xl shadow-black/20">
                    <img
                      src={assetUrl("profile.jpg")}
                      alt="Ayush Singh portrait"
                      className="aspect-square w-full rounded-full object-cover object-center"
                    />
                  </MagicCard>
                </motion.div>
              </motion.div>

              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="group" onClick={scrollToExperience}>
                  Explore Experience
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href={assetUrl("Ayush-Singh-Resume.docx")} download>
                    Resume
                  </a>
                </Button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              >
                <MagicCard className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/45 p-4 shadow-2xl shadow-black/25 backdrop-blur-xl">
                  <BorderBeam duration={8} />
                  <div className="mb-3 flex items-center justify-between">
                    <Badge className="rounded-full bg-black/35 text-zinc-200 hover:bg-black/45">
                      Live Portfolio
                    </Badge>
                    <span className="text-sm text-zinc-400">2026</span>
                  </div>

                  <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
                      <div className="space-y-2.5">
                        <h2 className="text-xl font-semibold tracking-tight text-white lg:text-2xl">
                        Current focus and growth.
                        </h2>
                        <p className="text-sm leading-6 text-zinc-300">
                        A live snapshot of what I&apos;m building, learning, and
                        improving right now.
                        </p>

                      <div className="grid grid-cols-3 gap-2 pt-1">
                        {quickStats.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-2xl border border-white/10 bg-black/20 px-3 py-3 text-center"
                          >
                            <p className="text-[0.65rem] uppercase tracking-[0.16em] text-zinc-500">
                              {item.label}
                            </p>
                            <p className="mt-1 text-sm font-medium text-zinc-100">
                              {item.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-2.5 md:grid-cols-3 xl:grid-cols-3">
                      {supportPillars.map((pillar) => {
                        const Icon = pillar.icon;
                        return (
                          <div
                            key={pillar.title}
                            className="rounded-[1.4rem] border border-white/10 bg-black/25 p-3"
                          >
                            <div className="flex items-start gap-2.5">
                              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-white/8 text-zinc-200">
                                <Icon className="h-4.5 w-4.5" />
                              </div>
                              <div className="space-y-1">
                                <h3 className="text-sm font-semibold text-white">
                                  {pillar.title}
                                </h3>
                                <p className="text-xs leading-5 text-zinc-300">
                                  {pillar.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </MagicCard>
              </motion.div>

              <div className="grid gap-3 sm:grid-cols-3">
                {highlights.map((item) => (
                  <MagicCard
                    key={item}
                    className="rounded-3xl border border-white/10 bg-black/25 p-3"
                  >
                    <p className="text-xs leading-5 text-zinc-200 sm:text-sm">{item}</p>
                  </MagicCard>
                ))}
              </div>
            </motion.div>
          </div>

        </motion.section>

        <ScrollSection
          id="experience"
          sectionRef={experienceRef}
          className="space-y-5 py-5 lg:py-6"
        >
          <div className="max-w-3xl space-y-3">
            <Badge
              variant="outline"
              className="rounded-full border-white/12 bg-black/30 px-6 py-2 text-base text-zinc-200"
            >
              Experience
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              Work across support, systems, and automation.
            </h2>
            <p className="text-base leading-8 text-zinc-300">
              Experience in IT support, workflow automation, and technical
              operations.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {experience.map((item, index) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <MagicCard className="h-full rounded-[1.75rem] border border-white/10 bg-black/25 p-6">
                  <p className="mb-4 text-sm font-medium tracking-[0.18em] text-red-200 uppercase">
                    {item.period}
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {item.company}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-zinc-400">
                    {item.role}
                  </p>
                  <p className="mt-5 leading-7 text-zinc-300">
                    {item.summary}
                  </p>
                </MagicCard>
              </motion.div>
            ))}
          </div>
        </ScrollSection>

        <ScrollSection
          id="projects"
          sectionRef={projectsRef}
          className="space-y-5 py-5 lg:py-6"
        >
          <div className="max-w-3xl space-y-3">
            <Badge
              variant="outline"
              className="rounded-full border-white/12 bg-black/30 px-6 py-2 text-base text-zinc-200"
            >
              Projects
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              What I&apos;m building and exploring next.
            </h2>
            <p className="text-base leading-8 text-zinc-300">
              Work in automation, reporting, and technical problem solving that
              reflects the direction I&apos;m growing in.
            </p>
          </div>

          <div className="grid gap-4">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <MagicCard className="rounded-[1.75rem] border border-white/10 bg-black/25 p-6">
                  <button
                    type="button"
                    className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                    onClick={() =>
                      setOpenProject((current) =>
                        current === project.title ? null : project.title,
                      )
                    }
                  >
                    <div>
                      <h3 className="text-2xl font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium tracking-[0.18em] text-zinc-400 uppercase">
                        {project.subtitle}
                      </p>
                      <p className="mt-2 text-sm text-zinc-500">
                        {project.period}
                      </p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-zinc-400 transition-transform ${
                        openProject === project.title ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openProject === project.title ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      {project.image ? (
                        <div className="mt-5 flex justify-center">
                          <button
                            type="button"
                            className="cursor-zoom-in"
                            onClick={() =>
                              setLightboxImage({
                                src: assetUrl(project.image),
                                alt: `${project.title} preview`,
                              })
                            }
                          >
                            <img
                              src={assetUrl(project.image)}
                              alt={`${project.title} preview`}
                              className="max-h-80 w-full max-w-3xl rounded-2xl border border-white/10 bg-black/30 object-contain"
                            />
                          </button>
                        </div>
                      ) : null}
                      <div className="mt-5 space-y-3">
                        {Array.isArray(project.summary) ? (
                          project.summary.map((paragraph) => (
                            <p key={paragraph} className="leading-7 text-zinc-300">
                              {paragraph}
                            </p>
                          ))
                        ) : (
                          <p className="leading-7 text-zinc-300">
                            {project.summary}
                          </p>
                        )}
                      </div>
                      {project.href || project.repoHref ? (
                        <div className="mt-4 flex flex-col items-start gap-3">
                          {project.href ? (
                            <a
                              className="inline-flex items-center text-sm font-medium text-zinc-200 transition hover:text-white"
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              View Project
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </a>
                          ) : null}
                          {project.repoHref ? (
                            <a
                              className="inline-flex items-center text-sm font-medium text-zinc-200 transition hover:text-white"
                              href={project.repoHref}
                              target="_blank"
                              rel="noreferrer"
                            >
                              View GitHub
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </motion.div>
                  ) : null}
                </MagicCard>
              </motion.div>
            ))}
          </div>
        </ScrollSection>

        <div id="toolkit" className="scroll-mt-8" />

        <ScrollSection
          sectionRef={toolkitSectionRef}
          className="grid items-start gap-5 py-5 lg:grid-cols-[0.95fr_1.05fr] lg:py-6"
        >
          <div className="space-y-3">
            <Badge
              variant="outline"
              className="rounded-full border-white/12 bg-black/30 px-6 py-2 text-base text-zinc-200"
            >
              Education
            </Badge>
            <MagicCard className="rounded-[2rem] border border-white/10 bg-black/25 p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/8 text-zinc-200">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    California State University,
                    <br />
                    Los Angeles
                  </h3>
                </div>
              </div>
              <p className="text-lg font-medium text-zinc-100">
                B.S. in Computer Science
              </p>
              <p className="mt-4 leading-8 text-zinc-300">
                3.6 GPA · Cum Laude · Dean&apos;s List (6 semesters)
              </p>
              <p className="mt-3 leading-8 text-zinc-300">
                Focused on systems, scripting, and data fundamentals, skills I
                now apply in helpdesk operations, Power BI reporting, and
                workflow automation.
              </p>
            </MagicCard>
          </div>

          <div className="space-y-3">
            <Badge
              variant="outline"
              className="rounded-full border-white/12 bg-black/30 px-6 py-2 text-base text-zinc-200"
            >
              Core Toolkit
            </Badge>
            <MagicCard
              ref={toolkitRef}
              className="rounded-[2rem] border border-white/10 bg-black/25"
            >
              <CardContent className="grid gap-3 p-6">
                {strengths.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4"
                  >
                    <p className="text-sm font-semibold text-zinc-100">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-zinc-300">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </CardContent>
            </MagicCard>
          </div>
        </ScrollSection>

        <ScrollSection
          id="contact"
          sectionRef={contactRef}
          className="space-y-3 py-5 lg:py-6"
        >
          <Badge
            variant="outline"
            className="rounded-full border-white/12 bg-black/30 px-6 py-2 text-base text-zinc-200"
          >
            Contact
          </Badge>
          <MagicCard className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 p-8 sm:p-10">
            <BorderBeam duration={9} reverse />
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-4">
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  Let's Connect
                </h2>
                <p className="max-w-xl leading-8 text-zinc-300">
                  Feel free to reach out directly, connect with me on LinkedIn, 
                  or download my resume to learn more about my experience.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <a href="mailto:ayush.m.singh01@gmail.com">
                      <Mail className="mr-2 h-4 w-4" />
                      Send Email
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <a href={assetUrl("Ayush-Singh-Resume.docx")} download>
                      <Download className="mr-2 h-4 w-4" />
                      Download Resume
                    </a>
                  </Button>
                </div>
              </div>

              <div className="grid gap-4">
                {contactLinks.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <MagicCard className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                      <div className="flex items-start gap-4">
                        <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/8 text-zinc-200">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs tracking-[0.18em] text-zinc-400 uppercase">
                            {item.label}
                          </p>
                          <p className="text-base font-medium text-zinc-100">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    </MagicCard>
                  );

                  if (!item.href) {
                    return <div key={item.label}>{content}</div>;
                  }

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.label === "LinkedIn" ? "_blank" : undefined}
                      rel={item.label === "LinkedIn" ? "noreferrer" : undefined}
                    >
                      {content}
                    </a>
                  );
                })}
              </div>
            </div>
          </MagicCard>
        </ScrollSection>
      </main>
    </div>
  );
}
