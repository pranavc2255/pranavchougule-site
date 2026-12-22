import Image from 'next/image'
import Link from 'next/link'
import { ProfileLinks } from '@/components/ResearchContent'
import { hero, homeProjects, moreWork, publications, educationSummary } from '@/data/profile'

const external = (href: string) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

export default function HomePage() {
  return (
    <>
      <section id="home" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 md:pt-16 pb-12 md:pb-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Image src="/images/portrait.jpg" alt="Pranav Chougule" width={128} height={128} priority
                className="w-16 h-16 rounded-full object-cover shrink-0" style={{ objectPosition: 'center 25%' }} />
              <div>
                <h1 className="font-serif font-semibold text-navy leading-tight" style={{ fontSize: '1.75rem' }}>Pranav Chougule</h1>
                <p className="font-sans text-base text-stone">Ph.D. candidate, Drexel University</p>
              </div>
            </div>
            <p className="font-serif text-ink leading-tight mb-5" style={{ fontSize: 'clamp(2.1rem, 5vw, 3.4rem)', textWrap: 'balance' }}>
              {hero.headline}
            </p>
            <p className="font-sans text-lg text-stone leading-relaxed mb-5 max-w-xl">{hero.summary}</p>
            <p className="font-sans text-base font-semibold text-navy mb-6">{hero.availability}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="bg-navy text-white font-sans text-base font-medium px-6 py-3 hover:bg-navy-light transition-colors">See my projects</a>
              <a href="#contact" className="border border-navy text-navy font-sans text-base font-medium px-6 py-3 hover:bg-mist transition-colors">Contact me</a>
            </div>
          </div>
          <Image src="/images/research/force-guided-upv-setup.jpg" width={614} height={580} priority
            alt="UR3e robot arm pressing ultrasonic sensors against a specimen, with its control electronics labeled"
            sizes="(max-width: 1024px) 100vw, 560px" className="w-full h-auto" />
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="bg-mist py-12 md:py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 id="projects-title" className="font-serif text-navy mb-8 md:mb-12">Selected projects</h2>
          <div className="space-y-8 md:space-y-12">
            {homeProjects.map(project => (
              <article key={project.title} className="bg-white grid lg:grid-cols-2">
                <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px] bg-white">
                  <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-contain p-3" />
                </div>
                <div className="p-5 md:p-9">
                  <h3 className="font-serif font-semibold text-navy leading-snug mb-4" style={{ fontSize: 'clamp(1.45rem, 3vw, 1.85rem)' }}>{project.title}</h3>
                  <p className="mb-5">
                    <span className="block font-serif text-4xl md:text-5xl text-saffron-dark leading-none mb-1">{project.result}</span>
                    <span className="font-sans text-base text-stone">{project.resultLabel}</span>
                  </p>
                  <p className="font-sans text-base text-ink leading-relaxed mb-4">{project.summary}</p>
                  <p className="font-sans text-base text-ink leading-relaxed mb-4"><strong className="text-navy">My part:</strong> {project.role}</p>
                  <p className="font-sans text-sm text-stone leading-relaxed mb-4">{project.stack}</p>
                  <div className="flex gap-6">
                    {project.links.map(link => (
                      <a key={link.label} href={link.href} {...external(link.href)}
                        aria-label={`${link.label}: ${project.title}`}
                        className="font-sans text-base font-medium text-navy underline underline-offset-4 hover:text-navy-light py-2">{link.label}</a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="more-title" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <h2 id="more-title" className="font-serif text-navy mb-6 md:mb-8">More work</h2>
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {moreWork.map(item => (
            <article key={item.title}>
              <h3 className="font-serif text-xl font-semibold text-navy leading-snug mb-1">{item.title}</h3>
              <p className="font-sans text-sm text-stone mb-3">{item.note}</p>
              <p className="font-sans text-base text-ink leading-relaxed mb-2">{item.text}</p>
              <Link href={item.href} {...external(item.href)} aria-label={`${item.linkLabel}: ${item.title}`}
                className="inline-block font-sans text-base font-medium text-navy underline underline-offset-4 hover:text-navy-light py-2">{item.linkLabel}</Link>
            </article>
          ))}
        </div>
      </section>

      <section id="publications" aria-labelledby="publications-title" className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 md:pb-20 scroll-mt-20">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 id="publications-title" className="font-serif text-navy mb-6">Publications</h2>
            <ul className="divide-y divide-gray-200 border-y border-gray-200">
              {publications.map(paper => (
                <li key={paper.title} className="py-4">
                  <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener noreferrer" className="font-serif text-lg text-navy leading-snug hover:underline">{paper.title}</a>
                  <p className="font-sans text-sm text-stone mt-1">{paper.venue}{paper.firstAuthor ? ' · First author' : ''}</p>
                </li>
              ))}
            </ul>
            <Link href="/publications" className="inline-block font-sans text-base font-medium text-navy underline underline-offset-4 mt-3 py-2">Publication details</Link>
          </div>
          <div>
            <h2 className="font-serif text-navy mb-6">Education</h2>
            <ul className="space-y-5">
              {educationSummary.map(item => (
                <li key={item.school}>
                  <p className="font-serif text-lg text-navy leading-snug">{item.school}</p>
                  <p className="font-sans text-base text-ink">{item.degree}</p>
                  <p className="font-sans text-sm text-stone">{item.when}</p>
                </li>
              ))}
            </ul>
            <Link href="/background" className="inline-block font-sans text-base font-medium text-navy underline underline-offset-4 mt-3 py-2">Skills and background</Link>
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="bg-mist py-12 md:py-16 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 id="contact-title" className="font-serif text-navy mb-3">Contact</h2>
          <p className="font-sans text-lg text-ink leading-relaxed mb-4 max-w-2xl">
            I am looking for Summer 2027 internships in robot learning, manipulation, and 3D perception. Email is the best way to reach me.
          </p>
          <ProfileLinks />
        </div>
      </section>
    </>
  )
}
