import Link from "next/link";
import InfoPage from "@/app/components/InfoPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Privacy Statement", "How we handle personal information.");
export default function Page() { return <InfoPage title="Privacy Statement"><p>[Privacy statement – to be drafted/approved by client]</p><p>This demo stores only cart, wishlist and demo-profile data in your browser&apos;s local storage. No passwords are stored.</p></InfoPage>; }
