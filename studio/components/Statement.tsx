import Image from "next/image";

/** The whole offer said once, as loud as a flyer. */
export function Statement() {
  const snap = (src: string) => <Image src={src} alt="" width={240} height={160} sizes="180px" />;
  return (
    <>
      <div className="checks" aria-hidden="true" />
      <section aria-label="What we do in one line" className="section say-band">
        <p className="display">
          we throw <em style={{ color: "var(--lime)" }}>events</em> {snap("/images/events/bull-vs-bear-crew.jpg")} people{" "}
          {snap("/images/events/pizza-party.jpg")} say <em style={{ color: "var(--pink)" }}>yes</em> to.{" "}
          {snap("/images/events/pickleball.jpg")} sino g?
        </p>
      </section>
      <div className="checks" aria-hidden="true" />
    </>
  );
}
