"use client";
import { Button } from "@heroui/react";
import { ProductCard } from "./ProductCard";
import { products } from "@/components/dummyData/product";
import { funcUtils } from "@/utils/funcUtils";
import GridLayout from "@/components/layouts/grid/GridLayout";
import { AboutUsSection } from "@/components/sections/AboutUsSection";

export default function BestProductsList() {
  const data = products;
  const dataSlice = funcUtils.sliceArray(data, 4);
  if (!data || data.length < 0) return null;
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Button variant="light" color="primary" radius="md">
        View All
      </Button>
      <GridLayout
        item={dataSlice.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      />
    </div>
  );
}
