import Image from "next/image";

/** The whole offer said once, as loud as a flyer. */
export function Statement() {
  const snap = (src: string) => <Image src={src} alt="" width={240} height={160} sizes="180px" />;
  return (
    <>
      <div className="checks" aria-hidden="true" />
      <section aria-label="What we throw" className="section say-band">
        <p className="display">
          we throw <em style={{ color: "var(--lime)" }}>fun runs</em>, {snap("/images/events/bull-vs-bear-crew.jpg")} trading
          battles, <em style={{ color: "var(--cyan)" }}>meetups</em>, product launches,{" "}
          <em style={{ color: "var(--pink)" }}>pizza parties</em>, {snap("/images/events/pizza-party.jpg")} pickleball and{" "}
          <em style={{ color: "var(--sun)" }}>concerts</em>. {snap("/images/events/pickleball.jpg")} sino g?
        </p>
      </section>
      <div className="checks" aria-hidden="true" />
    </>
  );
}
