import { Globe, Database, Zap } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Static Website Hosting on S3',
      icon: <Globe className="h-5 w-5" />,
      description: 'Configuring a highly available static site with CloudFront for global content delivery and S3 for cost-effective hosting.',
      tags: ['AWS S3', 'CloudFront', 'Route 53'],
    },
    {
      title: 'Multi-tier Architecture Design',
      icon: <Database className="h-5 w-5" />,
      description: 'Setting up a secure VPC with public and private subnets, EC2 application instances, and a resilient RDS database layer.',
      tags: ['VPC', 'EC2', 'Amazon RDS'],
    },
    {
      title: 'Serverless Image Processing',
      icon: <Zap className="h-5 w-5" />,
      description: 'Automated image workflow using S3 bucket triggers and AWS Lambda to process, resize, and store optimized image assets.',
      tags: ['AWS Lambda', 'S3 Triggers', 'Python'],
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <header className="mb-10">
        <h1 className="text-3xl font-bold mb-2 text-white">Projects Gallery</h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          Showcasing cloud solutions and architectural implementations from the AWS re/Start program.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {['AWS re/Start', 'Cloud Architecture', 'Solutions'].map(tag => (
            <span key={tag} className="px-3 py-1 bg-brand-surface border border-white/10 rounded-custom text-xs text-primary font-medium">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="space-y-6">
        {projects.map((project, i) => (
          <article key={i} className="bg-brand-surface border border-white/10 rounded-custom overflow-hidden shadow-lg transition-transform hover:scale-[1.01]">
            <div className="p-5 md:p-6">
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-bold text-white">{project.title}</h2>
                <div className="text-primary bg-primary/10 p-2 rounded-md">
                  {project.icon}
                </div>
              </div>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="bg-brand-dark text-slate-300 px-2.5 py-1 rounded-custom text-[10px] font-semibold border border-white/5 uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-3">
                <a href="#" className="flex-1 text-center bg-primary text-brand-dark py-2.5 rounded-custom font-bold text-sm hover:bg-primary/90 transition-colors">
                  Case Study
                </a>
                <a href="#" className="flex-1 text-center bg-slate-700 text-white py-2.5 rounded-custom font-bold text-sm border border-slate-600 hover:bg-slate-600 transition-colors">
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
