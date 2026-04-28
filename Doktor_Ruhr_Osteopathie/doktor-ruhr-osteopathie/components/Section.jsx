import { Container } from "@/components/Container";

export function Section({ title, desc, children }) {
  return (
    <section className="section">
      <Container>
        <h2 className="sectionTitle">{title}</h2>
        {desc ? <p className="sectionDesc">{desc}</p> : null}
        {children}
      </Container>
    </section>
  );
}


