
import { CalendarDays, FileText } from "lucide-react";
import CollectionPlaceholder from "@/components/publications/graphics/CollectionPlaceholder";
import PublicationListing from "@/components/publications/PublicationListing";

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

        <PublicationListing
          categories="aprf-bulletin"
          offset={1}
          searchLabel="Search bulletin editions"
          emptyAfterOffset={
            <CollectionPlaceholder
              shape="bulletin"
              label="BULLETIN ARCHIVE"
              title="No Earlier Editions Yet"
              text="Earlier bulletin editions will be listed here as new editions are published."
              link={false}
            />
          }
        >
          <CollectionPlaceholder
            shape="bulletin"
            label="BULLETIN ARCHIVE"
            title="Bulletin Archive Coming Soon"
            text="Previous bulletin editions will be organized here for convenient access and reference."
            link={false}
          >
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
          </CollectionPlaceholder>
        </PublicationListing>
      </div>
    </section>
  );
}
