import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCursor } from "../context/CursorContext";
import { EXPERIENCE_IMAGES, FLOATING_QUOTE_IMAGES, PROJECTS } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const navigate = useNavigate();
  const { setCursorActive } = useCursor();

  const rootRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroTextRef = useRef(null);

  const quoteSectionRef = useRef(null);
  const quote1ContainerRef = useRef(null);
  const quote1Ref = useRef(null);
  const quote2ContainerRef = useRef(null);
  const quote2Ref = useRef(null);
  const floatingImgRefs = useRef([]);

  const videoSectionRef = useRef(null);
  const videoStickyRef = useRef(null);
  const videoElRef = useRef(null);

  const expSectionRef = useRef(null);
  const expImgRefs = useRef([]);
  const kimDoorRef = useRef(null);

  const studioBannerRef = useRef(null);
  const studioMarqueeRef = useRef(null);

  const projectsBannerRef = useRef(null);
  const projectsMarqueeRef = useRef(null);

  const serviceRowRefs = useRef([]);
  const projectCardRefs = useRef([]);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
    agreed: true,
  });
  const [contactDone, setContactDone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero entrance + scroll blur & translateY
      gsap.fromTo(
        heroTextRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" }
      );

      gsap.fromTo(
        heroTextRef.current,
        { filter: "blur(0px)", yPercent: 0 },
        {
          filter: "blur(10px)",
          yPercent: 100,
          ease: "none",
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // 2. 13 floating images scale(0) -> scale(1) & opacity 0 -> 1
      floatingImgRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 45%",
              scrub: 0.6,
            },
          }
        );
      });

      // Sticky Quote 1 opacity
      if (quote1ContainerRef.current && quote1Ref.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: quote1ContainerRef.current,
              start: "top top",
              end: "bottom center",
              scrub: true,
            },
          })
          .fromTo(quote1Ref.current, { opacity: 1 }, { opacity: 1, duration: 0.6 })
          .to(quote1Ref.current, { opacity: 0, duration: 0.4 });
      }

      // Sticky Quote 2 opacity
      if (quote2ContainerRef.current && quote2Ref.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: quote2ContainerRef.current,
              start: "top 80%",
              end: "bottom center",
              scrub: true,
            },
          })
          .fromTo(quote2Ref.current, { opacity: 0 }, { opacity: 1, duration: 0.3 })
          .to(quote2Ref.current, { opacity: 1, duration: 0.4 })
          .to(quote2Ref.current, { opacity: 0, duration: 0.3 });
      }

      // 3. 100vh Video Reveal
      if (videoSectionRef.current && videoStickyRef.current && videoElRef.current) {
        gsap.fromTo(
          videoStickyRef.current,
          {
            opacity: 0,
            borderTopLeftRadius: "900px",
            borderTopRightRadius: "900px",
          },
          {
            opacity: 1,
            borderTopLeftRadius: "0px",
            borderTopRightRadius: "0px",
            ease: "none",
            scrollTrigger: {
              trigger: videoSectionRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          videoElRef.current,
          {
            borderTopLeftRadius: "900px",
            borderTopRightRadius: "900px",
          },
          {
            borderTopLeftRadius: "0px",
            borderTopRightRadius: "0px",
            ease: "none",
            scrollTrigger: {
              trigger: videoSectionRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      // 4. Experience section parallax images
      expImgRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: -30 },
          {
            y: idx % 2 === 0 ? 50 : 75,
            ease: "none",
            scrollTrigger: {
              trigger: expSectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      if (kimDoorRef.current) {
        gsap.fromTo(
          kimDoorRef.current,
          { y: -20 },
          {
            y: 40,
            ease: "none",
            scrollTrigger: {
              trigger: kimDoorRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 5. Studio & Projects Marquee scroll-linked horizontal shift
      if (studioBannerRef.current && studioMarqueeRef.current) {
        gsap.fromTo(
          studioMarqueeRef.current,
          { xPercent: 10 },
          {
            xPercent: -25,
            ease: "none",
            scrollTrigger: {
              trigger: studioBannerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (projectsBannerRef.current && projectsMarqueeRef.current) {
        gsap.fromTo(
          projectsMarqueeRef.current,
          { xPercent: 10 },
          {
            xPercent: -25,
            ease: "none",
            scrollTrigger: {
              trigger: projectsBannerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 6. Innovations video rows subtle entrance
      serviceRowRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // 7. Project cards entrance
      projectCardRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: (idx % 2) * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim()) return;
    setContactDone(true);
  };

  return (
    <div ref={rootRef} className="bg-brand-background overflow-x-clip">
      {/* 1. HERO SECTION */}
      <div
        ref={heroSectionRef}
        className="relative overflow-hidden mb-24 sm:mb-48 flex min-h-[90vh] sm:min-h-screen justify-center items-center sm:h-[100vh]"
      >
        <div
          ref={heroTextRef}
          className="z-20 flex h-full w-full flex-col items-center justify-center px-4 text-center text-white"
        >
          <div className="fbp-light text-xs sm:text-xl uppercase tracking-[0.4rem] sm:tracking-[1rem] xl:tracking-[1.5rem] mb-4 sm:mb-2">
            BVP Infra — Hyderabad
          </div>
          <div className="fbp-medium ml-auto mr-auto w-11/12 text-[9.5vw] uppercase leading-[1.05em] sm:text-6xl sm:leading-[9vw] md:text-7xl lg:text-7xl">
            Transforming workplace
            <br />
            concepts <span className="fdp-light-italic lowercase">into</span> dynamic
            <br />
            spaces.
          </div>
        </div>

        <div className="absolute z-0 h-full sm:h-screen w-full overflow-hidden rounded-b-[4rem] sm:rounded-b-[10rem] brightness-50">
          <img
            src="https://d10e61ktwxmsiz.cloudfront.net/lander_2025_nofx_ce7ff7ec8b.jpg"
            alt="BVP Infra Hero"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* 2. 800VH STICKY QUOTES + FLOATING IMAGES */}
      <div ref={quoteSectionRef} className="relative h-[550vh] sm:h-[800vh] w-auto">
        {FLOATING_QUOTE_IMAGES.map((img, idx) => (
          <div
            key={img.src}
            ref={(el) => (floatingImgRefs.current[idx] = el)}
            className={`z-10 absolute ${img.posClass}`}
          >
            <img src={img.src} alt="BVP Infra Space" loading="lazy" className="w-28 sm:w-48 shadow-sm" />
          </div>
        ))}

        <div className="h-full w-full">
          <div className="h-full">
            <div ref={quote1ContainerRef} className="h-[240vh] sm:h-[300vh]">
              <div
                ref={quote1Ref}
                className="sticky top-1/2 z-30 ml-auto mr-auto w-11/12 -translate-y-1/2 transform px-4 sm:w-1/2"
              >
                <div className="fbp-medium z-30 ml-auto mr-auto w-full text-center text-2xl uppercase sm:text-4xl md:text-5xl">
                  “With BVP Infra, you don't just build spaces—you create lasting impressions."
                </div>
                <div className="fdp-light w-full text-center text-xs sm:text-xl mt-2">
                  - BVP Infra • Madhapur, Hyderabad
                </div>
              </div>
            </div>

            <div ref={quote2ContainerRef} className="h-[310vh] sm:h-[500vh]">
              <div
                ref={quote2Ref}
                className="sticky top-1/2 z-30 ml-auto mr-auto w-11/12 -translate-y-1/2 transform px-4 sm:w-1/2"
              >
                <div className="fbp-medium w-full text-center text-3xl sm:text-5xl uppercase">
                  Where vision meets{" "}
                  <span className="fdp-light-italic lowercase">innovation</span> today.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 100VH VIDEO REVEAL */}
      <div ref={videoSectionRef} style={{ height: "100vh" }}>
        <div
          ref={videoStickyRef}
          className="flex items-center justify-center sm:my-0 overflow-hidden"
          style={{
            position: "sticky",
            top: 0,
            borderTopLeftRadius: "900px",
            borderTopRightRadius: "900px",
          }}
        >
          <div className="z-10">
            <video
              ref={videoElRef}
              className="h-screen w-screen object-cover"
              autoPlay
              muted
              loop
              playsInline
              src="https://d10e61ktwxmsiz.cloudfront.net/Sequence_01_1_f7eadefc18.mp4"
            />
          </div>
        </div>
      </div>

      {/* 4. EXPERIENCE SECTION */}
      <div ref={expSectionRef} className="relative w-auto">
        {EXPERIENCE_IMAGES.map((img, idx) => (
          <div
            key={img.src}
            ref={(el) => (expImgRefs.current[idx] = el)}
            className={img.wrapperClass}
            onMouseEnter={() => setCursorActive(true)}
            onMouseLeave={() => setCursorActive(false)}
            onClick={() => {
              setCursorActive(false);
              navigate("/gallery");
            }}
          >
            <img src={img.src} alt="Workplace Interior" loading="lazy" className="w-full cursor-none" />
          </div>
        ))}

        <div className="flex flex-col items-center justify-center z-30">
          <div className="fbp-light uppercase tracking-[0.5rem] sm:tracking-[1rem] my-20 sm:my-36 text-sm sm:text-base">
            Our Solutions
          </div>
          <div className="fbp-light text-center text-3xl sm:text-5xl md:text-7xl z-10 mx-4 sm:mx-12">
            A smooth journey, <br />
            <span className="fdp-light-italic">from</span> concept
            <span className="fdp-light-italic"> to</span> completion.
          </div>

          <div className="mt-16 sm:mt-24 flex w-full flex-col items-center justify-center">
            <div className="fdp-light w-11/12 indent-4 sm:indent-8 text-xl sm:w-8/12 lg:w-5/12 sm:text-3xl lg:text-5xl">
              <div>
                Every project presents unique challenges and possibilities, but at{" "}
                <span className="fdp-light-italic">BVP Infra</span>, our expertise ensures a
                smooth journey with{" "}
                <span className="fdp-light-italic">quality, transparency, and collaboration</span>.
              </div>
              <br />
              <div>
                Our streamlined approach guarantees{" "}
                <span className="fdp-light-italic">efficiency</span>,{" "}
                <span className="fdp-light-italic">precision</span>, and{" "}
                <span className="fdp-light-italic">innovation</span> — from stakeholder relations
                and location analysis to space planning and property development.
              </div>
              <br />
              <div className="mb-12">
                Pioneering excellence in infrastructure solutions, we craft workplaces where
                productivity<span className="fdp-light-italic"> thrives</span>."
              </div>
            </div>

            <div className="h-[220px] sm:h-[300px] w-full relative overflow-hidden">
              <div
                ref={kimDoorRef}
                className="hide-cursor absolute right-0 w-9/12 sm:w-auto max-w-[650px]"
                onMouseEnter={() => setCursorActive(true)}
                onMouseLeave={() => setCursorActive(false)}
                onClick={() => {
                  setCursorActive(false);
                  navigate("/about");
                }}
              >
                <img
                  src="https://d10e61ktwxmsiz.cloudfront.net/kim_door_crop_30830ab3a6.jpg"
                  alt="BVP Infra Studio"
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. STUDIO MARQUEE BANNER */}
      <div
        ref={studioBannerRef}
        className="mt-16 sm:mt-24 flex h-[60vh] sm:h-screen w-full flex-col items-center justify-center relative overflow-hidden"
      >
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-cover bg-center saturate-100"
          style={{
            backgroundImage:
              "url('https://d10e61ktwxmsiz.cloudfront.net/wood_texture_ecbe1c11f1.jpg')",
          }}
        >
          <div className="flex h-full items-center justify-center w-full relative">
            <div className="fdp-light-italic absolute z-30 h-full w-full overflow-hidden whitespace-nowrap text-[8rem] sm:text-[18rem] lg:text-[28rem] text-white pointer-events-none">
              <div
                ref={studioMarqueeRef}
                className="pointer-events-none flex h-full items-center justify-center"
              >
                BVP Infra - BVP Infra - BVP Infra -
              </div>
            </div>

            <div className="hide-cursor w-full flex flex-row justify-end pr-4 sm:pr-0">
              <div
                onMouseEnter={() => setCursorActive(true)}
                onMouseLeave={() => setCursorActive(false)}
                onClick={() => {
                  setCursorActive(false);
                  navigate("/innovations");
                }}
                className="w-6/12 sm:w-5/12 lg:w-3/12 z-50 cursor-none"
              >
                <img
                  src="https://d10e61ktwxmsiz.cloudfront.net/office_walking_96529cd01c.jpg"
                  alt="BVP Infra Office"
                  loading="lazy"
                  className="pointer-events-none w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. SERVICES / INNOVATIONS SECTION */}
      <div className="flex min-h-screen flex-col items-center justify-center overflow-hidden">
        <div className="fbp-light py-16 sm:py-24 uppercase tracking-[0.5rem] sm:tracking-[1rem] md:py-36 text-sm sm:text-base">
          What We Offer
        </div>

        <div className="flex min-h-screen flex-col justify-center w-full">
          <div className="fbp-light mx-auto text-center text-3xl sm:text-5xl md:text-7xl px-4">
            <div>Building the Future: </div>
            <div className="fdp-light-italic">BVP Infra’s Expertise</div>
          </div>

          <div
            onClick={() => navigate("/innovations")}
            className="group mx-auto my-16 sm:my-36 flex w-48 cursor-pointer items-center justify-center"
          >
            <div className="ssp-medium rounded-full px-6 py-14 uppercase outline transition-colors hover:bg-black hover:text-white">
              Services
            </div>
          </div>

          <div className="fdp-light mx-auto w-11/12 indent-4 sm:indent-8 text-xl sm:w-8/12 sm:pt-24 sm:text-3xl md:w-8/12 lg:text-5xl">
            BVP Infra specializes in designing{" "}
            <span className="fdp-light-italic">dynamic spaces</span>, transforming{" "}
            <span className="fdp-light-italic">workplaces</span>, and delivering top-tier{" "}
            <span className="fdp-light-italic">maintenance solutions</span> across Hyderabad.
            <br />
            <br />
            <div className="indent-4 sm:indent-8">
              Welcome to <span className="fdp-light-italic">turnkey corporate interiors</span>,{" "}
              <span className="fdp-light-italic">AV &amp; networking</span>, and{" "}
              <span className="fdp-light-italic">facilities excellence</span>.
            </div>
          </div>

          <div className="fbp-light mx-auto flex h-full w-11/12 flex-col justify-center pt-16 sm:pt-36 text-2xl sm:text-4xl xl:text-6xl text-black lg:w-10/12 lg:[&>*]:mb-48">
            <div
              ref={(el) => (serviceRowRefs.current[0] = el)}
              className="w-full mx-auto mb-16 sm:mb-24 flex justify-center"
            >
              <div className="w-full flex flex-col items-center justify-center md:flex-row">
                <div className="flex items-start justify-center md:w-1/2 p-6 sm:p-12">
                  <div className="fdp-light mr-4 hidden rounded-full px-2 py-1 text-xl xl:block">
                    I.
                  </div>
                  <div className="uppercase text-center xl:text-left">
                    Corporate Space Transformation
                  </div>
                </div>
                <div
                  className="w-full md:w-1/2 cursor-none"
                  onMouseEnter={() => setCursorActive(true)}
                  onMouseLeave={() => setCursorActive(false)}
                  onClick={() => {
                    setCursorActive(false);
                    navigate("/innovations");
                  }}
                >
                  <video
                    src="https://d10e61ktwxmsiz.cloudfront.net/Nowita_Small_1_Muted_2b1f56bfab.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div
              ref={(el) => (serviceRowRefs.current[1] = el)}
              className="w-full mx-auto mb-16 sm:mb-24 flex justify-center"
            >
              <div className="w-full flex flex-col-reverse items-center justify-center md:flex-row">
                <div
                  className="w-full md:w-1/2 cursor-none"
                  onMouseEnter={() => setCursorActive(true)}
                  onMouseLeave={() => setCursorActive(false)}
                  onClick={() => {
                    setCursorActive(false);
                    navigate("/innovations");
                  }}
                >
                  <video
                    src="https://d10e61ktwxmsiz.cloudfront.net/Nowita_Small_2_muted_89126b6638.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full"
                  />
                </div>
                <div className="flex items-start justify-center w-full md:w-1/2 p-6 sm:p-12">
                  <div className="fdp-light mr-4 hidden rounded-full px-2 py-1 text-xl xl:block">
                    II.
                  </div>
                  <div className="text-center xl:text-left uppercase">
                    Office Renovation &amp; Remodeling
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={(el) => (serviceRowRefs.current[2] = el)}
              className="w-full mx-auto flex justify-center"
            >
              <div className="w-full flex flex-col items-center justify-center md:flex-row">
                <div className="flex items-start justify-center md:w-1/2 p-6 sm:p-12">
                  <div className="fdp-light mr-4 hidden rounded-full px-2 py-1 text-xl xl:block">
                    III.
                  </div>
                  <div className="text-center uppercase xl:text-left">
                    Facility Management &amp; Maintenance
                  </div>
                </div>
                <div
                  className="w-full md:w-1/2 cursor-none"
                  onMouseEnter={() => setCursorActive(true)}
                  onMouseLeave={() => setCursorActive(false)}
                  onClick={() => {
                    setCursorActive(false);
                    navigate("/innovations");
                  }}
                >
                  <video
                    src="https://d10e61ktwxmsiz.cloudfront.net/Nowita_Small_3_muted_613938aaad.mp4"
                    className="object-cover w-full"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7. PROJECTS MARQUEE BANNER */}
      <div
        ref={projectsBannerRef}
        className="mt-16 sm:mt-24 flex h-[60vh] sm:h-screen w-full flex-col items-center justify-center relative overflow-hidden"
      >
        <div
          style={{
            backgroundImage:
              "url('https://d10e61ktwxmsiz.cloudfront.net/green_grass_6cb33826ec.jpg')",
          }}
          className="flex h-full w-full flex-col items-center justify-center bg-cover bg-center saturate-100"
        >
          <div className="flex h-full items-center justify-center w-full relative">
            <div className="fdp-light-italic absolute z-30 h-full w-full overflow-hidden whitespace-nowrap text-[8rem] sm:text-[18rem] lg:text-[28rem] text-white pointer-events-none">
              <div
                ref={projectsMarqueeRef}
                className="pointer-events-none flex h-full items-center justify-center z-20"
              >
                Projects - Projects - Projects - Projects -
              </div>
            </div>

            <div className="hide-cursor w-full flex flex-row justify-end pr-4 sm:pr-0">
              <div
                onClick={() => {
                  setCursorActive(false);
                  navigate("/projects");
                }}
                onMouseEnter={() => setCursorActive(true)}
                onMouseLeave={() => setCursorActive(false)}
                className="w-6/12 sm:w-5/12 lg:w-3/12 z-30 cursor-none"
              >
                <img
                  src="https://d10e61ktwxmsiz.cloudfront.net/wilson_avee_ef3bd57b76.jpg"
                  alt="BVP Infra Project"
                  loading="lazy"
                  className="pointer-events-none w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 8. SELECTED WORKS */}
      <div>
        <div className="fbp-light my-20 sm:my-36 text-center uppercase tracking-[0.5rem] sm:tracking-[1rem] text-sm sm:text-base">
          Our Solutions
        </div>
        <div className="fbp-light mx-auto text-center text-3xl sm:text-5xl md:text-7xl px-4">
          The Pinnacle of <br /> <span className="fdp-light-italic">Workplace Solutions</span>
        </div>

        <div
          onClick={() => navigate("/projects")}
          className="group mx-auto my-16 sm:my-36 flex w-48 cursor-pointer items-center justify-center"
        >
          <div className="relative">
            <div className="ssp-medium rounded-full transition-colors px-5 py-12 uppercase outline hover:bg-black hover:text-white">
              View All
            </div>
          </div>
        </div>

        <div className="mx-auto w-11/12">
          <div className="flex flex-row flex-wrap justify-between gap-12">
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => (projectCardRefs.current[idx] = el)}
                className="w-full md:w-5/12"
              >
                <div>
                  <div className="fbp-light my-4 sm:my-6 flex w-24 items-center justify-center text-5xl"></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onMouseEnter={() => setCursorActive(true)}
                    onMouseLeave={() => setCursorActive(false)}
                    onClick={() => {
                      setCursorActive(false);
                      navigate("/projects");
                    }}
                    className="w-full aspect-[3/4] rounded-2xl object-cover select-none cursor-none"
                  />
                  <div className="flex xl:flex-row flex-col text-center xl:text-left items-center justify-between">
                    <div>
                      <div className="brown-sugar text-5xl sm:text-[7vw] sm:h-[8vw] my-3">
                        {project.title}
                      </div>
                      <div className="flex flex-row items-center justify-center xl:justify-start fdp-light leading-snug">
                        {project.subtitle}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 9. NEWSLETTER */}
      <div className="mt-20 sm:mt-36 bg-[#2A3923] py-12 text-white">
        <div className="fbp-light my-8 sm:my-12 text-center uppercase tracking-[0.5rem] sm:tracking-[1rem] text-sm sm:text-base">
          Newsletter
        </div>
        <div className="mx-auto flex w-11/12 flex-col-reverse items-center justify-between lg:flex-row">
          <div className="flex flex-col lg:w-7/12 xl:w-7/12">
            <div className="fdp-semi-b text-3xl sm:text-6xl lg:text-7xl">
              Build <span className="fdp-light-italic">smarter</span> spaces
            </div>
            <div className="ssp-light mt-4 text-sm sm:text-base">
              Elevate your corporate workspace with BVP Infra insights—your gateway to modern office
              interiors, turnkey renovation trends, AV &amp; networking upgrades, and facility
              management best practices in Hyderabad. Subscribe now to transform your workplace into
              a hub of productivity and style.
            </div>
            <div className="ssp-medium mt-8 sm:mt-12">Enter your email:</div>
            <div className="flex flex-col xl:block">
              {newsletterDone ? (
                <div className="mt-6 text-xl fdp-light-italic text-[#fff3e4]">
                  Thank you for subscribing to BVP Infra.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit}>
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full p-3 text-black xl:mr-12 xl:w-6/12 outline-none"
                    placeholder="ex: info@bvpinfra.co.in"
                  />
                  <button
                    className="mx-auto mt-5 py-3 xl:py-0 xl:mt-12 xl:h-24 xl:w-24 w-full rounded-md xl:rounded-full outline hover:bg-white hover:text-black hover:outline-none transition-colors"
                    type="submit"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          </div>
          <div className="hidden lg:block mb-12 lg:mb-0 lg:w-4/12">
            <img
              src="https://d10e61ktwxmsiz.cloudfront.net/board_1_4a29b96b73.jpg"
              alt="BVP Infra Materials"
              loading="lazy"
              className="mx-auto"
            />
          </div>
        </div>
      </div>

      {/* 10. LET'S GET STARTED / CONTACT */}
      <div className="bg-brand-background mb-20 sm:mb-36">
        <div className="flex w-full flex-col items-center justify-center">
          <div className="fbp-light uppercase tracking-[.5rem] my-20 sm:my-36 lg:tracking-[1rem] text-center text-sm sm:text-base">
            Let's get started
          </div>
          <div className="h-auto flex flex-col lg:flex-row w-full items-center justify-center">
            <div className="flex h-full sm:w-1/2 w-11/12 items-center justify-center">
              <div className="flex w-full items-center justify-center">
                <img
                  src="https://d10e61ktwxmsiz.cloudfront.net/postcard_d887e76a3e.jpg"
                  alt="BVP Infra Contact"
                  loading="lazy"
                  className="lg:w-8/12 h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="fbp-light flex w-11/12 lg:w-1/2 flex-col mt-12 lg:mt-0">
              <div className="mb-4 text-4xl sm:text-5xl text-center lg:text-left lg:text-6xl uppercase">
                Contact
              </div>
              {contactDone ? (
                <div className="mt-6 text-2xl fdp-light-italic">
                  Thank you, {contactForm.name}. Our BVP Infra team will be in touch shortly.
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="mt-6 w-full lg:w-10/12 [&>*]:mb-4 fdp-light"
                >
                  <input
                    className="w-full appearance-none border-b border-brand-dark-brown bg-brand-background text-2xl placeholder-black outline-none py-2"
                    placeholder="Your Name"
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                  <input
                    className="w-full appearance-none border-b border-brand-dark-brown bg-brand-background text-2xl placeholder-black outline-none py-2"
                    placeholder="Your Email"
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  />
                  <div className="flex h-auto w-auto flex-col">
                    <div className="relative h-[200px] w-full">
                      <textarea
                        placeholder="Your Message"
                        className="bg-transparent z-10 h-full w-full mt-4 text-2xl placeholder-black outline-none leading-10 resize-none"
                        cols="30"
                        rows="4"
                        maxLength="260"
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, message: e.target.value })
                        }
                      />
                      <div className="pointer-events-none absolute bottom-0 left-0 right-0 top-0 z-20 flex flex-col items-stretch mt-12 gap-y-10">
                        <div className="h-[1px] bg-brand-dark-brown"></div>
                        <div className="h-[1px] bg-brand-dark-brown"></div>
                        <div className="h-[1px] bg-brand-dark-brown"></div>
                        <div className="h-[1px] bg-brand-dark-brown"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col lg:flex-row items-center justify-between pt-4">
                    <label className="flex flex-row items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="accent-brand-black"
                        checked={contactForm.agreed}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, agreed: e.target.checked })
                        }
                      />
                      <div className="pl-2">I agree to be contacted by BVP Infra</div>
                    </label>
                    <div>
                      <button
                        className="rounded-3xl bg-brand-black mt-12 lg:mt-0 px-8 py-3 uppercase text-brand-background hover:opacity-85 transition-opacity"
                        type="submit"
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
