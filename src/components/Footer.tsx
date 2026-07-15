import { Link } from "react-router-dom";
import { site } from "../content/content";

export default function Footer(): JSX.Element {
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-wide px-5 py-16 sm:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <img
              src={site.logos.alternate}
              alt={`${site.name} logo`}
              className="h-14 w-auto"
            />
            <p className="mt-6 font-display text-lg text-bone/90">{site.footer.tagline}</p>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-20">
            <nav aria-label="Footer">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-mist">
                {site.footer.exploreHeading}
              </h2>
              <ul className="mt-4 space-y-3">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="text-sm text-bone/80 transition-colors hover:text-bone"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-mist">
                {site.footer.contactHeading}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-bone/80">
                <li>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="transition-colors hover:text-bone"
                  >
                    {site.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
                    className="transition-colors hover:text-bone"
                  >
                    Phone: {site.contact.phone}
                  </a>
                </li>
                <li>Fax: {site.contact.fax}</li>
                <li>{site.contact.name}</li>
                <li>{site.contact.address.line1}</li>
                <li>{site.contact.address.line2}</li>
                <li>{site.contact.address.country}</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-16 border-t border-bone/10 pt-6 text-xs text-bone/50">
          {site.footer.smallPrint}
        </p>
      </div>
    </footer>
  );
}
