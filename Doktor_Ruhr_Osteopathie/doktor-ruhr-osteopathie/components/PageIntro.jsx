import Image from "next/image";

export function PageIntro({ title, lead, image }) {
  return (
    <section className="section">
      <div className="container">
        <div className="split">
          <div className="card pad">
            <h1 className="heroTitle" style={{ fontSize: 34, marginBottom: 10 }}>
              {title}
            </h1>
            <p className="sectionDesc" style={{ marginBottom: 0 }}>
              {lead}
            </p>
          </div>
          <div className="heroImg">
            <Image alt="" src={image} width={980} height={640} />
          </div>
        </div>
      </div>
    </section>
  );
}


