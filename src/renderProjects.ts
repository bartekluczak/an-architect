import type { Project } from "./projects";

const BASE_PATH = "assets/realizacje/";
const WIDTHS = [480, 800, 1200, 1600];
const FALLBACK_WIDTH = 800;
const SIZES = "140vw"; // zoom na mobilce, więc przeglądarka bierze większy plik

const buildSrcset = (file: string): string =>
  WIDTHS.map((w) => `${BASE_PATH}${file}-${w}.webp ${w}w`).join(", ");

export function renderProjects(container: HTMLElement, items: Project[]): void {
  const fragment = document.createDocumentFragment();

  items.forEach(
    ({ file, alt, width, height, numbered = true, label, zoom, origin }) => {
      const figure = document.createElement("figure");
      figure.className = "projects__item";

      const img = document.createElement("img");
      img.className = "projects__img";
      img.src = `${BASE_PATH}${file}-${FALLBACK_WIDTH}.webp`;
      img.srcset = buildSrcset(file);
      img.sizes = SIZES;
      img.alt = alt;
      img.width = width;
      img.height = height;
      img.decoding = "async";
      img.loading = "lazy";

      if (zoom) img.style.setProperty("--zoom", String(zoom));
      if (origin) img.style.setProperty("--origin", origin);

      const frame = document.createElement("div");
      frame.className = "projects__frame";
      frame.appendChild(img);
      figure.appendChild(frame);

      if (numbered) {
        const caption = document.createElement("figcaption");
        caption.className = "projects__number";

        if (label) {
          const span = document.createElement("span");
          span.className = "projects__label";
          span.textContent = label;
          caption.appendChild(span);
        }

        figure.appendChild(caption);
      }

      fragment.appendChild(figure);
    },
  );

  container.appendChild(fragment);
}
