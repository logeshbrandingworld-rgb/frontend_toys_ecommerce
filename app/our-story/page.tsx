import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Our Story", "How we started.");
export default function Page() { return <InfoPage title="Our Story"><p>[Brand story – to be provided by client]</p></InfoPage>; }
