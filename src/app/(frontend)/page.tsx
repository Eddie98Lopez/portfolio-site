import { generateMetadata } from './[slug]/page'
import { Section, SectionTitle, SectionContent } from '@/components/Section'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import { StaggerReveal } from '@/components/stagger-reveal'
import { getPayloadClient } from '@/lib/payload'
import { ProjectCard } from '@/components/ProjectsArchive'

async function page() {
  const payload = await getPayloadClient()

  const projects = await payload.find({
    collection: 'projects',
    depth: 1,
    limit: 12,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
      meta: true,
      featured: true,
    },
  })
  return (
    <div>
      <Section className="pt-0 lg:pt-16">
        <SectionTitle>
          Hi, I'm <br className="lg:hidden leading-[0]" />
          Eddie
        </SectionTitle>
        <SectionContent overlap={110}>
          <StaggerReveal
            delay={0.4}
            preset="slower"
            className="mx-auto max-w-3xl flex flex-col items-center gap-10"
          >
            <div className="w-80 lg:w-120 aspect-5/4 relative">
              <video
                autoPlay
                preload="auto"
                loop
                muted
                playsInline
                className="object-cover drop-shadow-lg drop-shadow-black/50 dark:drop-shadow-black/70 dark:drop-shadow-xl "
              >
                <source src="/heads-10s-v2.mov" type='video/quicktime; codecs="hvc1"' />
                <source src="/heads-10s.webm" type="video/webm" />
              </video>
            </div>
            <h3 className="text-display-small text-center -mt-10 text-balance">
              A Design Engineer for creative agencies
            </h3>
            {/* <p className="text-headline text-center">Discovery. Design. Development.</p> */}
            <p className="text-center text-lg text-pretty">
              I turn your brand identities into custom, modular web systems, so your designers can
              create freely and your team can say yes to custom web work.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="uppercase text-lg py-6 px-4 font-semibold tracking-wider"
                >
                  Let's Talk
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  size="lg"
                  className="uppercase text-lg py-6 px-4 font-semibold tracking-wider"
                  variant={'outline'}
                >
                  See the Work
                </Button>
              </Link>
            </div>
          </StaggerReveal>
        </SectionContent>
      </Section>
      <Section>
        <SectionTitle>Projects</SectionTitle>
        <SectionContent overlap={30} className="flex flex-col items-center gap-10 mx-auto">
          <h3 className="text-display-small text-center lg:-mt-10 text-balance">
            Some recent builds
          </h3>
          <p className="text-headline text-center max-w-2xl">and the thinking behind them.</p>
          <StaggerReveal
            preset="slower"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full container"
          >
            {projects.docs.map((project: ProjectCard) => (
              <div key={`project-card-${project.id}`} className="w-full overflow-hidden rounded-sm">
                <ProjectCard project={project} />
              </div>
            ))}
          </StaggerReveal>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                className="uppercase text-lg py-6 px-4 font-semibold tracking-wider"
              >
                Send Me the Brief
              </Button>
            </Link>
            <Link href="/projects">
              <Button
                size="lg"
                className="uppercase text-lg py-6 px-4 font-semibold tracking-wider"
                variant={'outline'}
              >
                View All Work
              </Button>
            </Link>
          </div>
        </SectionContent>
      </Section>
      <Section>
        <SectionTitle>About Me</SectionTitle>
        <SectionContent overlap={100}>
          <StaggerReveal
            preset="slower"
            className="max-w-3xl mx-auto gap-10 flex flex-col items-center"
          >
            {/* <div className="w-full max-w-100 aspect-1/1 drop-shadow-lg drop-shadow-black/40">
              <video autoPlay preload="auto" loop muted playsInline className="object-cover">
                <source src="/heads-10s-v2.mov" type='video/quicktime; codecs="hvc1"' />
                <source src="/heads-10s.webm" type="video/webm" />
              </video>
            </div> */}
            <div className="w-80 lg:w-150 aspect-5/4 relative rotate-3">
              <Image
                alt=" "
                src="/api/media/file/my-name-is.png"
                fill
                sizes="(min-width: 1024px) 480px, 320px"
                preload
                objectPosition="center"
                className="drop-shadow-lg drop-shadow-black/50 dark:drop-shadow-black/70 dark:drop-shadow-xl object-cover"
              />
            </div>
            <h3 className="text-display-small text-center -mt-8">Design Engineer</h3>
            <p className="text-headline text-center">What the heck is that?</p>
            <p className="text-center text-lg text-pretty">
              Someone who speaks Figma and code, so your design doesn't get butchered in dev. I plug
              into your agency for custom web projects, from discovery through launch, on fixed
              project pricing.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/about">
                <Button
                  variant={'link'}
                  size="lg"
                  className="underline uppercase font-bold text-lg"
                >
                  More about Eddie
                </Button>
              </Link>
            </div>
          </StaggerReveal>
        </SectionContent>
      </Section>
      <Section>
        <SectionTitle>Contact</SectionTitle>
        <SectionContent overlap={30} className="flex flex-col items-center gap-6 mx-auto">
          <h3 className="text-display-small max-w-3xl text-center text-balance">
            Don't turn that project down.
          </h3>
          <p className="text-headline text-center">Let's build it together.</p>
          <p className="text-lg text-center max-w-2xl text-pretty">
            If the custom web side is what's holding you back, send me the brief and I'll tell you
            honestly what it'll take. Hiring instead? My resume's right here.
          </p>
          <div className="flex justify-center items-center flex-wrap gap-4">
            <div>
              <Link
                className="flex flex-col items-center"
                href="/api/media/file/resume-oct-2026.pdf"
                download
              >
                <div className="relative aspect-1/1 w-full lg:size-100">
                  <Image
                    fill
                    alt="Illustration of a resume"
                    src={'/api/media/file/document.png'}
                    sizes="(min-width: 1024px) 480px, 320px"
                    className="object-cover drop-shadow-lg drop-shadow-black/50"
                  />
                </div>

                <Button variant={'link'}>Download Resume</Button>
              </Link>
            </div>
            <div>
              <Link className="flex flex-col items-center" href="mailto:eduardo@lopezed.com">
                <div className="relative aspect-1/1 w-full lg:size-100">
                  <Image
                    fill
                    alt="Illustration of an envelope"
                    sizes="(min-width: 1024px) 480px, 320px"
                    src={'/api/media/file/message.png'}
                    className="object-cover drop-shadow-lg drop-shadow-black/50 scale-77"
                  />
                </div>

                <Button variant={'link'}>eduardo@lopezed.com</Button>
              </Link>
            </div>
          </div>
        </SectionContent>
      </Section>
    </div>
  )
}

export default page

export { generateMetadata }
