import InfoPage from "@/app/components/InfoPage";
import EnquiryForm from "@/app/components/EnquiryForm";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Wholesale", "Wholesale enquiries for retailers, distributors, schools and preschools.");
const FIELDS = [["contact", "Contact person"], ["business", "Business / institution name"], ["email", "Email", "email"], ["phone", "Phone number", "tel"], ["location", "Location"],
  ["products", "Required products"], ["qty", "Approximate quantity", "number"], ["message", "Additional message", "textarea", false]];
export default function Page() {
  return (<InfoPage title="Wholesale">
    <p>Planning a bulk order for a shop, school, preschool or distribution business? Tell us what you need.</p>
    <h2>Bulk order benefits</h2><ul><li>Dedicated assistance for larger orders</li><li>Access to the full toy collection</li><li>Pricing and terms: [to be provided by client]</li></ul>
    <h2>Collections</h2><p>Montessori, Early Learning, Creative Play and Wooden Toy collections (sample list).</p>
    <h2>Wholesale enquiry</h2><EnquiryForm fields={FIELDS} /></InfoPage>);
}
