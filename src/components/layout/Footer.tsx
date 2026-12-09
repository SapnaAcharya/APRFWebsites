
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            APRF
          </Link>

          <h3>Apex Policy Research Foundation</h3>

          <p>
            Evidence. Innovation. Sustainability.
          </p>

          <p className="footer-description">
            Advancing research, informed policy and
            sustainable development.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/policy-research">Policy Research</Link>
          <Link href="/projects">Projects</Link>
        </div>

        <div className="footer-column">
          <h4>Resources</h4>
          <Link href="/publications">Publications</Link>
          <Link href="/events">Events</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-column footer-contact">
          <h4>Contact Information</h4>

          <p>
            <MapPin size={16} />
            Shantinagar, Kathmandu, Nepal
          </p>

          <p>
            <Phone size={16} />
            +977 – 1 – 4516444
          </p>

          <p>
            <Mail size={16} />
            info@aprfnepal.org
          </p>

          <Link
            href="https://www.aprfnepal.org"
            target="_blank"
          >
            www.aprfnepal.org <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          {/* © {new Date().getFullYear()} Apex Policy Research
          Foundation. All rights reserved. */}
          © 2026 Apex Policy Research
Foundation. All rights reserved.
        </p>

        <span>
          Evidence <i /> Innovation <i /> Sustainability
        </span>
      </div>
    </footer>
  );
}
