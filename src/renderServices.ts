import { services } from "./services";

const BASE_PATH = "assets/services/";
const WIDTHS = [480, 800, 1200];

export function renderServices(container: HTMLElement): void {
  const fragment = document.createDocumentFragment();

  services.forEach(({ id, title, description, image, alt }, index) => {
    const open = index === 0; // pierwsza otwarta domyślnie, jak w makiecie

    const item = document.createElement("div");
    item.className = "services__item";

    const heading = document.createElement("h4");
    heading.className = "services__heading";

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
      img.sizes = "100vw";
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

  // jedna obsługa kliknięć dla całej listy, tylko jedna usługa otwarta naraz
  container.addEventListener("click", (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLButtonElement>(
      ".services__trigger",
    );
    if (!trigger) return;

    const wasOpen = trigger.getAttribute("aria-expanded") === "true";

    container
      .querySelectorAll<HTMLButtonElement>(".services__trigger")
      .forEach((btn) => {
        btn.setAttribute("aria-expanded", "false");
        document
          .getElementById(btn.getAttribute("aria-controls")!)
          ?.classList.remove("is-open");
      });

    if (!wasOpen) {
      trigger.setAttribute("aria-expanded", "true");
      document
        .getElementById(trigger.getAttribute("aria-controls")!)
        ?.classList.add("is-open");
    }
  });
}
