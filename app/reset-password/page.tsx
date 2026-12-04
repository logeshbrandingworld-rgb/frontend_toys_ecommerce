import AuthForm from "@/app/components/AuthForm";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Reset Password", "Customer account (demo).");
export default function Page() { return <AuthForm mode="reset" />; }
