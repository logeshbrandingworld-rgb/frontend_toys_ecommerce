import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Return and Refund Policy", "Return and refund terms.");
export default function Page() { return <InfoPage title="Return and Refund Policy"><h2>Eligibility</h2><p>[Placeholder]</p><h2>How to request a return</h2><p>[Placeholder]</p><h2>Refunds</h2><p>[Placeholder]</p><h2>Exchanges</h2><p>[Placeholder]</p><h2>Contact</h2><p>See <Link href="/contact">Contact Us</Link>.</p></InfoPage>; }
