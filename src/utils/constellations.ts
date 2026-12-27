export type Constellation = {
  short: string;
  names: {
    english: string;
    maori?: string;
    hawaiian?: string;
    byak?: string;
  };
  when: string;
  note: string;
  sources: { label: string; url: string }[];
  stars: [number, number][];
  lines: [number, number][];
};

export const constellations: Constellation[] = [
  {
    short: "Bagar",
    names: {
      english: "Pleiades (the Seven Sisters)",
      maori: "Matariki",
      hawaiian: "Makaliʻi",
      byak: "Bagar, Insandi, Waibaki or Makdwer",
    },
    when: "When it comes at dawn from late June to July, the Māori new year starts.",
    note: "Nine stars in Rangi Mātāmua's reading, seven in most other accounts.",
    sources: [
      {
        label: "Hōkūleʻa, Hawaiian star lines",
        url: "https://worldwidevoyage.hokulea.com/education-at-sea/polynesian-non-instrument-wayfinding/hawaiian-star-lines/",
      },
      {
        label: "Byak names, Rumbekwan & Yabdi 2018",
        url: "https://lppm.uncen.ac.id/wp-content/uploads/2022/04/4.-FKIP-ALBERT-OK.pdf",
      },
      {
        label: "Manoa Heritage Center Hawaiian Star Lines, 2022",
        url: "https://www.manoaheritagecenter.org/wp-content/uploads/2022/02/Hawaiian-Star-Lines-and-Names-for-Stars.pdf",
      },
    ],
    stars: [
      [0.1, 0.3],
      [0.26, 0.18],
      [0.4, 0.34],
      [0.55, 0.22],
      [0.68, 0.4],
      [0.33, 0.52],
      [0.5, 0.6],
      [0.8, 0.26],
      [0.2, 0.62],
    ],
    lines: [
      [0, 1],
      [1, 3],
      [3, 7],
      [1, 2],
      [2, 4],
      [5, 6],
      [0, 5],
      [5, 8],
    ],
  },
  {
    short: "Sawakoi",
    names: {
      english: "Orion's Belt",
      maori: "Tautoru",
      hawaiian: "Nā Kao, the darts",
      byak: "Sawakoi, the whole figure of Orion",
    },
    when: "When it comes in the evening from December to March, Byak sailors steer by it.",
    note: "Tautoru means the string of three. Nā Kao covers the belt and the sword.",
    sources: [
      {
        label: "Hōkūleʻa, Hawaiian star lines",
        url: "https://worldwidevoyage.hokulea.com/education-at-sea/polynesian-non-instrument-wayfinding/hawaiian-star-lines/",
      },
      {
        label: "Byak names, Rumbekwan \u0026 Yabdi 2018",
        url: "https://lppm.uncen.ac.id/wp-content/uploads/2022/04/4.-FKIP-ALBERT-OK.pdf",
      },
      {
        label: "Manoa Heritage Center Hawaiian Star Lines, 2022",
        url: "https://www.manoaheritagecenter.org/wp-content/uploads/2022/02/Hawaiian-Star-Lines-and-Names-for-Stars.pdf",
      },
    ],
    stars: [
      [0, 0],
      [0.5, 0.1],
      [1, 0.2],
    ],
    lines: [
      [0, 1],
      [1, 2],
    ],
  },
  {
    short: "Romanggwandi",
    names: {
      english: "Scorpius, the curved tail",
      maori: "Te Matau a Māui",
      hawaiian: "Ka Makau Nui o Māui",
      byak: "Romanggwandi",
    },
    when: "When it comes in the evening from May to August, the Byak year is told by the parts of its body.",
    note: "The fish hook Māui used to pull up land. Hua, which is Antares, is the knot that ties the line to the hook.",
    sources: [
      {
        label: "Hōkūleʻa, Hawaiian star lines",
        url: "https://worldwidevoyage.hokulea.com/education-at-sea/polynesian-non-instrument-wayfinding/hawaiian-star-lines/",
      },
      {
        label: "Byak names, Rumbekwan \u0026 Yabdi 2018",
        url: "https://lppm.uncen.ac.id/wp-content/uploads/2022/04/4.-FKIP-ALBERT-OK.pdf",
      },
      {
        label: "Manoa Heritage Center Hawaiian Star Lines, 2022",
        url: "https://www.manoaheritagecenter.org/wp-content/uploads/2022/02/Hawaiian-Star-Lines-and-Names-for-Stars.pdf",
      },
    ],
    stars: [
      [0.08, 0.02],
      [0.02, 0.22],
      [0.06, 0.42],
      [0.2, 0.58],
      [0.4, 0.66],
      [0.58, 0.6],
      [0.64, 0.44],
      [0.52, 0.33],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
    ],
  },
  {
    short: "Sraiknam",
    names: {
      english: "Ursa Major",
      hawaiian: "Hikukahi to Hikupau, Dubhe through Alkaid",
      byak: "Sraiknam",
      maori: "",
    },
    when: "When it comes low in the north from March to May, it stands for the coconut harvest.",
    note: "Byak navigators read these seven stars as a coconut palm. A spoon in China, Japan and Korea, a plough or a bear elsewhere. Sources differ on the name.",
    sources: [
      {
        label: "Pustaka Papua, Byak astronomy",
        url: "http://www.pustakapapua.com/",
      },
      {
        label: "Wolne Media, Byak star names",
        url: "https://wolnemedia.net/astronomiczna-wiedza-zeglarskiego-ludu-biak/",
      },
    ],
    stars: [
      [0.0, 0.1],
      [0.06, 0.38],
      [0.3, 0.42],
      [0.28, 0.2],
      [0.5, 0.14],
      [0.72, 0.08],
      [0.95, 0.0],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    short: "Te Punga",
    names: {
      english: "The Southern Cross (Crux)",
      maori: "Te Punga, the anchor, also Māhutonga",
      hawaiian: "Hānaiakamalama",
      byak: "",
    },
    when: "When it comes high in the south from March to August, its long axis points at the pole.",
    note: "The anchor of a sky canoe in Tainui accounts. Wairarapa accounts call it Māhutonga, a gap in the Milky Way. The Hawaiian name rests on a secondary source.",
    sources: [
      {
        label: "Te Ara, Southern Cross",
        url: "https://teara.govt.nz/en/southern-cross",
      },
      {
        label: "Pasefika, Pacific names for Crux, 2022",
        url: "https://www.manoaheritagecenter.org/wp-content/uploads/2022/02/Hawaiian-Star-Lines-and-Names-for-Stars.pdf",
      },
    ],
    stars: [
      [0.45, 0.0],
      [0.5, 1.0],
      [0.0, 0.55],
      [0.85, 0.42],
    ],
    lines: [
      [0, 1],
      [2, 3],
    ],
  },
];

/* Reduce overlap */
export const slots: [number, number, number][] = [
  [40, 24, 120],
  [230, 24, 120],
  [420, 24, 120],
  [610, 24, 120],
  [40, 200, 120],
  [230, 200, 120],
  [420, 200, 120],
  [610, 200, 120],
];
