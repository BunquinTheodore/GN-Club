/** The element an address such as "/services#faq" points at. A hash that is not valid points at nothing. */
export function hashTarget(hash: string) {
  try {
    return hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  } catch {
    return null;
  }
}
