type ProcessStepProps = {
  number: string;
  title: string;
  body: string;
};

export function ProcessStep({ number, title, body }: ProcessStepProps) {
  return (
    <div className="border-t border-border pt-6">
      <p className="t-label text-muted">{number}</p>
      <h3 className="t-h3 mt-4 uppercase">{title}</h3>
      <p className="t-muted mt-4">{body}</p>
    </div>
  );
}
