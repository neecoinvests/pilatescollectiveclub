import ProductCardView from "@/components/ProductCardView";
import { amazonImageFor, amazonStatusFor } from "@/lib/amazonImages";

interface ProductCardProps {
  name: string;
  description: string;
  price?: string;
  affiliateUrl?: string;
  imageUrl?: string;
  productImageUrl?: string;
  ctaLabel?: string;
  descriptionHtml?: string;
  /** Set to false when the link goes to a stand-in product, so its photo is not shown under another product's name. */
  showProductImage?: boolean;
  /** Set to false where the page already prints the item's availability itself. */
  showStatus?: boolean;
}

export default function ProductCard({ showProductImage = true, showStatus = true, ...props }: ProductCardProps) {
  // The real Amazon product photo always wins over a stock lifestyle photo; the lifestyle photo is only used when there is no product photo.
  const productImageUrl = !showProductImage ? undefined : props.productImageUrl ?? amazonImageFor(props.affiliateUrl);
  return <ProductCardView {...props} imageUrl={productImageUrl ? undefined : props.imageUrl} productImageUrl={productImageUrl} statusNote={showStatus ? amazonStatusFor(props.affiliateUrl) : undefined} />;
}
