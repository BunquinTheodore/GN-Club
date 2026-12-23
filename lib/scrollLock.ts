/** True while a dialog or the mobile menu holds the page still. Base UI puts its lock on <html> or on <body>, depending on the browser. */
export function isPageLocked(): boolean {
  return [document.documentElement, document.body].some((element) => element.style.overflowY === "hidden");
}

/** Holds the page still. Returns the release. */
export function lockPage(): () => void {
  const { style } = document.documentElement;
  const before = style.overflowY;
  style.overflowY = "hidden";
  return () => {
    style.overflowY = before;
  };
}
