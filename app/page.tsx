import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-2xl mx-auto px-6 pt-8 space-y-16 pb-12">
      {/* Hero Section */}
      <section className="text-center">
        <div className="relative inline-block mb-6">
          <div className="w-32 h-32 rounded-full border-4 border-primary/30 p-1 relative overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrjEdPEsMmeJh5-EZpr48aslA2rLexaOuspfstxPRqVbe3-BSRO__9cIph-e_turTzUQuYxFKspeH7uN2jEc5ILJI68oEy1PaLDU0_8wcTGAbLOJgpKLoRsYxloEcM6VAPC-3Y7Cqphgdy04jSUAGislLs6Av2JOS__A5Hxa-VFa7XdmTDQBblVnMCmuA-ysSqPJ_vw-jxm5dItgdoQkSNTBo4BAnUqOr47PIOccWTH5aV42o13GRhp6gw3AhNoWijQDtRVD3-nAc"
              alt="Angel Ida Khanye"
              fill
              className="object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-primary w-6 h-6 rounded-full border-2 border-brand-dark flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-2 text-white">Angel Ida Khanye</h1>
        <p className="text-primary font-medium mb-8">Cloud Intern & AI Community Leader</p>

        <div className="bg-brand-surface p-6 rounded-custom border border-white/5 text-left shadow-xl">
          <h2 className="text-lg font-semibold mb-3 border-b border-white/10 pb-2 text-white">About Me</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            I am currently an Intern at RLabs in the Global team, focusing on building and managing cloud infrastructure. Beyond technical implementation, I am passionate about community growth and leadership, currently serving as the Cape Town Admin Lead for Women In AI, where I advocate for diversity and inclusion in the artificial intelligence sector.
          </p>
        </div>
      </section>

      {/* Technical Skills */}
      <section>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
          <span className="w-8 h-1 bg-primary rounded-full"></span>
          Technical Skills
        </h3>
        <div className="flex flex-wrap gap-3">
          {['AWS (EC2, S3, RDS, VPC, IAM)', 'Linux', 'Python', 'SQL', 'Terraform', 'Docker', 'Bash'].map((skill) => (
            <span key={skill} className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded-md text-xs font-semibold">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* AI Tools & Workflows */}
      <section>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
          <span className="w-8 h-1 bg-primary rounded-full"></span>
          AI Tools & Workflows
        </h3>
        <div className="space-y-4">
          {[
            { name: 'ChatGPT', desc: 'Utilized for rapid coding assistance, debugging, and generating technical content for community engagement.' },
            { name: 'Claude', desc: 'Leveraged for complex reasoning tasks, architecting cloud solutions, and detailed documentation analysis.' },
            { name: 'Midjourney', desc: 'Employing AI-driven image generation for creating unique visual assets and presentation materials.' }
          ].map((tool) => (
            <div key={tool.name} className="p-4 bg-brand-surface rounded-custom border border-white/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <h4 className="text-sm font-bold text-white">{tool.name}</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{tool.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <h3 className="text-xl font-bold mb-8 flex items-center gap-2 text-white">
          <span className="w-8 h-1 bg-primary rounded-full"></span>
          Experience
        </h3>
        <div className="relative ml-4 border-l-2 border-primary/20 space-y-10">
          {[
            { period: '2025 - Present', role: 'Cloud Intern', company: 'RLabs Global Team', points: ['Assisting in the deployment and management of cloud resources using AWS core services.', 'Contributing to global infrastructure projects within an agile team environment.'] },
            { period: '2025 - Present', role: 'Cape Town Admin Lead', company: 'Women In AI', points: ['Leading local community initiatives and events to empower women in the field of AI.', 'Managing administrative operations and coordinating with global leadership.'] },
            { period: '2024 - 2020', role: 'University Student', company: 'Higher Education', points: ['Focused on Computer Science and Information Technology fundamentals.', 'Participated in technical workshops and academic research projects.'] }
          ].map((exp, i) => (
            <div key={i} className="relative pl-8">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-brand-dark border-2 border-primary timeline-dot"></div>
              <div className="flex flex-col">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">{exp.period}</span>
                <h4 className="text-lg font-bold text-white mt-1">{exp.role}</h4>
                <span className="text-slate-400 text-sm mb-3">{exp.company}</span>
                <ul className="text-sm text-slate-300 list-disc list-outside ml-4 space-y-2">
                  {exp.points.map((point, j) => <li key={j}>{point}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Download Resume CTA */}
      <div className="text-center pt-8">
        <Link href="/contact" className="inline-block bg-primary hover:bg-primary/90 text-brand-dark font-bold py-3 px-8 rounded-full shadow-lg shadow-primary/20 transition-all active:scale-95">
          Get My Resume
        </Link>
      </div>
    </div>
  );
}
