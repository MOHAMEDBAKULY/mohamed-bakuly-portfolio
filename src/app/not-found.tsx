import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-32">
      <p className="t-label text-muted">404</p>
      <h1 className="t-h1 mt-5">This page wandered off.</h1>
      <p className="mt-6 max-w-md text-muted">
        The address doesn&apos;t match anything on the site. The work is still here.
      </p>
      <ArrowLink href="/work" className="mt-8">
        Back to selected work
      </ArrowLink>
    </Container>
  );
}
