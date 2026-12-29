import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";

const NAV_ITEMS = [
  { num: "01. ", label: "Home", to: "/" },
  { num: "02. ", label: "Projects", to: "/projects" },
  { num: "03. ", label: "Turnkey", to: "/innovations" },
  { num: "04. ", label: "Gallery", to: "/gallery" },
  { num: "05. ", label: "Interiors", to: "/press" },
  { num: "06. ", label: "About", to: "/about" },
  { num: "07. ", label: "Renovation", to: "/innovations" },
  { num: "08. ", label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuVisible, setMenuVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const linkSectionRef = useRef(null);
  const bar1Ref = useRef(null);
  const bar2Ref = useRef(null);
  const bar3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(containerRef.current, {
        backgroundColor: menuVisible ? "#2A3923" : "#ffffff",
        duration: 0.45,
        ease: "power2.out",
      });

      gsap.to(logoRef.current, {
        opacity: menuVisible ? 0 : 1,
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(linkSectionRef.current, {
        height: menuVisible ? "auto" : 0,
        duration: 0.35,
        ease: "power2.inOut",
      });

      gsap.to(bar1Ref.current, {
        y: menuVisible ? 160 : 0,
        rotation: menuVisible ? 45 : 0,
        fill: menuVisible ? "#FFFFFF" : "#000000",
        transformOrigin: "center center",
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(bar2Ref.current, {
        opacity: menuVisible ? 0 : 1,
        fill: menuVisible ? "#FFFFFF" : "#000000",
        duration: 0.15,
      });

      gsap.to(bar3Ref.current, {
        y: menuVisible ? -160 : 0,
        rotation: menuVisible ? -45 : 0,
        fill: menuVisible ? "#FFFFFF" : "#000000",
        transformOrigin: "center center",
        duration: 0.3,
        ease: "power2.out",
      });
    });

    return () => ctx.revert();
  }, [menuVisible]);

  const handleLinkClick = (item, e) => {
    e.stopPropagation();
    setMenuVisible(false);
    navigate(item.to);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div
      className="sticky top-0 z-50 flex justify-center"
      onMouseEnter={() => setMenuVisible(true)}
      onMouseLeave={() => setMenuVisible(false)}
      onClick={() => setMenuVisible((prev) => !prev)}
    >
      <div
        ref={containerRef}
        className="absolute mx-auto h-auto w-11/12 sm:w-10/12 xl:w-6/12 rounded-b-2xl py-2 sm:py-3 text-sm tracking-widest shadow-xl"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="menu-content fbp-light flex flex-row items-center justify-between px-3 sm:px-4">
          <div
            ref={logoRef}
            onClick={(e) => {
              e.stopPropagation();
              setMenuVisible(false);
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none"
          >
            <img
              src="/brand/bvp-logo.jpeg"
              alt="BVP Turnkey Projects"
              className="h-10 sm:h-14 md:h-16 w-auto object-contain"
            />
            <span className="text-base sm:text-xl md:text-2xl tracking-tight text-black">
              <span className="fdp-black">BVP</span>{" "}
              <span className="fbp-light text-neutral-600">Turnkey Projects</span>
            </span>
          </div>
          <div
            className="p-3 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setMenuVisible((prev) => !prev);
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 448 512">
              <path
                ref={bar1Ref}
                d="M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96z"
                fill="#000000"
              />
              <path
                ref={bar2Ref}
                d="M0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32z"
                fill="#000000"
              />
              <path
                ref={bar3Ref}
                d="M448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z"
                fill="#000000"
              />
            </svg>
          </div>
        </div>

        <div ref={linkSectionRef} className="link-section overflow-hidden" style={{ height: 0 }}>
          <div className="content fdp-light-italic h-auto px-6 sm:px-12 py-4 sm:py-12">
            <div className="links h-auto text-2xl sm:text-4xl md:text-6xl tracking-wide text-white [&>*]:my-4 sm:[&>*]:my-6 [&>*]:cursor-pointer [&>*]:justify-center">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.to === "/"
                    ? location.pathname === "/" || location.pathname === "/home"
                    : location.pathname.startsWith(item.to) && item.label !== "Facilities";
                return (
                  <div key={item.label} className="flex items-center">
                    <div className={isActive ? "border-b-[1px] border-white" : ""}>
                      <div
                        onClick={(e) => handleLinkClick(item, e)}
                        className="transition-opacity hover:opacity-75"
                      >
                        <span className="text-lg ssp-light">{item.num}</span>
                        {item.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
