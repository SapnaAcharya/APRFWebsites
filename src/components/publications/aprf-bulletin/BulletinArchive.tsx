
import {
  Archive,
  CalendarDays,
  FileText,
} from "lucide-react";

export default function BulletinArchive() {
  return (
    <section
      className="section aprf-bulletin-archive"
      id="bulletin-archive"
    >
      <div className="container">
        <div className="aprf-bulletin-section-heading">
          <div>
            <span className="section-label">
              EXPLORE PAST EDITIONS
            </span>

            <h2 className="section-heading">
              Bulletin <span className="green-text">Archive.</span>
            </h2>

            <p className="section-description">
              Browse previous bulletin editions and institutional
              publications.
            </p>
          </div>
        </div>

        <div className="aprf-bulletin-archive-empty">
          <div className="aprf-bulletin-archive-icon">
            <Archive size={30} />
          </div>

          <h3>Bulletin Archive Coming Soon</h3>

          <p>
            Previous bulletin editions will be organized here
            for convenient access and reference.
          </p>

          <div className="aprf-bulletin-archive-features">
            <span>
              <CalendarDays size={15} />
              Year-wise organization
            </span>

            <span>
              <FileText size={15} />
              Digital editions
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
