import { renderProjects } from "./renderProjects";
import { projects } from "./projects";
import { initMenu } from "./menu";
import { renderServices } from "./renderServices";
import { initContactForm } from "./contact";

initMenu();
initContactForm();
document.querySelectorAll<HTMLElement>("[data-group]").forEach((container) => {
  const group = container.dataset.group;
  renderProjects(
    container,
    projects.filter((p) => p.group === group),
  );
});

const servicesList = document.querySelector<HTMLElement>("#services-list");
if (servicesList) renderServices(servicesList);
