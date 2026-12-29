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
            End-to-End Office Renovation, 🌇 <br /> Corporate Interiors in Hyderabad 🏢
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
                  href="https://www.facebook.com/BVPInfraHyderabad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75 transition-opacity"
                >
                  Facebook
                </a>
              </div>
              <div className="fdp-light tracking-widest">
                <a
                  href="https://bvpinfra.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-75 transition-opacity"
                >
                  Instagram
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
                <div className="mt-2 text-sm opacity-80">GSTIN: 36ABBFB8138N1Z3</div>
              </div>
            </div>

            <div>
              <div className="fdp-black uppercase tracking-wider">Contact</div>
              <br />
              <div className="fdp-light tracking-widest">
                <a href="mailto:info@bvpinfra.co.in" className="hover:opacity-75 transition-opacity">
                  info@bvpinfra.co.in
                </a>
              </div>
              <div className="fdp-light tracking-widest break-all sm:break-normal">
                <a
                  href="mailto:vinod.bodrathi@bvpinfra.co.in"
                  className="hover:opacity-75 transition-opacity"
                >
                  vinod.bodrathi@bvpinfra.co.in
                </a>
              </div>
              <div className="fdp-light tracking-widest mt-1">
                <a href="tel:+919392180518" className="hover:opacity-75 transition-opacity">
                  +91 93921 80518
                </a>
              </div>
            </div>
          </div>

          <div className="fbp-light tracking-widest">© BVP TURNKEY PROJECTS 2026</div>
          <div className="fbp-light tracking-widest text-sm mt-12">
            BVP Turnkey Projects — Corporate Office Design &amp; Build (A BVP Infra Group Company)
          </div>
        </div>
      </div>
    </footer>
  );
}
