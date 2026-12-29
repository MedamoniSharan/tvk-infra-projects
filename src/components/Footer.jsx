import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand-black text-brand-background">
      <div className="p-6 sm:p-12">
        <div>
          <div className="mb-8 inline-block rounded-xl bg-white p-3 shadow-md">
            <img
              src="/brand/bvp-logo.jpeg"
              alt="BVP Turnkey Projects"
              className="h-14 sm:h-20 w-auto object-contain"
            />
          </div>
          <div className="fbp-light uppercase tracking-widest text-xl sm:text-3xl lg:text-5xl">
            IT &amp; Commercial Office Interiors, 🌇 <br /> End-to-End Turnkey Execution 🏢
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 my-10 sm:my-12">
            <div>
              <div className="fdp-black uppercase tracking-wider">Sitemap</div>
              <br />
              <div className="fdp-light tracking-widest">
                <Link to="/" className="hover:opacity-75 transition-opacity">
                  Home
                </Link>
              </div>
              <div className="fdp-light tracking-widest">
                <Link to="/innovations" className="hover:opacity-75 transition-opacity">
                  Turnkey Services
                </Link>
              </div>
              <div className="fdp-light tracking-widest">
                <Link to="/projects" className="hover:opacity-75 transition-opacity">
                  Projects
                </Link>
              </div>
              <div className="fdp-light tracking-widest">
                <Link to="/about" className="hover:opacity-75 transition-opacity">
                  About Us
                </Link>
              </div>
              <div className="fdp-light tracking-widest">
                <Link to="/contact" className="hover:opacity-75 transition-opacity">
                  Contact Us
                </Link>
              </div>
            </div>

            <div>
              <div className="fdp-black uppercase tracking-wider">Follow</div>
              <br />
              <div className="fdp-light tracking-widest">
                <a
                  href="https://bvp-turnkey.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75 transition-opacity"
                >
                  bvp-turnkey.com
                </a>
              </div>
              <div className="fdp-light tracking-widest">
                <a
                  href="https://www.facebook.com/BVPInfraHyderabad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75 transition-opacity"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div>
              <div className="fdp-black uppercase tracking-wider">Office</div>
              <br />
              <div className="fdp-light tracking-wider max-w-xs">
                <div>1-98/G/38, Plot No. 37 and 38,</div>
                <div>Luminous Spaces 1st Floor,</div>
                <div>Serenity Square, Madhapur Village,</div>
                <div>Hyderabad, Telangana, India - 500081</div>
              </div>
            </div>

            <div>
              <div className="fdp-black uppercase tracking-wider">Contact</div>
              <br />
              <div className="fdp-light tracking-widest">
                <a href="mailto:info@bvp-turnkey.com" className="hover:opacity-75 transition-opacity">
                  info@bvp-turnkey.com
                </a>
              </div>
              <div className="fdp-light tracking-widest break-all sm:break-normal">
                <a
                  href="mailto:Vinod.kumar@bvp-turnkey.com"
                  className="hover:opacity-75 transition-opacity"
                >
                  Vinod.kumar@bvp-turnkey.com
                </a>
              </div>
              <div className="fdp-light tracking-widest mt-1">
                <a href="tel:+919347653435" className="hover:opacity-75 transition-opacity">
                  +91 93476 53435
                </a>
              </div>
            </div>
          </div>

          <div className="fbp-light tracking-widest">© BVP TURNKEY PROJECTS PVT LTD 2026</div>
          <div className="fbp-light tracking-widest text-sm mt-12">
            BVP Turnkey Projects Pvt Ltd — IT &amp; Commercial Office Design, Renovation &amp; Execution
          </div>
        </div>
      </div>
    </footer>
  );
}
