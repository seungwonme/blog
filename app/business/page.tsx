import { BusinessPage, getBusinessMetadata } from "@/pages/business";

export const metadata = getBusinessMetadata();

export default function BusinessRoute() {
  return <BusinessPage />;
}
