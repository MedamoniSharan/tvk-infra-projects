import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useCursor } from "../context/CursorContext";
import { EXPERIENCE_IMAGES, FLOATING_QUOTE_IMAGES, PROJECTS } from "../data/siteData";

const PAGE_COPY = {
  projects: {
    eyebrow: "IT & Commercial Portfolio",
    title: "Turnkey Projects",
    italic: "IT & Corporate Offices",
    description:
      "BVP Turnkey Projects Pvt Ltd executes IT and commercial office projects (like Wipro, Infosys, Accenture)—delivering end-to-end renovation and corporate interiors.",
  },
  innovations: {
    eyebrow: "Turnkey Works",
    title: "End-to-End Office",
    italic: "Renovation & Interiors",
    description:
      "Turnkey Projects, End-to-End Office Renovation, Office Interiors, Space Planning & Design, and Execution for IT & commercial workspaces.",
  },
  gallery: {
    eyebrow: "Gallery",
    title: "IT & Commercial Interiors",
    italic: "Engineered for Scale",
    description:
      "Explore corporate workstations, executive cabins, boardrooms, and enterprise tech offices executed by BVP Turnkey Projects Pvt Ltd.",
  },
  press: {
    eyebrow: "Space Planning & Design",
    title: "Design & Execution",
    italic: "IT & Commercial Only",
    description:
      "Specialized exclusively in IT and commercial office environments—combining ergonomic space planning, design, MEP, and turnkey execution.",
  },
  about: {
    eyebrow: "About Us",
    title: "BVP Turnkey Projects Pvt Ltd",
    italic: "IT & Commercial Design-Build",
    description:
      "BVP Turnkey Projects Pvt Ltd is dedicated exclusively to IT & commercial projects—delivering end-to-end office renovation, office interiors, space planning, design, and execution.",
  },
  contact: {
    eyebrow: "Let's Get Started",
    title: "Contact BVP Turnkey",
    italic: "Hyderabad Studio",
    description:
      "1-98/G/38, Plot No. 37 & 38, Luminous Spaces 1st Floor, Serenity Square, Madhapur Village, Hyderabad, Telangana 500081 • +91 93476 53435 • info@bvp-turnkey.com • Vinod.kumar@bvp-turnkey.com",
  },
};

export default function SubPage({ pageKey }) {
  const navigate = useNavigate();
  const { setCursorActive } = useCursor();
  const containerRef = useRef(null);
  const meta = PAGE_COPY[pageKey] || PAGE_COPY.projects;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".subpage-reveal",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [pageKey]);

  return (
    <div ref={containerRef} className="min-h-screen bg-brand-background pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <div className="subpage-reveal fbp-light uppercase tracking-[0.4rem] sm:tracking-[1rem] text-xs sm:text-sm mb-6 sm:mb-8">
          {meta.eyebrow}
        </div>
        <h1 className="subpage-reveal fbp-light text-4xl sm:text-5xl md:text-7xl mb-6">
          {meta.title} <br />
          <span className="fdp-light-italic">{meta.italic}</span>
        </h1>
        <p className="subpage-reveal fdp-light text-lg sm:text-2xl max-w-3xl mx-auto mb-12 sm:mb-16">
          {meta.description}
        </p>
      </div>

      {pageKey === "projects" && (
        <div className="mx-auto w-11/12 flex flex-row flex-wrap justify-between gap-12">
          {PROJECTS.map((project) => (
            <div key={project.id} className="subpage-reveal w-full md:w-5/12">
              <img
                src={project.image}
                alt={project.title}
                onMouseEnter={() => setCursorActive(true)}
                onMouseLeave={() => setCursorActive(false)}
                className="w-full aspect-[3/4] rounded-2xl object-cover cursor-none"
              />
              <div className="brown-sugar text-5xl sm:text-[7vw] sm:h-[8vw] my-3">{project.title}</div>
              <div className="fdp-light text-lg">{project.subtitle}</div>
            </div>
          ))}
        </div>
      )}

      {pageKey === "gallery" && (
        <div className="mx-auto w-11/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...EXPERIENCE_IMAGES, ...FLOATING_QUOTE_IMAGES.slice(0, 5)].map((img, i) => (
            <div key={i} className="subpage-reveal overflow-hidden rounded-2xl">
              <img
                src={img.src}
                alt="BVP Turnkey Projects Gallery"
                onMouseEnter={() => setCursorActive(true)}
                onMouseLeave={() => setCursorActive(false)}
                className="w-full aspect-[3/4] object-cover cursor-none hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      )}

      {(pageKey === "innovations" ||
        pageKey === "about" ||
        pageKey === "press" ||
        pageKey === "contact") && (
        <div className="subpage-reveal max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <img
              src={
                pageKey === "about"
                  ? "https://d10e61ktwxmsiz.cloudfront.net/kim_door_crop_30830ab3a6.jpg"
                  : pageKey === "contact"
                  ? "https://d10e61ktwxmsiz.cloudfront.net/postcard_d887e76a3e.jpg"
                  : "https://d10e61ktwxmsiz.cloudfront.net/office_walking_96529cd01c.jpg"
              }
              alt={meta.title}
              className="w-full rounded-2xl object-cover shadow-md"
            />
            <div className="fdp-light text-2xl leading-relaxed space-y-6">
              <p>
                Our streamlined approach guarantees{" "}
                <span className="fdp-light-italic">efficiency, precision, and innovation</span> at
                every stage — from stakeholder relations and space planning to final delivery.
              </p>
              <button
                onClick={() => navigate("/")}
                className="ssp-medium rounded-full px-8 py-4 text-sm uppercase outline hover:bg-black hover:text-white transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
