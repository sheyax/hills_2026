const naira = new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 0,
});

export const formatNaira = (value: number): string =>
  `\u20a6${naira.format(value)}`;

export const formatNairaRange = (from: number, to: number): string =>
  `${formatNaira(from)} – ${formatNaira(to)}`;

export const formatDate = (iso: string): string => {
  const date = new Date(`${iso}T12:00:00`);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export const toDateInput = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const addDays = (iso: string, days: number): string => {
  const date = new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  return toDateInput(date);
};
