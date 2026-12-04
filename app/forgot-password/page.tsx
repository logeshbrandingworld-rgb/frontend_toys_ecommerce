import AuthForm from "@/app/components/AuthForm";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Forgot Password", "Customer account (demo).");
export default function Page() { return <AuthForm mode="forgot" />; }
