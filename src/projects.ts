export interface Project {
  file: string; // nazwa bazowa, taka jak plik JPG, bez rozszerzenia
  alt: string;
  width: number; // wymiary największej wersji (liczy się proporcja)
  height: number;
  zoom?: number;
}

export const projects: Project[] = [
  {
    file: "foto-project-1",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
  },
  {
    file: "foto-project-2",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.3,
  },
  {
    file: "foto-project-3",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.3,
  },
  {
    file: "foto-project-4",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
  },
  {
    file: "foto-project-5",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
  },
  {
    file: "foto-project-6",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.1,
  },
  {
    file: "foto-project-7",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
  },
  {
    file: "foto-project-8",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
  },
  {
    file: "foto-project-9",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.1,
  },
  {
    file: "foto-project-10",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
  },
  {
    file: "foto-project-11",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.25,
  },
  {
    file: "foto-project-12",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
  },
  {
    file: "foto-project-13",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.55,
  },
];
