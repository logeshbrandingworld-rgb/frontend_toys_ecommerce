import InfoPage from "@/app/components/InfoPage";
import EnquiryForm from "@/app/components/EnquiryForm";
import { COMPANY } from "@/lib/config";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Contact Us", "Get in touch with us.");
export default function Page() {
  return (<InfoPage title="Contact Us"><address><b>{COMPANY.name}</b><br />Contact Person: {COMPANY.contactPerson}<br />{COMPANY.address}<br />Phone: {COMPANY.phone}/{COMPANY.alternatePhone}<br />Email: {COMPANY.email}<br />{COMPANY.hours}</address>
    <EnquiryForm submitLabel="Send message" fields={[["name", "Your name"], ["email", "Email", "email"], ["message", "Message", "textarea"]]} /></InfoPage>);
}
