import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Our Mission", "What we stand for.");
export default function Page() { return <InfoPage title="Our Mission"><p>[Mission statement – to be provided by client]</p></InfoPage>; }
