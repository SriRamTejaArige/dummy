import { Download, ExternalLink } from 'lucide-react';
import { Zap, FileText } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'AI Resume Tool',
    description: 'Intelligent resume parser and builder powered by AI. Upload your resume and get instant analysis, optimization suggestions, and automatic resume generation.',
    features: ['Resume Parsing', 'AI Analysis', 'Resume Generation', 'Profile Extraction'],
    link: 'https://resume-analyzer-12345678.streamlit.app/',
    icon: FileText,
    color: 'from-blue-500 to-cyan-500',
    accentColor: 'bg-blue-500/10 border-blue-500/20 text-blue-400'
  },
  {
    id: 2,
    title: 'Image OCR Converter',
    description: 'Advanced optical character recognition tool. Convert images, documents, and scanned PDFs to editable text, DOCX, or PDF formats with high accuracy.',
    features: ['Image to Text', 'PDF Support', 'Multi-Format Export', 'Batch Processing'],
    link: 'https://ocr12345678912345.streamlit.app/',
    icon: Zap,
    color: 'from-orange-500 to-red-500',
    accentColor: 'bg-orange-500/10 border-orange-500/20 text-orange-400'
  }
];
export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-background via-background to-slate-950 px-6 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto mb-12">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight relative inline-block">
          <span className="bg-gradient-to-b from-zinc-100 via-zinc-400 to-zinc-700 bg-clip-text text-transparent">
            Arige Sri Ram Teja
          </span>

          <span className="absolute -bottom-3 left-0 w-full h-1.5 rounded-full bg-gradient-to-r from-zinc-300 via-zinc-600 to-zinc-900"></span>
        </h1>
      </div>
      <div className="grid md:grid-cols-1 gap-8 mb-12">
        <div className="md:col-span-2">
          <div className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-xl">📄</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Career Objective</h3>

              </div>
            </div>

            <p className="text-foreground mb-6 leading-relaxed">
              Aspiring AI and Data Science professional seeking opportunities to apply machine learning, data analysis, and programming skills to solve real-world problems and contribute to innovative projects.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.usercontent.google.com/u/0/uc?id=1001Vayg0wdm4EBLnqxMdLmm4afO11X6a&export=download"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-orange-400 text-accent-foreground font-semibold rounded-lg transition transform hover:scale-105"
              >
                <Download size={18} />
                Download Resume
              </a>
              <a
                href="https://drive.google.com/file/d/1001Vayg0wdm4EBLnqxMdLmm4afO11X6a/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 font-semibold rounded-lg transition"
              >
                <ExternalLink size={18} />
                Open in Drive
              </a>
            </div>
          </div>
        </div>





      </div>


      <div className="max-w-8xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 ">
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <div
                key={project.id}
                className="group relative bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Background gradient effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                <div className="relative p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 rounded-lg ${project.accentColor}`}>
                      <IconComponent size={24} />
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink size={20} className="text-muted-foreground" />
                    </div>
                  </div>

                  {/* Title and description */}
                  <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
                  <p className="text-muted-foreground text-base leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-xs font-medium rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-orange-400 text-accent-foreground font-semibold rounded-lg transition transform hover:scale-105 w-full justify-center"
                  >
                    <Zap size={18} />
                    Open Project
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
