import AuthForm from "@/app/components/AuthForm";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Register", "Customer account (demo).");
export default function Page() { return <AuthForm mode="register" />; }
