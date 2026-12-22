export interface Service {
  id: string; // unikalne, bez spacji i polskich znaków
  title: string;
  description: string; // opis; usługi bez opisu i zdjęcia też zadziałają
  image?: string; // nazwa bazowa pliku, tak jak przy realizacjach
  alt?: string;
}

export const services: Service[] = [
  {
    id: "projektowanie-obiektow",
    title: "projektowanie obiektów",
    description:
      "Obejmuje budynki jednorodzinne oraz wielorodzinne, obiekty użyteczności publicznej, takie jak szkoły i budynki administracyjne, a także obiekty usługowe, komercyjne oraz przemysłowe, w tym hale i wiaty.",
    image: "foto-service-1",
    alt: "Betonowa ściana w świetle dnia",
  },
  {
    id: "projektowanie-koncepcyjne",
    title: "projektowanie koncepcyjne",
    description:
      "Opracowywanie wstępnych wizji architektonicznych wraz z funkcjonalnym układem pomieszczeń oraz dopasowaniem projektu do działki, obowiązujących przepisów i lokalnych warunków.",
    image: "foto-service-2",
    alt: "...",
  },
  {
    id: "budynki-pasywne",
    title: "projektowanie budynków pasywnych",
    description:
      "Projektowanie energooszczędnych budynków z uwzględnieniem ich formy, orientacji względem stron świata oraz lokalnych warunków. Uwzględnienie odpowiedniej izolacji, szczelność i dobór efektywnych rozwiązań instalacyjnych pozwala nam zmniejszyć koszty eksploatacji.",
    image: "foto-service-3",
    alt: "...",
  },
  {
    id: "dokumentacja",
    title: "dokumentacja projektowa",
    description:
      "Zakres obejmuje projekty budowlane niezbędne do uzyskania pozwolenia na budowę oraz projekty wykonawcze zawierające szczegółowe rozwiązania techniczne dla realizacji inwestycji.",
    image: "foto-service-4",
    alt: "...",
  },
  {
    id: "adaptacje",
    title: "adaptacje projektów gotowych",
    description:
      "Usługa polega na dostosowaniu gotowych projektów do warunków działki i wymagań inwestora oraz wprowadzaniu zmian funkcjonalnych i technicznych.",
    image: "foto-service-5",
    alt: "...",
  },
  {
    id: "nadzor",
    title: "nadzór autorski",
    description:
      "Obejmuje kontrolę zgodności realizacji z projektem, konsultacje na etapie budowy, wprowadzanie niezbędnych korekt oraz rozwiązań zamiennych, a także współpracę z inwestorem i wykonawcami.",
    image: "foto-service-6",
    alt: "...",
  },
  {
    id: "doradztwo",
    title: "doradztwo inwestycyjne i wsparcie formalne",
    description:
      "Usługa obejmuje  analizę działki pod inwestycję, wsparcie w procesach administracyjnych i formalnych oraz doradztwo na etapie przygotowania inwestycji.",
    image: "foto-service-7",
    alt: "...",
  },
];
