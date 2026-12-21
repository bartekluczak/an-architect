export function initMenu(): void {
  const burger = document.querySelector<HTMLButtonElement>(".burger");
  const nav = document.querySelector<HTMLElement>("#site-nav");
  if (!burger || !nav) return;

  const setOpen = (open: boolean) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
    nav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : ""; // blokada przewijania tła
  };

  burger.addEventListener("click", () => {
    setOpen(burger.getAttribute("aria-expanded") !== "true");
  });

  // zamknij po kliknięciu w link
  nav.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  });

  // zamknij klawiszem Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}
