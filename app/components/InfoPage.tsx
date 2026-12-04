import Breadcrumbs from "./Breadcrumbs";
export default function InfoPage({ title, children, note = true }) {
  return (<><Breadcrumbs items={[["Home", "/"], [title]]} /><article className="wrap narrow prose"><h1>{title}</h1>
    {note && <p className="demo">Placeholder content – final wording needs client approval.</p>}{children}</article></>);
}
