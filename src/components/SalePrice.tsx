// Price line for a Winter Sale pick. It always shows the latest price and saving we hold,
// however old; the "Amazon prices as of" line on the page carries the real time of that check.
export default function SalePrice({ price, was, wasLabel, pct, showSaving }: {
  price: string;
  was?: string;
  wasLabel?: string;
  pct?: number;
  /** False once the sale has ended: the current price only, no reference price or saving. */
  showSaving: boolean;
}) {
  return (
    <p className="r-ws-price">
      <span className="r-pc-price">{price}</span>
      {showSaving && was && pct ? (
        <span className="ws-only r-ws-saving">
          <s>{wasLabel} {was}</s> <b>{pct}% off</b>
        </span>
      ) : null}
    </p>
  );
}
