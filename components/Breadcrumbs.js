import Link from "next/link";
export default function Breadcrumbs({ items }) {
  return <nav className="crumbs wrap" aria-label="Breadcrumb"><ol>{items.map(([l, h], i) => <li key={l}>{h && i < items.length - 1 ? <Link href={h}>{l}</Link> : <span aria-current="page">{l}</span>}</li>)}</ol></nav>;
}
