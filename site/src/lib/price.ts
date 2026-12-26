const naira = new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 0,
});

export const formatNaira = (value: number): string => `\u20a6${naira.format(value)}`;

const hasPrice = (value: number | undefined | null): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

export const moneyOrContact = (value: number | undefined | null): string =>
  hasPrice(value) ? formatNaira(value) : "Contact us for rates";

export const priceLabel = (value: number | undefined | null): string =>
  hasPrice(value) ? `${formatNaira(value)} / night` : "Contact us for rates";
