export default function FaqList({ faqs }) {
  return <section className="sec wrap narrow"><h2>Frequently Asked Questions</h2>{faqs.map((f) => <details key={f.q} className="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>;
}
