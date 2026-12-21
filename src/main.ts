import { renderProjects } from "./renderProjects";

const container = document.querySelector<HTMLElement>("#projects");
if (container) renderProjects(container);
