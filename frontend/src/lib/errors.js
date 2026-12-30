const clean = (msg) => msg.replace(/^Value error, /, "");

/** Turn any failed request into one sentence for the shopper. */
export function errorMessage(error, fallback = "Something went wrong. Try again.") {
  if (error?.userMessage) return error.userMessage;
  if (!error?.response) {
    return error?.isAxiosError
      ? "Can't reach the store. Check your connection and try again."
      : fallback;
  }
  const { detail } = error.response.data ?? {};
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return "Check the fields marked in red.";
  return fallback;
}

/** FastAPI's validation report as { field: message }. */
export function fieldErrors(error) {
  const detail = error?.response?.data?.detail;
  if (!Array.isArray(detail)) return {};
  return Object.fromEntries(detail.map(({ loc = [], msg = "" }) => [loc[1], clean(msg)]).reverse());
}
