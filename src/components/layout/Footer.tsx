import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { footerColumns, siteConfig } from "@/app/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white text-sm">
      <Container className="py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-base font-semibold tracking-tight text-brand">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="mt-5 space-y-1 text-muted">
              <p>{siteConfig.contact.address}</p>
              <p>{siteConfig.contact.phone}</p>
              <p>{siteConfig.contact.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-items-end">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-muted transition-colors hover:text-brand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.name}. Todos los derechos reservados.
          </p>
          <div className="flex gap-5">
            <Link href="/aviso-de-privacidad" className="hover:text-brand">
              Aviso de privacidad
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
