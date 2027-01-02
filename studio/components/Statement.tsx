import Image from "next/image";

/** The whole offer said once, as loud as a flyer. */
export function Statement() {
  const snap = (src: string) => <Image src={src} alt="" width={240} height={160} sizes="180px" />;
  return (
    <>
      <div className="checks" aria-hidden="true" />
      <section aria-label="What we do in one line" className="section say-band">
        <p className="display">
          we bring <em style={{ color: "var(--lime)" }}>life</em> {snap("/images/events/bull-vs-bear-crew.jpg")} and{" "}
          <em style={{ color: "var(--cyan)" }}>energy</em> {snap("/images/events/pizza-party.jpg")} to your{" "}
          <em style={{ color: "var(--pink)" }}>brands</em>. {snap("/images/events/pickleball.jpg")} sino g?
        </p>
      </section>
      <div className="checks" aria-hidden="true" />
    </>
  );
}
