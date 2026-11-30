export const PRODUCT_NAME = 'YouNeeK™ Time™';

/** Visible product name with compact superscript marks. */
export function ProductName() {
  return (
    <>
      YouNeeK<sup className="brand-tm">™</sup> Time<sup className="brand-tm">™</sup>
    </>
  );
}

const NAME_RE = /YouNeeK Time/gi;

/** Replace each “YouNeeK Time” in a string with the marked-up product name. */
export function withProductName(text) {
  const parts = String(text).split(NAME_RE);
  const matches = String(text).match(NAME_RE) || [];
  const out = [];
  parts.forEach((part, i) => {
    if (part) out.push(part);
    if (i < matches.length) {
      out.push(<ProductName key={`product-name-${i}`} />);
    }
  });
  return out;
}
