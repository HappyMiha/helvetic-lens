import type { Metadata } from "next";
import { Company } from "./company";

export const metadata: Metadata = {
  title: "Helvetic Lens · Products",
  description: "Explore Swiss monitoring, legal research, pharmaceutical intelligence and financial tools from Helvetic Lens.",
};

export default function CompanyPage() {
  return <Company />;
}
