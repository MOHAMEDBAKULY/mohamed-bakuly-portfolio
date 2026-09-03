import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";

export default function ProjectNotFound() {
  return (
    <Container className="py-32">
      <h1 className="t-h1">This project wandered off.</h1>
      <p className="mt-6 max-w-md text-muted">
        The case study you&apos;re looking for is not here. The selected work is still on the
        other side of the door.
      </p>
      <ArrowLink href="/work" className="mt-8">
        Back to selected work
      </ArrowLink>
    </Container>
  );
}
