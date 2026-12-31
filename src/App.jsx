import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import React, { useState, useEffect, useRef } from "react";
import "./App.css";





const BUSINESS = {
  name: "VESPER",
  highlight: "ELECTRICAL",
  owner: "Sam Blackburn",
  phone: "0436 816 096",
  phoneRaw: "0436816096",
  email: "sam@vesperelectrical.com.au",
  region: "Maitland, Newcastle & Cessnock",
  suburbs: [
    "Maitland",
    "Newcastle",
    "Cessnock",
    "East Maitland",
    "Rutherford",
    "Thornton",
    "Kurri Kurri",
    "Lake Macquarie",
  ],
  services: [
    {
      icon: "🔌",
      title: "EV Charger Installations",
      desc: "Certified installation of Tesla Wall Connectors and all major home electric vehicle charging stations for fast, safe overnight charging.",
    },
    {
      icon: "💡",
      title: "Custom LED & Feature Lighting",
      desc: "Architectural strip lighting, pendant lights, downlight upgrades, and outdoor security lighting designed to transform your space.",
    },
    {
      icon: "🏠",
      title: "New Builds & Renovations",
      desc: "Complete rough-in and fit-off wiring for kitchen remodels, extensions, granny flats, and brand-new residential homes.",
    },
    {
      icon: "⚡",
      title: "Switchboard Upgrades",
      desc: "Modernise old fuse boxes with compliant safety switches (RCDs) and surge protection to keep your family and appliances safe.",
    },
    {
      icon: "🛠️",
      title: "Fault Finding & 24/7 Repairs",
      desc: "Fast diagnosis and repair for power outages, tripping circuits, damaged wiring, and urgent electrical emergencies.",
    },
    {
      icon: "🌀",
      title: "Power Points & Ceiling Fans",
      desc: "Extra indoor/outdoor weatherproof outlets, USB sockets, smoke alarm compliance, and quiet ceiling fan installations.",
    },
  ],
};

export default function App() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const formData = new FormData(e.target);
    formData.append("access_key", "c81bf028-0543-47d9-acb0-2aeaa8586c45");
    formData.append("subject", "New Quote Request - Vesper Electrical");

    try {
      const response = await fetch("https://web3forms.com/api/v1.0/form", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        e.target.reset();
      } else {
        setError("Something went wrong. Please call Sam directly.");
      }
    } catch {
      setError("Network error. Please call Sam directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Header */}
      <header>
        <div className="container nav-inner">
          <a href="#" className="logo">
            ⚡ {BUSINESS.name} <span>{BUSINESS.highlight}</span>
          </a>
          <a href={`tel:${BUSINESS.phoneRaw}`} className="nav-cta">
            Call {BUSINESS.phone}
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container reveal">
          <div className="badge">★ 5.0 Rated • {BUSINESS.region}</div>
          <h1>Reliable, Licensed Electrical Work Done Right the First Time.</h1>
          <p>
            From Tesla & home EV charger installations to custom LED lighting,
            switchboard upgrades, and full residential renovations—Vesper
            Electrical delivers clean, safe workmanship across the Hunter Region.
          </p>
          <div className="hero-buttons">
            <a href="#quote" className="btn-primary">
              Request a Free Quote
            </a>
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-secondary">
              Call Sam: {BUSINESS.phone}
            </a>
          </div>
          <div className="trust-bar">
            <div className="trust-item">
              <span className="trust-dot">✓</span> Fully Licensed & Insured
            </div>
            <div className="trust-item">
              <span className="trust-dot">✓</span> 24/7 Emergency Callouts
            </div>
            <div className="trust-item">
              <span className="trust-dot">✓</span> Upfront, Honest Pricing
            </div>
            <div className="trust-item">
              <span className="trust-dot">✓</span> Clean & Tidy Worksite
              Guarantee
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services">
        <div className="container">
          <div className="section-header reveal">
            <h2>Residential & Commercial Electrical Services</h2>
            <p>
              Quality electrical solutions tailored for homeowners, builders,
              and local businesses.
            </p>
          </div>
          <div className="services-grid">
            {BUSINESS.services.map((service, index) => (
              <div className="card reveal" key={index}>
                <div className="card-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas & Review */}
      <section className="split-section">
        <div className="container split-grid reveal">
          <div>
            <h2>Proudly Servicing the Hunter Region</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.75rem" }}>
              Locally owned and operated by {BUSINESS.owner}, providing prompt
              arrivals and clear communication across Maitland and surrounding
              suburbs.
            </p>
            <div className="areas-list">
              {BUSINESS.suburbs.map((suburb, index) => (
                <span className="area-tag" key={index}>
                  {suburb}
                </span>
              ))}
            </div>
          </div>

          <div className="review-box">
            <div className="stars">★★★★★</div>
            <p style={{ fontStyle: "italic", marginBottom: "1rem" }}>
              "We cannot recommend Sam from Vesper Electrical highly enough!
              Punctual, super neat with his cabling, and explained everything
              clearly from start to finish."
            </p>
            <strong style={{ color: "var(--accent)", fontSize: "0.9rem" }}>
              — Verified Local Google Review
            </strong>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="quote">
        <div className="container quote-wrapper reveal">
          <div>
            <h2>Get a Fast, Free Quote</h2>
            <p style={{ color: "var(--text-muted)", marginTop: "0.75rem" }}>
              Need an EV charger installed, lighting upgraded, or an urgent
              electrical issue sorted? Fill out the form and Sam will get back
              to you promptly.
            </p>
            <div className="contact-details">
              <div>
                <strong>Direct Phone</strong>
                <span>{BUSINESS.phone}</span>
              </div>
              <div>
                <strong>Email</strong>
                <span>{BUSINESS.email}</span>
              </div>
              <div>
                <strong>Availability</strong>
                <span>Open 24 Hours for Emergency Callouts</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Full Name" required />
            <input type="tel" placeholder="Phone Number" required />
            <input type="email" placeholder="Email Address" required />
            <select required defaultValue="">
              <option value="" disabled>
                Select Service Needed
              </option>
              <option>EV Charger Installation</option>
              <option>Lighting / Ceiling Fans</option>
              <option>Switchboard Upgrade</option>
              <option>Renovation / New Build</option>
              <option>Emergency / Fault Finding</option>
              <option>Other Electrical Work</option>
            </select>
            <textarea
              rows="4"
              placeholder="Briefly describe the job and your suburb..."
              required
            ></textarea>
            <button type="submit">Send Quote Request →</button>

            {submitted && (
              <div id="formStatus" style={{ display: "block" }}>
                ✓ <strong>Demo Preview:</strong> In the live version, this
                inquiry is sent straight to <strong>{BUSINESS.email}</strong>!
              </div>
            )}
                        {error && (
              <div
                style={{
                  padding: "0.85rem",
                  borderRadius: "8px",
                  background: "rgba(239, 68, 68, 0.15)",
                  border: "1px solid rgba(239, 68, 68, 0.4)",
                  color: "#fca5a5",
                  fontSize: "0.9rem",
                }}
              >
                {error}
              </div>
            )}

          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          © 2026 Vesper Electrical • Licensed Electrician Servicing{" "}
          {BUSINESS.region} NSW
        </div>
      </footer>
    </>
  );
}
