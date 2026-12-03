/** Returns true when the text is a well-formed http or https web address. */
export function isValidUrl(text) {
  try {
    const { protocol } = new URL(text);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}
