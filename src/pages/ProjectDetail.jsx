/**
 * @file ProjectDetail.jsx — /project/:slug
 *
 * One project's gallery, fetched live from Google Drive:
 *   - a same-height image row up top
 *   - the rest of the images in a free-flowing masonry below
 */
import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import ContactSidebar from '../components/ContactSidebar/ContactSidebar';
import Lightbox from '../components/Project/Lightbox';
import RollingText from '../components/RollingText';
import { useDriveProjects, getCachedProject } from '../hooks/useDriveProjects';

const ProjectDetail = () => {
  const { slug } = useParams();
  const [contactOpen, setContactOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const { status } = useDriveProjects();
  const project = getCachedProject(slug);

  if (status === 'loading' && !project) {
    return (
      <>
        <Navbar introComplete heroless onContactClick={() => setContactOpen(true)} />
        <div className="flex min-h-screen items-center justify-center bg-white text-[0.9rem] uppercase tracking-[0.15em] text-[#999]">
          Loading…
        </div>
      </>
    );
  }
  if (!project) return <Navigate to="/project" replace />;

  const imgs = project.images.map((i) => i.url);
  const topRow = imgs.slice(0, 4);
  const rest = imgs.slice(4);

  return (
    <>
      <Navbar introComplete heroless onContactClick={() => setContactOpen(true)} />

      <main data-nav-theme="light" className="bg-white font-sans text-[#1a1a1a]">
        <section className="w-full px-[clamp(2rem,7vw,7rem)] pb-6 pt-[22vh] max-lg:px-8 max-lg:pt-[18vh] max-md:px-5 max-md:pt-[14vh] max-[600px]:px-4">
          <div className="flex items-end justify-between gap-4">
            <h1 className="min-w-0 truncate font-logo text-[clamp(1.35rem,3vw,2.6rem)] font-semibold capitalize leading-[1.1] tracking-[-0.02em]">
              {project.name}
            </h1>
            {project.year && (
              <span className="shrink-0 pb-1.5 text-[0.8rem] font-medium uppercase tracking-[0.2em] opacity-50">{project.year}</span>
            )}
          </div>
        </section>

        {topRow.length > 0 && (
          <section className="grid w-full grid-cols-4 gap-1 px-[clamp(2rem,7vw,7rem)] max-lg:px-8 max-md:grid-cols-2 max-md:px-5 max-[600px]:px-4">
            {topRow.map((src, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setLightbox(i)}
                className="group block aspect-[5/4] cursor-default overflow-hidden border-0 bg-gray-100 p-0 outline-none"
              >
                <img
                  src={src}
                  alt={`${project.name} — ${i + 1}`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="block h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </section>
        )}

        {rest.length > 0 && (
          <section className="columns-3 gap-1 px-[clamp(2rem,7vw,7rem)] pb-24 pt-1 max-lg:px-8 max-md:columns-2 max-md:px-5 max-md:pb-16 max-[600px]:px-4 [column-fill:balance] lg:columns-4">
            {rest.map((src, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setLightbox(topRow.length + i)}
                className="group mb-1 block w-full cursor-default overflow-hidden border-0 bg-gray-100 p-0 outline-none [break-inside:avoid]"
              >
                <img
                  src={src}
                  alt={`${project.name} — ${topRow.length + i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="block w-full transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </section>
        )}

        <section className="border-t border-black/10 bg-white px-[clamp(1.5rem,5vw,5rem)] py-24 text-center max-md:py-16">
          <h2 className="mx-auto max-w-[20ch] font-logo text-[clamp(1.8rem,4vw,3rem)] font-medium leading-[1.15] tracking-[-0.02em]">
            Have a project like this in mind?
          </h2>
          <button
            onClick={() => setContactOpen(true)}
            className="group mt-8 inline-flex items-center gap-3 bg-[#0c0c0c] px-12 py-4 text-[0.8rem] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1a1a1a] max-md:px-8"
          >
            <RollingText>Start a Project</RollingText>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </section>
      </main>

      <Footer onContactClick={() => setContactOpen(true)} />
      <ContactSidebar isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <Lightbox
        images={imgs}
        index={lightbox}
        label={project.name}
        onClose={() => setLightbox(null)}
        onIndex={setLightbox}
      />
    </>
  );
};

export default ProjectDetail;
