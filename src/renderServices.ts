import { services } from "./services";

const BASE_PATH = "assets/services/";
const WIDTHS = [480, 800, 1200];
const DESKTOP_QUERY = "(min-width: 900px)"; // ten sam breakpoint co w SCSS

export function renderServices(container: HTMLElement): void {
  const fragment = document.createDocumentFragment();

  // liczba usług dla gridu na desktopie
  container.style.setProperty("--count", String(services.length));

  services.forEach(({ id, title, description, image, alt }, index) => {
    const open = index === 0; // pierwsza otwarta domyślnie

    const item = document.createElement("div");
    item.className = "services__item";

    const heading = document.createElement("h4");
    heading.className = "services__heading";
    // wiersz 1 to elastyczny odstęp, tytuły zaczynają się od wiersza 2
    heading.style.setProperty("--row", String(index + 2));

    const button = document.createElement("button");
    button.type = "button";
    button.className = "services__trigger";
    button.id = `service-btn-${id}`;
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-controls", `service-panel-${id}`);

    const titleEl = document.createElement("span");
    titleEl.className = "services__title";
    titleEl.textContent = title;
    button.appendChild(titleEl);
    heading.appendChild(button);

    const panel = document.createElement("div");
    panel.className = "services__panel";
    panel.id = `service-panel-${id}`;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", button.id);
    if (open) panel.classList.add("is-open");

    const inner = document.createElement("div");
    inner.className = "services__panel-inner";

    const text = document.createElement("p");
    text.className = "services__text";
    text.textContent = description;
    inner.appendChild(text);

    if (image) {
      const img = document.createElement("img");
      img.className = "services__img";
      img.src = `${BASE_PATH}${image}-800.webp`;
      img.srcset = WIDTHS.map(
        (w) => `${BASE_PATH}${image}-${w}.webp ${w}w`,
      ).join(", ");
      img.sizes = "(min-width: 900px) 50vw, 100vw";
      img.alt = alt ?? "";
      img.loading = "lazy";
      img.decoding = "async";
      inner.appendChild(img);
    }

    panel.appendChild(inner);
    item.append(heading, panel);
    fragment.appendChild(item);
  });

  container.appendChild(fragment);

  const desktop = window.matchMedia(DESKTOP_QUERY);

  const getPanel = (trigger: HTMLButtonElement) =>
    document.getElementById(trigger.getAttribute("aria-controls")!);

  const setState = (trigger: HTMLButtonElement, active: boolean) => {
    trigger.setAttribute("aria-expanded", String(active));
    getPanel(trigger)?.classList.toggle("is-open", active);
  };

  // otwiera wskazaną usługę, resztę zamyka
  const openOnly = (trigger: HTMLButtonElement) => {
    container
      .querySelectorAll<HTMLButtonElement>(".services__trigger")
      .forEach((btn) => setState(btn, btn === trigger));
  };

  const findTrigger = (target: EventTarget | null) =>
    (target as HTMLElement | null)?.closest<HTMLButtonElement>(
      ".services__trigger",
    ) ?? null;

  // klik: mobile przełącza (można zamknąć), desktop zawsze otwiera
  container.addEventListener("click", (e) => {
    const trigger = findTrigger(e.target);
    if (!trigger) return;

    const wasOpen = trigger.getAttribute("aria-expanded") === "true";

    if (!desktop.matches && wasOpen) {
      setState(trigger, false);
    } else {
      openOnly(trigger);
    }
  });

  // hover: tylko desktop i tylko prawdziwa myszka
  container.addEventListener("pointerover", (e) => {
    if (!desktop.matches || e.pointerType !== "mouse") return;
    const trigger = findTrigger(e.target);
    if (trigger && trigger.getAttribute("aria-expanded") !== "true") {
      openOnly(trigger);
    }
  });

  // klawiatura: fokus też przełącza (desktop)
  container.addEventListener("focusin", (e) => {
    if (!desktop.matches) return;
    const trigger = findTrigger(e.target);
    if (trigger && trigger.getAttribute("aria-expanded") !== "true") {
      openOnly(trigger);
    }
  });

  // po powiększeniu okna do desktopu upewnij się, że jakaś usługa jest otwarta
  desktop.addEventListener("change", (e) => {
    if (!e.matches) return;
    const anyOpen = container.querySelector(
      '.services__trigger[aria-expanded="true"]',
    );
    if (!anyOpen) {
      const first =
        container.querySelector<HTMLButtonElement>(".services__trigger");
      if (first) openOnly(first);
    }
  });
}
