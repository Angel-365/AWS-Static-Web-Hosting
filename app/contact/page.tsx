import { FileText } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-12 space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-white">Get in touch</h1>
        <p className="text-slate-400 text-lg">Have a project in mind or want to discuss cloud architecture? Drop me a message below.</p>
      </section>

      <section className="bg-brand-surface p-6 md:p-8 rounded-custom shadow-xl border border-white/10">
        <form className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-slate-300">Name</label>
            <input 
              type="text" 
              id="name" 
              placeholder="John Doe" 
              required 
              className="w-full px-4 py-3 bg-brand-dark border border-slate-600 rounded-custom text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email</label>
            <input 
              type="email" 
              id="email" 
              placeholder="john@example.com" 
              required 
              className="w-full px-4 py-3 bg-brand-dark border border-slate-600 rounded-custom text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="block text-sm font-medium text-slate-300">Message</label>
            <textarea 
              id="message" 
              rows={5} 
              placeholder="Tell me about your project..." 
              required 
              className="w-full px-4 py-3 bg-brand-dark border border-slate-600 rounded-custom text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none"
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="w-full py-4 bg-primary hover:bg-primary/90 text-brand-dark font-bold rounded-custom shadow-lg transform transition-all active:scale-[0.98] uppercase tracking-wider"
          >
            Send Message
          </button>
        </form>
      </section>

      <section className="bg-brand-surface p-6 rounded-custom border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-brand-dark rounded-custom text-primary border border-white/5">
            <FileText className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Curriculum Vitae</h3>
            <p className="text-sm text-slate-400">Cloud Engineer_Resume_2024.pdf</p>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-6 py-2 border border-slate-500 hover:bg-slate-700 rounded-custom text-white transition-colors text-sm font-medium">
            Preview
          </button>
          <button className="flex-1 md:flex-none px-6 py-2 bg-primary text-brand-dark rounded-custom font-medium transition-opacity hover:opacity-90 text-sm">
            Download
          </button>
        </div>
      </section>
    </div>
  );
}
