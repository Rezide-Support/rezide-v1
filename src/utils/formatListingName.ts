export const formatListingName = (name?: string | null): string => {
  if (!name || typeof name !== "string") {
    return "";
  }

  const trimmed = name.trim();
  if (!trimmed) {
    return "";
  }

  const [firstSegment, ...restSegments] = trimmed.split(",");
  const normalizedFirst = (firstSegment ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
  const rest = restSegments.join(",").trim();

  const invalidFirst =
    !normalizedFirst || normalizedFirst.includes("undefined");

  if (invalidFirst) {
    return rest || (firstSegment ?? "").trim();
  }

  return trimmed;
};
