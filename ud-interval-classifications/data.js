// Manual transcription of supplied Tenney Figure 1. Faculty verification pending.
// AFL: replace null with a stable Catalyst URL; keys are original source numbers.
const readingLinks = {"1": "https://catalyst.library.jhu.edu/permalink/01JHU_INST/b9593h/alma991060921290807861", "2": null, "3": null, "4": null, "5": null, "6": null, "7": null, "8": null, "9": null, "10": null, "11": null, "12": null, "13": null, "14": null, "15": null, "16": null, "17": null, "18": null, "19": null, "20": null, "21": null, "22": null, "23": null, "24": null, "25": null, "26": null, "27": null, "28": null, "29": null, "30": null};
const intervals = ['1,8','5','4','M3','m3','M6','m6','M2','m7','M7','m2','T'];
const intervalNames = ['Unison and octave','Perfect fifth','Perfect fourth','Major third','Minor third','Major sixth','Minor sixth','Major second','Minor seventh','Major seventh','Minor second','Tritone'];
const treatises = [
  {
    "id": 1,
    "title": "Musica (and Scholia) enchiriadis",
    "author": "Anonymous",
    "date": "9th–10th century",
    "group": "early",
    "values": [
      "C",
      "C",
      "C",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "D"
    ]
  },
  {
    "id": 2,
    "title": "De Harmonica institutione",
    "author": "Hucbald",
    "date": "ca. 900",
    "group": "early",
    "values": [
      "C",
      "C",
      "C",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 3,
    "title": "Micrologus",
    "author": "Guido d’Arezzo",
    "date": "1026–28",
    "group": "early",
    "values": [
      "C",
      "C",
      "C",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 4,
    "title": "Ad organum faciendum",
    "author": "Anonymous",
    "date": "11th–12th century",
    "group": "early",
    "values": [
      "C",
      "C",
      "C",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 5,
    "title": "Item de organo",
    "author": "Anonymous",
    "date": "12th century",
    "group": "early",
    "values": [
      "C",
      "C",
      "C",
      "(C)",
      "(C)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 6,
    "title": "Montpellier organum treatise",
    "author": "Anonymous",
    "date": "12th century",
    "group": "early",
    "values": [
      "C",
      "C",
      "C",
      "(C)",
      "(C)",
      "(C)",
      "(C)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 7,
    "title": "De musica libellus",
    "author": "Anon. VII (CS I)",
    "date": "ca. 1220",
    "group": "middle",
    "values": [
      "pC",
      "mC",
      "mC",
      "iC",
      "iC",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 8,
    "title": "De mensurabili musice",
    "author": "John of Garland",
    "date": "ca. 1250",
    "group": "middle",
    "values": [
      "pC",
      "mC",
      "mC",
      "iC",
      "iC",
      "iD",
      "mD",
      "mD",
      "iD",
      "pD",
      "pD",
      "pD"
    ]
  },
  {
    "id": 9,
    "title": "Ars cantus mensurabilis",
    "author": "Franco of Cologne",
    "date": "ca. 1260",
    "group": "middle",
    "values": [
      "pC",
      "mC",
      "mC",
      "iC",
      "iC",
      "iD",
      "pD",
      "iD",
      "iD",
      "pD",
      "pD",
      "pD"
    ]
  },
  {
    "id": 10,
    "title": "De mensuris et discantu",
    "author": "Anon. IV (CS I)",
    "date": "ca. 1275",
    "group": "middle",
    "values": [
      "pC",
      "mC",
      "mC",
      "iC",
      "iC",
      "D",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 11,
    "title": "Tractatus de consonantiis musicalibus",
    "author": "Anon. I (CS I)",
    "date": "Late 13th century?",
    "group": "middle",
    "values": [
      "pC",
      "mC",
      "mC",
      "iC",
      "iC",
      "iD",
      "pD",
      "iD",
      "iD",
      "pD",
      "pD",
      "pD"
    ]
  },
  {
    "id": 12,
    "title": "Tractatus de discantu",
    "author": "Anon. II (CS I)",
    "date": "Late 13th century",
    "group": "middle",
    "values": [
      "pC",
      "mC",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "(D)",
      "(D)",
      "D",
      "D"
    ]
  },
  {
    "id": 13,
    "title": "De speculatione musicae",
    "author": "Walter Odington",
    "date": "ca. 1300",
    "group": "transition",
    "values": [
      "pC",
      "pC",
      {
        "upper": "i",
        "base": "C",
        "lower": "p"
      },
      "iC",
      "iC",
      "iC",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 14,
    "title": "Speculum musicae",
    "author": "Jacobus of Liège",
    "date": "ca. 1330",
    "group": "transition",
    "values": [
      "pC",
      "pC",
      {
        "upper": "i",
        "base": "C",
        "lower": "p"
      },
      {
        "upper": "i",
        "base": "C",
        "lower": "m"
      },
      {
        "upper": "i",
        "base": "C",
        "lower": "m"
      },
      "iC",
      {
        "upper": "m",
        "base": "D",
        "lower": "i"
      },
      {
        "upper": "m",
        "base": "C",
        "lower": "i"
      },
      "iC",
      {
        "upper": "m",
        "base": "D",
        "lower": "i"
      },
      {
        "upper": "m",
        "base": "D",
        "lower": "p"
      },
      {
        "upper": "m",
        "base": "Dp",
        "lower": "i"
      }
    ]
  },
  {
    "id": 15,
    "title": "Tractatus de cantu perfecto et imperfecto",
    "author": "Henrici de Zelandia (CS III)",
    "date": "14th century?",
    "group": "transition",
    "values": [
      "pC",
      "mC",
      "D",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 16,
    "title": "Quatuor principalia musicae",
    "author": "pseudo-Tunstede (CS IV)",
    "date": "1351",
    "group": "transition",
    "values": [
      "pC",
      "pC",
      "iD",
      "iC",
      "iC",
      "iC",
      "iD",
      "iD",
      "pD",
      "pD",
      "pD",
      "pD"
    ]
  },
  {
    "id": 17,
    "title": "Ars contrapuncti",
    "author": "“secundum” Johannes de Muris (CS III)",
    "date": "Late 14th century?",
    "group": "transition",
    "values": [
      "pC",
      "pC",
      "(D)",
      "iC",
      "iC",
      "iC",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 18,
    "title": "Ars discantus",
    "author": "“secundum” Johannes de Muris (CS III)",
    "date": "Late 14th century?",
    "group": "transition",
    "values": [
      "pC",
      "pC",
      "(D)",
      "iC",
      "iC",
      "iC",
      "iC",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 19,
    "title": "Tractatus de discantu",
    "author": "Anon. XIII (CS III)",
    "date": "Late 14th century?",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "D",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 20,
    "title": "Ars contrapunctus",
    "author": "“secundum” Philippe de Vitry (CS III)",
    "date": "Late 14th century?",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "D",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 21,
    "title": "Tractatus de contrapuncto",
    "author": "Prosdocimus de Beldemandis",
    "date": "1412",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "(i)D",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 22,
    "title": "Compendium cantus figurati",
    "author": "Anon. XII (CS III)",
    "date": "15th century",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "(iC?)",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "(D?)"
    ]
  },
  {
    "id": 23,
    "title": "Regulae supra contrapunctum",
    "author": "Johannes Hothby",
    "date": "d. 1487",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "(D)",
      "iC",
      "iC",
      "iC",
      "iC",
      "(D)",
      "(D)",
      "(D)",
      "(D)",
      "(D)"
    ]
  },
  {
    "id": 24,
    "title": "Liber de arte contrapuncti",
    "author": "Johannes Tinctoris",
    "date": "1477",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "pC/D",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 25,
    "title": "De praeceptis artis musicae…",
    "author": "Guilielmus Monachus",
    "date": "1480–90",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "(D)",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 26,
    "title": "Practica musicae",
    "author": "Franchinus Gafurius",
    "date": "1496",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "(i)D",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 27,
    "title": "Tetrachordum musices",
    "author": "Johannes Cochlaeus",
    "date": "1511",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "D",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 28,
    "title": "Isagoge in musicen",
    "author": "Henry Glarean",
    "date": "1516",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "(D)",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 29,
    "title": "Toscanello in musica",
    "author": "Pietro Aaron",
    "date": "1523",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "C/D",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  },
  {
    "id": 30,
    "title": "Le istitutioni harmoniche",
    "author": "Gioseffe Zarlino",
    "date": "1558",
    "group": "later",
    "values": [
      "pC",
      "pC",
      "pC/D",
      "iC",
      "iC",
      "iC",
      "iC",
      "D",
      "D",
      "D",
      "D",
      "D"
    ]
  }
];

// Edition details can be maintained separately from the historical chart labels.
const readingDetails = {1: "Musica enchiriadis and Scolica enchiriadis. Edited by Claude V. Palisca. Yale University Press, 1995. English translation."};

// One source can have several independently labeled readings and an optional note.
// Future table imports populate edition, note, and links without changing chart code.
const sourceResources = Object.fromEntries(treatises.map(t => [t.id, {
  edition: readingDetails[t.id] || '',
  note: '',
  links: readingLinks[t.id] ? [{type: 'catalog', label: 'View edition in JHU Catalyst', url: readingLinks[t.id]}] : []
}]));
