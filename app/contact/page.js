import InfoPage from "@/components/InfoPage";
import EnquiryForm from "@/components/EnquiryForm";
import { COMPANY } from "@/lib/config";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Contact Us", "Get in touch with us.");
export default function Page() {
  return (<InfoPage title="Contact Us"><address><b>{COMPANY.name}</b><br />{COMPANY.address}<br />Phone: {COMPANY.phone}<br />Email: {COMPANY.email}<br />Hours: {COMPANY.hours}</address>
    <EnquiryForm submitLabel="Send message" fields={[["name", "Your name"], ["email", "Email", "email"], ["message", "Message", "textarea"]]} /></InfoPage>);
}
