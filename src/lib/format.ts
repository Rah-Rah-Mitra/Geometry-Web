export const numberFormatter = new Intl.NumberFormat("en");

export function formatCount(value: number, singular: string, plural = `${singular}s`) {
  return `${numberFormatter.format(value)} ${value === 1 ? singular : plural}`;
}

export function compactList(values: string[], max = 3) {
  if (values.length <= max) return values.join(", ");
  return `${values.slice(0, max).join(", ")} +${values.length - max}`;
}

export function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}
