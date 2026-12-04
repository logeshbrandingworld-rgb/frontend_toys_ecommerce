import AuthForm from "@/app/components/AuthForm";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Login", "Customer account (demo).");
export default function Page() { return <AuthForm mode="login" />; }
