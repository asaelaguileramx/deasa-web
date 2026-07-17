import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: 80, minHeight: "50vh" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <p className="readout" style={{ justifyContent: "center" }}><span className="tick" /> 404</p>
        <h1 style={{ fontSize: 28, fontWeight: 640, letterSpacing: "-.02em", marginTop: 14 }}>Page not found</h1>
        <p style={{ color: "var(--gray-500)", marginTop: 8 }}>The page you’re looking for isn’t here.</p>
        <div style={{ marginTop: 22 }}><Link className="btn btn-primary" href="/">Back to home →</Link></div>
      </div>
    </section>
  );
}
