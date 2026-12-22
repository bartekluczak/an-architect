import { renderProjects } from "./renderProjects";
import { projects } from "./projects";
import { initMenu } from "./menu";

initMenu();

document.querySelectorAll<HTMLElement>("[data-group]").forEach((container) => {
  const group = container.dataset.group;
  renderProjects(
    container,
    projects.filter((p) => p.group === group),
  );
});
