import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { PageShell } from "@/components/brand/page-shell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy | ${site.businessName}` },
      {
        name: "description",
        content: `Privacy policy for ${site.businessName}. Learn how we handle and protect your information.`,
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell>
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Legal</span>
          <h1 className="mt-3 text-4xl font-bold text-foreground sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: December 14, 2026</p>

          <div className="prose mt-8 max-w-none space-y-6 text-muted-foreground">
            <div>
              <h2 className="text-xl font-bold text-foreground">Overview</h2>
              <p className="mt-2">
                {site.businessName} ("we", "us", or "our") respects your privacy. This policy
                explains what information we collect, how we use it, and the choices you have. We
                collect only the information needed to respond to your estimate requests and provide
                our services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">Information We Collect</h2>
              <p className="mt-2">
                When you submit an estimate request or contact us, we may collect your name, phone
                number, email address, city or ZIP code, service type, and project details. We use
                this information solely to respond to your request and discuss your project.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">How We Use Information</h2>
              <p className="mt-2">
                We use the information you provide to contact you about your project, provide an
                estimate, schedule service, and communicate with you. We do not sell or rent your
                personal information to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">Your Choices</h2>
              <p className="mt-2">
                You may contact us at any time to request access to, correction of, or deletion of
                the personal information you have shared with us. To do so, email us at{" "}
                <a href={site.emailHref} className="font-medium text-foreground underline">
                  {site.email}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground">Contact</h2>
              <p className="mt-2">
                If you have questions about this privacy policy, contact us at{" "}
                <a href={site.emailHref} className="font-medium text-foreground underline">
                  {site.email}
                </a>{" "}
                or{" "}
                <a href={site.phoneHref} className="font-medium text-foreground underline">
                  {site.phone}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
