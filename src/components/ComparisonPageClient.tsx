"use client";

import ComparisonTable from "@/components/ComparisonTable";
import { Brand } from "@/types";

interface Props {
  brands: Brand[];
}

export default function ComparisonPageClient({ brands }: Props) {
  return <ComparisonTable brands={brands} onReset={() => {}} />;
}
