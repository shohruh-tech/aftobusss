import type { Bus } from "./BusGrid";


export const busData: Bus[] = [
  {
    id: 2,
    number: "2",
    route: "Avtovokzal — Universitet",
    image: "https://assets.volvo.com/is/image/VolvoInformationTechnologyAB/1860x1050-Volvo-7900-Electric-front45?qlt=82&wid=1024&ts=1723552412182&dpr=off&fit=constrain",
    path: [
      [37.224, 67.278],
      [37.230, 67.290],
      [37.238, 67.305],
    ],
    stops: ["Yashil Bozor", "Texnika-universiteti", "Viloyat-Perinatal"],
  },
  {
    id: 3,
    number: "3",
    route: "Istiqlol — Manguzar",
    image: "https://assets.volvo.com/is/image/VolvoInformationTechnologyAB/1860x1050-Volvo-7900-Electric-front45?qlt=82&wid=1024&ts=1723552412182&dpr=off&fit=constrain",
    path: [
      [37.210, 67.260],
      [37.218, 67.275],
      [37.225, 67.290],
    ],
    stops: ["Viloyat bochxona boshqarmasi", "1-akademik litsey", "Tibbiyot Akademiyasi"],
  },
  {
    id: 4,
    number: "4",
    route: "Shoxbekat — Viloyat Hokimiyati",
    image: "https://assets.volvo.com/is/image/VolvoInformationTechnologyAB/1860x1050-Volvo-7900-Electric-front45?qlt=82&wid=1024&ts=1723552412182&dpr=off&fit=constrain",
    path: [
      [37.215, 67.265],
      [37.222, 67.280],
      [37.230, 67.295],
    ],
    stops: ["Shoxbekat", "Viloyat Hokimiyati", "San'at Saroyi"],
  },
];
