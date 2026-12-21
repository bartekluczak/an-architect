import { renderProjects } from "./renderProjects";
import { initMenu } from "./menu";

initMenu();

const container = document.querySelector<HTMLElement>("#projects-list");
if (container) renderProjects(container);
