export function setSearchParam(
  input: string,
  key: string,
  value: string | null,
): string {
  const url = new URL(input, "http://local");
  if (value === null) url.searchParams.delete(key);
  else url.searchParams.set(key, value);
  return url.pathname + (url.search ? url.search : "");
}

export function setSearchParams(
  input: string,
  updates: Record<string, string | null>,
): string {
  const url = new URL(input, "http://local");
  for (const [key, value] of Object.entries(updates)) {
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  return url.pathname + (url.search ? url.search : "");
}

