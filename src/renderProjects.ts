import { projects } from "./projects";

const BASE_PATH = "assets/realizacje/";
const WIDTHS = [480, 800, 1200, 1600];
const FALLBACK_WIDTH = 800;
const SIZES = "(min-width: 1200px) 1200px, 100vw";

const buildSrcset = (file: string): string =>
  WIDTHS.map((w) => `${BASE_PATH}${file}-${w}.webp ${w}w`).join(", ");

export function renderProjects(container: HTMLElement): void {
  const fragment = document.createDocumentFragment();

  projects.forEach(({ file, alt, width, height }, index) => {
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

    if (index === 0) {
      img.loading = "eager";
      img.fetchPriority = "high";
    } else {
      img.loading = "lazy";
    }

    const caption = document.createElement("figcaption"); // ← nowy element dla każdego zdjęcia
    caption.className = "projects__number";

    figure.appendChild(img);
    figure.appendChild(caption);
    fragment.appendChild(figure);
  });

  container.appendChild(fragment);
}
