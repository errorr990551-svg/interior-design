import { ArrowUpRight, Download, FileText, Eye, Sparkles } from 'lucide-react';
import { PORTFOLIO_ROOMS } from '../content/portfolio';
import Img from './Img';

export default function RecentTransformations({ onSelectProject, onViewAll }) {
  const portfolioPdfItem = {
    id: 'studio-portfolio-presentation-pdf',
    title: '2BHK Interiors portfolio deck',
    dates: 'PDF, 17 pages',
    type: '3D visualisations',
    focus: 'Every render from our portfolio in one presentation: bedrooms, living rooms, a dining room and a study.',
    image: '/images/portfolio/living-room-curved-white-sofa.jpg',
    imageAlt: 'Living room with a curved white sofa, oval coffee tables and round mirror wall decor',
    pdfUrl: '/2bhk-interiors-portfolio.pdf',
    isPdf: true,
    fileSize: '2.5 MB',
  };

  const FEATURED_FOCUS = {
    'walnut-cove-bedroom':
      'A warmer, more classic master bedroom: a walnut-toned cove ceiling, cane-panel bed and a wall-mounted dresser with a round mirror.',
    'study-window-seat':
      'A shared study planned around the window: a seat with storage below and a full-height wardrobe with botanical print shutters.',
    'herringbone-living':
      'A modern living room mixing textures: a herringbone TV wall in wood and concrete grey, a curved sofa and sheer-draped windows.',
  };

  const featured = ['walnut-cove-bedroom', 'study-window-seat', 'herringbone-living'];
  const projects = [
    ...PORTFOLIO_ROOMS.filter((room) => featured.includes(room.id)).map((room) => ({
      id: room.id,
      title: room.title,
      dates: '3D visualisation',
      type: room.room,
      focus: FEATURED_FOCUS[room.id] || room.summary.split('. ')[0] + '.',
      image: room.images[0].src,
      imageAlt: room.images[0].alt,
    })),
  ];

  return (
    <section id="work" className="bg-[#f9f9f8] text-[#111111] py-24 sm:py-32 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-16 border-b border-neutral-300">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-amber-700 bg-amber-100/80 px-3 py-1 rounded-full mb-3 uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RECENT WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight uppercase font-syne text-neutral-900">
              Rooms We've Designed
            </h2>
          </div>

          <div className="md:col-span-6 md:text-right">
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-light max-w-xl md:ml-auto">
              Bedrooms, living rooms and a study from our portfolio, shown as the 3D renders clients sign off before execution. Open any room for the full set of views, or download the complete deck.
            </p>
          </div>
        </div>

        {/* Featured PDF Presentation Highlight Banner */}
        <div className="my-12 p-8 sm:p-10 rounded-2xl bg-neutral-900 text-white shadow-2xl border border-neutral-800 relative overflow-hidden group">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all duration-700 pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-mono font-semibold">
                  <FileText className="w-3.5 h-3.5" />
                  PDF PORTFOLIO DECK (2.5 MB)
                </span>
                <span className="text-xs font-mono text-neutral-400">2bhk-interiors-portfolio.pdf</span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-syne tracking-tight text-white">
                Download the full portfolio deck
              </h3>

              <p className="text-sm text-neutral-300 font-light leading-relaxed max-w-2xl">
                All 17 pages of 3D renders in one PDF, handy for sharing with family before you book a consultation.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center lg:items-end">
              <button
                onClick={() => onSelectProject(portfolioPdfItem)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-lg"
              >
                <Eye className="w-4 h-4" />
                <span>Preview PDF Deck</span>
              </button>

              <a
                href="/2bhk-interiors-portfolio.pdf"
                download="2bhk-interiors-portfolio.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-full transition-all"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>

        {/* Project Items List */}
        <div className="divide-y divide-neutral-300">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:bg-neutral-100/60 transition-colors px-4 -mx-4 rounded-lg"
            >
              {/* Project Image */}
              <div className="lg:col-span-6 overflow-hidden rounded-sm bg-neutral-200 aspect-16/10 relative">
                <Img
                  loading="lazy"
                  decoding="async"
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {project.isPdf && (
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-amber-300 text-xs font-mono font-bold px-3 py-1.5 rounded-md flex items-center gap-2 border border-white/20">
                    <FileText className="w-3.5 h-3.5" />
                    <span>PDF PRESENTATION</span>
                  </div>
                )}
              </div>

              {/* Project Metadata */}
              <div className="lg:col-span-6 lg:pl-8 space-y-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight font-syne text-neutral-900 group-hover:text-neutral-600 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm font-mono text-neutral-500 mt-2 flex items-center gap-2">
                    <span>{project.dates}</span>
                    {project.fileSize && (
                      <span className="text-amber-700 bg-amber-100 px-2 py-0.5 rounded text-[11px] font-bold">
                        {project.fileSize}
                      </span>
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-neutral-200">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-syne block mb-1">
                      Project Type
                    </span>
                    <span className="text-sm font-medium text-neutral-800">
                      {project.type}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 font-syne block mb-1">
                      Design Focus
                    </span>
                    <span className="text-sm text-neutral-700 leading-relaxed font-light block">
                      {project.focus}
                    </span>
                  </div>
                </div>

                {project.isPdf && (
                  <div className="pt-2 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-neutral-900 text-white px-5 py-2.5 rounded-full hover:bg-neutral-800 transition-all"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-300" />
                      <span>View PDF Presentation</span>
                    </button>
                    <a
                      href="/2bhk-interiors-portfolio.pdf"
                      download="2bhk-interiors-portfolio.pdf"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider border border-neutral-400 text-neutral-800 px-5 py-2.5 rounded-full hover:bg-neutral-200 transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA button */}
        <div className="pt-16 text-center border-t border-neutral-300 flex flex-col sm:flex-row items-center justify-center gap-6">
          <button
            onClick={onViewAll}
            className="group inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-neutral-900 border-b border-neutral-900 pb-1 hover:text-neutral-600 hover:border-neutral-500 transition-all"
          >
            <span>See all rooms</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <a
            href="/2bhk-interiors-portfolio.pdf"
            download="2bhk-interiors-portfolio.pdf"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-amber-800 bg-amber-100 hover:bg-amber-200 px-5 py-2 rounded-full transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download portfolio PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}

