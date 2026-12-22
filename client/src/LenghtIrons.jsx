import { useState, useMemo } from "react";

// Opciones compartidas. Mantenerlas fuera del componente evita recrearlas
// cada vez que cambia una selección.
const IRON_HEADS = [
  "P",
  "T",
  "CB",
  "ST",
  "XP",
  "Black Ops",
  "Wildcat",
  "Desert Club",
];

const CLUBS = [
  "3 Iron",
  "4 Iron",
  "5 Iron",
  "6 Iron",
  "7 Iron",
  "8 Iron",
  "9 Iron",
  "PW",
  "GW/50°/52°",
  "SW/54°/56°",
  "LW/58°/60°",
];

// Longitudes por número de hierro y shaft.
// Las medidas ya incluyen el símbolo de pulgadas para mostrarse directamente.
const IRON_LENGTHS = {
  "3 Iron": {
    "Accra iSeries 50i - Parallel": { maximum: "42 1/4\"", minimum: "34 1/2\"" },
    "Accra iSeries 60i - Parallel": { maximum: "42 1/4\"", minimum: "34 1/2\"" },
    "Accra iSeries 70i - Parallel": { maximum: "42 1/4\"", minimum: "34 1/2\"" },
    "Accra iSeries 80i - Parallel": { maximum: "42 1/4\"", minimum: "34 1/2\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "41 3/4\"", minimum: "31 1/2\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "41 3/4\"", minimum: "31 1/2\"" },
    "Accra iSteel Green 125 X": { maximum: "41 1/4\"", minimum: "31 1/2\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "42 1/4\"", minimum: "35 1/2\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "42 1/4\"", minimum: "35 1/2\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "42 1/4\"", minimum: "35 1/2\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "42 1/4\"", minimum: "35 1/2\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "42 1/4\"", minimum: "35 1/2\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "41 1/4\"", minimum: "36\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "41 1/4\"", minimum: "36\"" },

    "KBS Ctaper 120 S": { maximum: "41 3/4\"", minimum: "28 1/2\"" },
    "KBS Ctaper 130 X": { maximum: "41 3/4\"", minimum: "28 1/2\"" },
    "KBS Ctaper Lite 110 S": { maximum: "41 3/4\"", minimum: "28 1/2\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "42 1/4\"", minimum: "35 1/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "42 1/4\"", minimum: "35 1/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "42 1/4\"", minimum: "35 1/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "43 1/4\"", minimum: "34 3/4\"" },
    "KBS STaperLite 100 S": { maximum: "40 3/4\"", minimum: "30 1/2\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "42 1/4\"", minimum: "28 3/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "42 1/4\"", minimum: "28 3/4\"" },

    "KBS Tour 110 R": { maximum: "41 3/4\"", minimum: "30 3/4\"" },
    "KBS Tour 120 S": { maximum: "41 3/4\"", minimum: "30 3/4\"" },
    "KBS Tour 130 X": { maximum: "41 3/4\"", minimum: "30 3/4\"" },

    "KBS Tour PVD 110 R": { maximum: "41 3/4\"", minimum: "30 3/4\"" },
    "KBS Tour PVD 120 S": { maximum: "41 3/4\"", minimum: "30 3/4\"" },
    "KBS Tour PVD 130 X": { maximum: "41 3/4\"", minimum: "30 3/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "43 1/4\"", minimum: "34 3/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "43 1/4\"", minimum: "34 3/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "43 1/4\"", minimum: "34 3/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "43 1/4\"", minimum: "34 3/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "40 1/4\"", minimum: "29\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "40 1/4\"", minimum: "29\"" },

    "Nippon Modus Pro 105 R": { maximum: "41 3/4\"", minimum: "31 1/4\"" },
    "Nippon ModusPro 105 S": { maximum: "41 3/4\"", minimum: "31 1/4\"" },
    "Nippon ModusPro 105 X": { maximum: "41 3/4\"", minimum: "31 1/4\"" },
    "Nippon ModusPro 120 S": { maximum: "41 3/4\"", minimum: "31 1/4\"" },
    "Nippon ModusPro 120 X": { maximum: "41 3/4\"", minimum: "31 1/4\"" },

    "Nippon NSPro 950GH R": { maximum: "40 3/4\"", minimum: "30\"" },
    "Nippon NSPro 950GH S": { maximum: "40 3/4\"", minimum: "30\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "42 1/4\"", minimum: "30 1/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "42 1/4\"", minimum: "30 1/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "42 1/4\"", minimum: "30 1/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "42 1/4\"", minimum: "30 3/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "42 1/4\"", minimum: "30 1/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "43 1/4\"", minimum: "34 3/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "43 1/4\"", minimum: "33 3/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "43 1/4\"", minimum: "33 3/4\"" },

    "ProjectX PX 6.5 X": { maximum: "41 3/4\"", minimum: "30 3/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "41 1/4\"", minimum: "31 1/2\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "41 1/4\"", minimum: "31 1/2\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "41 1/4\"", minimum: "30 1/2\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "41 1/4\"", minimum: "30 1/2\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "41 1/4\"", minimum: "30 1/2\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "41 1/4\"", minimum: "30 1/2\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "41 3/4\"", minimum: "31 1/2\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "41 3/4\"", minimum: "31 1/2\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "41 3/4\"", minimum: "31 1/2\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "NA", minimum: "NA" },
    "True Temper Dynamic Gold X100 X": { maximum: "41 1/4\"", minimum: "30 1/2\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "42 1/4\"", minimum: "31 1/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "42 1/4\"", minimum: "31 1/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "42 1/4\"", minimum: "31 1/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "42 1/4\"", minimum: "31 1/4\"" },
  },

  "4 Iron": {
    "Accra iSeries 50i - Parallel": { maximum: "41 5/8\"", minimum: "34\"" },
    "Accra iSeries 60i - Parallel": { maximum: "41 5/8\"", minimum: "34\"" },
    "Accra iSeries 70i - Parallel": { maximum: "41 5/8\"", minimum: "34\"" },
    "Accra iSeries 80i - Parallel": { maximum: "41 5/8\"", minimum: "34\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "41 1/8\"", minimum: "31\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "41 1/8\"", minimum: "31\"" },
    "Accra iSteel Green 125 X": { maximum: "40 5/8\"", minimum: "31\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "41 5/8\"", minimum: "35\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "41 5/8\"", minimum: "35\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "41 5/8\"", minimum: "35\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "41 5/8\"", minimum: "35\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "41 5/8\"", minimum: "35\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "40 5/8\"", minimum: "35 1/2\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "40 5/8\"", minimum: "35 1/2\"" },

    "KBS Ctaper 120 S": { maximum: "41 1/8\"", minimum: "28\"" },
    "KBS Ctaper 130 X": { maximum: "41 1/8\"", minimum: "28\"" },
    "KBS Ctaper Lite 110 S": { maximum: "41 1/8\"", minimum: "28\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "41 5/8\"", minimum: "34 3/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "41 5/8\"", minimum: "34 3/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "41 5/8\"", minimum: "34 3/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "42 5/8\"", minimum: "34 1/4\"" },
    "KBS STaperLite 100 S": { maximum: "40 1/8\"", minimum: "30\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "41 5/8\"", minimum: "28 1/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "41 5/8\"", minimum: "28 1/4\"" },

    "KBS Tour 110 R": { maximum: "41 1/8\"", minimum: "30 1/4\"" },
    "KBS Tour 120 S": { maximum: "41 1/8\"", minimum: "30 1/4\"" },
    "KBS Tour 130 X": { maximum: "41 1/8\"", minimum: "30 1/4\"" },

    "KBS Tour PVD 110 R": { maximum: "41 1/8\"", minimum: "30 1/4\"" },
    "KBS Tour PVD 120 S": { maximum: "41 1/8\"", minimum: "30 1/4\"" },
    "KBS Tour PVD 130 X": { maximum: "41 1/8\"", minimum: "30 1/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "42 5/8\"", minimum: "34 1/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "42 5/8\"", minimum: "34 1/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "42 5/8\"", minimum: "34 1/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "42 5/8\"", minimum: "34 1/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "39 5/8\"", minimum: "28 1/2\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "39 5/8\"", minimum: "28 1/2\"" },

    "Nippon Modus Pro 105 R": { maximum: "41 1/8\"", minimum: "30 3/4\"" },
    "Nippon ModusPro 105 S": { maximum: "41 1/8\"", minimum: "30 3/4\"" },
    "Nippon ModusPro 105 X": { maximum: "41 1/8\"", minimum: "30 3/4\"" },
    "Nippon ModusPro 120 S": { maximum: "41 1/8\"", minimum: "30 3/4\"" },
    "Nippon ModusPro 120 X": { maximum: "41 1/8\"", minimum: "30 3/4\"" },

    "Nippon NSPro 950GH R": { maximum: "40 1/8\"", minimum: "29 1/2\"" },
    "Nippon NSPro 950GH S": { maximum: "40 1/8\"", minimum: "29 1/2\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "41 5/8\"", minimum: "29 3/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "41 5/8\"", minimum: "29 3/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "41 5/8\"", minimum: "29 3/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "41 5/8\"", minimum: "30 1/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "41 5/8\"", minimum: "29 3/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "42 5/8\"", minimum: "34 1/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "42 5/8\"", minimum: "33 1/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "42 5/8\"", minimum: "33 1/4\"" },

    "ProjectX PX 6.5 X": { maximum: "41 1/8\"", minimum: "30 1/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "40 5/8\"", minimum: "31\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "40 5/8\"", minimum: "31\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "40 5/8\"", minimum: "30\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "40 5/8\"", minimum: "30\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "40 5/8\"", minimum: "30\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "40 5/8\"", minimum: "30\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "41 1/8\"", minimum: "31\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "41 1/8\"", minimum: "31\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "41 1/8\"", minimum: "31\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "NA", minimum: "NA" },
    "True Temper Dynamic Gold X100 X": { maximum: "40 5/8\"", minimum: "30\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "41 5/8\"", minimum: "30 3/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "41 5/8\"", minimum: "30 3/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "41 5/8\"", minimum: "30 3/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "41 5/8\"", minimum: "30 3/4\"" },
  },

  "5 Iron": {
    "Accra iSeries 50i - Parallel": { maximum: "41\"", minimum: "33 1/2\"" },
    "Accra iSeries 60i - Parallel": { maximum: "41\"", minimum: "33 1/2\"" },
    "Accra iSeries 70i - Parallel": { maximum: "41\"", minimum: "33 1/2\"" },
    "Accra iSeries 80i - Parallel": { maximum: "41\"", minimum: "33 1/2\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "40 1/2\"", minimum: "30 1/2\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "40 1/2\"", minimum: "30 1/2\"" },
    "Accra iSteel Green 125 X": { maximum: "40\"", minimum: "30 1/2\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "41\"", minimum: "34 1/2\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "41\"", minimum: "34 1/2\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "41\"", minimum: "34 1/2\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "41\"", minimum: "34 1/2\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "41\"", minimum: "34 1/2\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "40\"", minimum: "35\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "40\"", minimum: "35\"" },

    "KBS Ctaper 120 S": { maximum: "40 1/2\"", minimum: "27 1/2\"" },
    "KBS Ctaper 130 X": { maximum: "40 1/2\"", minimum: "27 1/2\"" },
    "KBS Ctaper Lite 110 S": { maximum: "40 1/2\"", minimum: "27 1/2\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "41\"", minimum: "34 1/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "41\"", minimum: "34 1/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "41\"", minimum: "34 1/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "42\"", minimum: "33 3/4\"" },
    "KBS STaperLite 100 S": { maximum: "39 1/2\"", minimum: "29 1/2\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "41\"", minimum: "27 3/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "41\"", minimum: "27 3/4\"" },

    "KBS Tour 110 R": { maximum: "40 1/2\"", minimum: "29 3/4\"" },
    "KBS Tour 120 S": { maximum: "40 1/2\"", minimum: "29 3/4\"" },
    "KBS Tour 130 X": { maximum: "40 1/2\"", minimum: "29 3/4\"" },

    "KBS Tour PVD 110 R": { maximum: "40 1/2\"", minimum: "29 3/4\"" },
    "KBS Tour PVD 120 S": { maximum: "40 1/2\"", minimum: "29 3/4\"" },
    "KBS Tour PVD 130 X": { maximum: "40 1/2\"", minimum: "29 3/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "42\"", minimum: "33 3/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "42\"", minimum: "33 3/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "42\"", minimum: "33 3/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "42\"", minimum: "33 3/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "39\"", minimum: "28\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "39\"", minimum: "28\"" },

    "Nippon Modus Pro 105 R": { maximum: "40 1/2\"", minimum: "30 1/4\"" },
    "Nippon ModusPro 105 S": { maximum: "40 1/2\"", minimum: "30 1/4\"" },
    "Nippon ModusPro 105 X": { maximum: "40 1/2\"", minimum: "30 1/4\"" },
    "Nippon ModusPro 120 S": { maximum: "40 1/2\"", minimum: "30 1/4\"" },
    "Nippon ModusPro 120 X": { maximum: "40 1/2\"", minimum: "30 1/4\"" },

    "Nippon NSPro 950GH R": { maximum: "39 1/2\"", minimum: "29\"" },
    "Nippon NSPro 950GH S": { maximum: "39 1/2\"", minimum: "29\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "41\"", minimum: "29 1/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "41\"", minimum: "29 1/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "41\"", minimum: "29 1/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "41\"", minimum: "29 3/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "41\"", minimum: "29 1/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "42\"", minimum: "33 3/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "42\"", minimum: "32 3/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "42\"", minimum: "32 3/4\"" },

    "ProjectX PX 6.5 X": { maximum: "40 1/2\"", minimum: "29 3/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "40\"", minimum: "30 1/2\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "40\"", minimum: "30 1/2\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "40\"", minimum: "29 1/2\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "40\"", minimum: "29 1/2\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "40\"", minimum: "29 1/2\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "40\"", minimum: "29 1/2\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "40 1/2\"", minimum: "30 1/2\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "40 1/2\"", minimum: "30 1/2\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "40 1/2\"", minimum: "30 1/2\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "NA", minimum: "NA" },
    "True Temper Dynamic Gold X100 X": { maximum: "40\"", minimum: "29 1/2\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "41\"", minimum: "30 1/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "41\"", minimum: "30 1/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "41\"", minimum: "30 1/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "41\"", minimum: "30 1/4\"" },
  },

  "6 Iron": {
    "Accra iSeries 50i - Parallel": { maximum: "40 3/8\"", minimum: "33\"" },
    "Accra iSeries 60i - Parallel": { maximum: "40 3/8\"", minimum: "33\"" },
    "Accra iSeries 70i - Parallel": { maximum: "40 3/8\"", minimum: "33\"" },
    "Accra iSeries 80i - Parallel": { maximum: "40 3/8\"", minimum: "33\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "39 7/8\"", minimum: "30\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "39 7/8\"", minimum: "30\"" },
    "Accra iSteel Green 125 X": { maximum: "39 3/8\"", minimum: "30\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "40 3/8\"", minimum: "34\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "40 3/8\"", minimum: "34\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "40 3/8\"", minimum: "34\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "40 3/8\"", minimum: "34\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "40 3/8\"", minimum: "34\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "39 3/8\"", minimum: "34 1/2\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "39 3/8\"", minimum: "34 1/2\"" },

    "KBS Ctaper 120 S": { maximum: "39 7/8\"", minimum: "27\"" },
    "KBS Ctaper 130 X": { maximum: "39 7/8\"", minimum: "27\"" },
    "KBS Ctaper Lite 110 S": { maximum: "39 7/8\"", minimum: "27\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "40 3/8\"", minimum: "33 3/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "40 3/8\"", minimum: "33 3/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "40 3/8\"", minimum: "33 3/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "41 3/8\"", minimum: "33 1/4\"" },
    "KBS STaperLite 100 S": { maximum: "38 7/8\"", minimum: "29\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "40 3/8\"", minimum: "27 1/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "40 3/8\"", minimum: "27 1/4\"" },

    "KBS Tour 110 R": { maximum: "39 7/8\"", minimum: "29 1/4\"" },
    "KBS Tour 120 S": { maximum: "39 7/8\"", minimum: "29 1/4\"" },
    "KBS Tour 130 X": { maximum: "39 7/8\"", minimum: "29 1/4\"" },

    "KBS Tour PVD 110 R": { maximum: "39 7/8\"", minimum: "29 1/4\"" },
    "KBS Tour PVD 120 S": { maximum: "39 7/8\"", minimum: "29 1/4\"" },
    "KBS Tour PVD 130 X": { maximum: "39 7/8\"", minimum: "29 1/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "41 3/8\"", minimum: "33 1/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "41 3/8\"", minimum: "33 1/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "41 3/8\"", minimum: "33 1/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "41 3/8\"", minimum: "33 1/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "38 3/8\"", minimum: "27 1/2\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "38 3/8\"", minimum: "27 1/2\"" },

    "Nippon Modus Pro 105 R": { maximum: "39 7/8\"", minimum: "29 3/4\"" },
    "Nippon ModusPro 105 S": { maximum: "39 7/8\"", minimum: "29 3/4\"" },
    "Nippon ModusPro 105 X": { maximum: "39 7/8\"", minimum: "29 3/4\"" },
    "Nippon ModusPro 120 S": { maximum: "39 7/8\"", minimum: "29 3/4\"" },
    "Nippon ModusPro 120 X": { maximum: "39 7/8\"", minimum: "29 3/4\"" },

    "Nippon NSPro 950GH R": { maximum: "38 7/8\"", minimum: "28 1/2\"" },
    "Nippon NSPro 950GH S": { maximum: "38 7/8\"", minimum: "28 1/2\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "40 3/8\"", minimum: "28 3/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "40 3/8\"", minimum: "28 3/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "40 3/8\"", minimum: "28 3/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "40 3/8\"", minimum: "29 1/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "40 3/8\"", minimum: "28 3/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "41 3/8\"", minimum: "33 1/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "41 3/8\"", minimum: "32 1/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "41 3/8\"", minimum: "32 1/4\"" },

    "ProjectX PX 6.5 X": { maximum: "39 7/8\"", minimum: "29 1/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "39 3/8\"", minimum: "30\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "39 3/8\"", minimum: "30\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "39 3/8\"", minimum: "29\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "39 3/8\"", minimum: "29\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "39 3/8\"", minimum: "29\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "39 3/8\"", minimum: "29\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "39 7/8\"", minimum: "30\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "39 7/8\"", minimum: "30\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "39 7/8\"", minimum: "30\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "NA", minimum: "NA" },
    "True Temper Dynamic Gold X100 X": { maximum: "39 3/8\"", minimum: "29\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "40 3/8\"", minimum: "29 3/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "40 3/8\"", minimum: "29 3/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "40 3/8\"", minimum: "29 3/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "40 3/8\"", minimum: "29 3/4\"" },
  },

  "7 Iron": {
    "Accra iSeries 50i - Parallel": { maximum: "39 3/4\"", minimum: "32 1/2\"" },
    "Accra iSeries 60i - Parallel": { maximum: "39 3/4\"", minimum: "32 1/2\"" },
    "Accra iSeries 70i - Parallel": { maximum: "39 3/4\"", minimum: "32 1/2\"" },
    "Accra iSeries 80i - Parallel": { maximum: "39 3/4\"", minimum: "32 1/2\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "39 1/4\"", minimum: "29 1/2\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "39 1/4\"", minimum: "29 1/2\"" },
    "Accra iSteel Green 125 X": { maximum: "38 3/4\"", minimum: "29 1/2\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "39 3/4\"", minimum: "33 1/2\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "39 3/4\"", minimum: "33 1/2\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "39 3/4\"", minimum: "33 1/2\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "39 3/4\"", minimum: "33 1/2\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "39 3/4\"", minimum: "33 1/2\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "38 3/4\"", minimum: "34\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "38 3/4\"", minimum: "34\"" },

    "KBS Ctaper 120 S": { maximum: "39 1/4\"", minimum: "26 1/2\"" },
    "KBS Ctaper 130 X": { maximum: "39 1/4\"", minimum: "26 1/2\"" },
    "KBS Ctaper Lite 110 S": { maximum: "39 1/4\"", minimum: "26 1/2\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "39 3/4\"", minimum: "33 1/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "39 3/4\"", minimum: "33 1/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "39 3/4\"", minimum: "33 1/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "40 3/4\"", minimum: "32 3/4\"" },
    "KBS STaperLite 100 S": { maximum: "38 1/4\"", minimum: "28 1/2\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "39 3/4\"", minimum: "26 3/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "39 3/4\"", minimum: "26 3/4\"" },

    "KBS Tour 110 R": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
    "KBS Tour 120 S": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
    "KBS Tour 130 X": { maximum: "39 1/4\"", minimum: "28 3/4\"" },

    "KBS Tour PVD 110 R": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
    "KBS Tour PVD 120 S": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
    "KBS Tour PVD 130 X": { maximum: "39 1/4\"", minimum: "28 3/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "40 3/4\"", minimum: "32 3/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "40 3/4\"", minimum: "32 3/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "40 3/4\"", minimum: "32 3/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "40 3/4\"", minimum: "32 3/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "37 3/4\"", minimum: "27\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "37 3/4\"", minimum: "27\"" },

    "Nippon Modus Pro 105 R": { maximum: "39 1/4\"", minimum: "29 1/4\"" },
    "Nippon ModusPro 105 S": { maximum: "39 1/4\"", minimum: "29 1/4\"" },
    "Nippon ModusPro 105 X": { maximum: "39 1/4\"", minimum: "29 1/4\"" },
    "Nippon ModusPro 120 S": { maximum: "39 1/4\"", minimum: "29 1/4\"" },
    "Nippon ModusPro 120 X": { maximum: "39 1/4\"", minimum: "29 1/4\"" },

    "Nippon NSPro 950GH R": { maximum: "38 1/4\"", minimum: "28\"" },
    "Nippon NSPro 950GH S": { maximum: "38 1/4\"", minimum: "28\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "39 3/4\"", minimum: "28 1/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "39 3/4\"", minimum: "28 1/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "39 3/4\"", minimum: "28 1/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "39 3/4\"", minimum: "28 3/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "39 3/4\"", minimum: "28 1/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "40 3/4\"", minimum: "32 3/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "40 3/4\"", minimum: "31 3/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "40 3/4\"", minimum: "31 3/4\"" },

    "ProjectX PX 6.5 X": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "38 3/4\"", minimum: "29 1/2\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "38 3/4\"", minimum: "29 1/2\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "38 3/4\"", minimum: "28 1/2\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "38 3/4\"", minimum: "28 1/2\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "38 3/4\"", minimum: "28 1/2\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "38 3/4\"", minimum: "28 1/2\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "39 1/4\"", minimum: "29 1/2\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "39 1/4\"", minimum: "29 1/2\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "39 1/4\"", minimum: "29 1/2\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "NA", minimum: "NA" },
    "True Temper Dynamic Gold X100 X": { maximum: "38 3/4\"", minimum: "28 1/2\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "39 3/4\"", minimum: "29 1/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "39 3/4\"", minimum: "29 1/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "39 3/4\"", minimum: "29 1/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "39 3/4\"", minimum: "29 1/4\"" },
  },

  "8 Iron": {
    "Accra iSeries 50i - Parallel": { maximum: "39 1/4\"", minimum: "32\"" },
    "Accra iSeries 60i - Parallel": { maximum: "39 1/4\"", minimum: "32\"" },
    "Accra iSeries 70i - Parallel": { maximum: "39 1/4\"", minimum: "32\"" },
    "Accra iSeries 80i - Parallel": { maximum: "39 1/4\"", minimum: "32\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },
    "Accra iSteel Green 125 X": { maximum: "38 1/4\"", minimum: "29\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "38 1/4\"", minimum: "33 1/2\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "38 1/4\"", minimum: "33 1/2\"" },

    "KBS Ctaper 120 S": { maximum: "38 3/4\"", minimum: "26\"" },
    "KBS Ctaper 130 X": { maximum: "38 3/4\"", minimum: "26\"" },
    "KBS Ctaper Lite 110 S": { maximum: "38 3/4\"", minimum: "26\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "39 1/4\"", minimum: "32 3/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "39 1/4\"", minimum: "32 3/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "39 1/4\"", minimum: "32 3/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
    "KBS STaperLite 100 S": { maximum: "37 3/4\"", minimum: "28\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "39 1/4\"", minimum: "26 1/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "39 1/4\"", minimum: "26 1/4\"" },

    "KBS Tour 110 R": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
    "KBS Tour 120 S": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
    "KBS Tour 130 X": { maximum: "38 3/4\"", minimum: "28 1/4\"" },

    "KBS Tour PVD 110 R": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
    "KBS Tour PVD 120 S": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
    "KBS Tour PVD 130 X": { maximum: "38 3/4\"", minimum: "28 1/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "37 1/4\"", minimum: "26 1/2\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "37 1/4\"", minimum: "26 1/2\"" },

    "Nippon Modus Pro 105 R": { maximum: "38 3/4\"", minimum: "28 3/4\"" },
    "Nippon ModusPro 105 S": { maximum: "38 3/4\"", minimum: "28 3/4\"" },
    "Nippon ModusPro 105 X": { maximum: "38 3/4\"", minimum: "28 3/4\"" },
    "Nippon ModusPro 120 S": { maximum: "38 3/4\"", minimum: "28 3/4\"" },
    "Nippon ModusPro 120 X": { maximum: "38 3/4\"", minimum: "28 3/4\"" },

    "Nippon NSPro 950GH R": { maximum: "37 3/4\"", minimum: "27 1/2\"" },
    "Nippon NSPro 950GH S": { maximum: "37 3/4\"", minimum: "27 1/2\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "39 1/4\"", minimum: "27 3/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "39 1/4\"", minimum: "27 3/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "39 1/4\"", minimum: "27 3/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "39 1/4\"", minimum: "28 1/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "39 1/4\"", minimum: "27 3/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "40 1/4\"", minimum: "31 1/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "40 1/4\"", minimum: "31 1/4\"" },

    "ProjectX PX 6.5 X": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "38 1/4\"", minimum: "29\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "38 1/4\"", minimum: "29\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "38 1/4\"", minimum: "28\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "38 1/4\"", minimum: "28\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "38 1/4\"", minimum: "28\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "38 1/4\"", minimum: "28\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "NA", minimum: "NA" },
    "True Temper Dynamic Gold X100 X": { maximum: "38 1/4\"", minimum: "28\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
  },

  "9 Iron": {
    "Accra iSeries 50i - Parallel": { maximum: "38 3/4\"", minimum: "31 1/2\"" },
    "Accra iSeries 60i - Parallel": { maximum: "38 3/4\"", minimum: "31 1/2\"" },
    "Accra iSeries 70i - Parallel": { maximum: "38 3/4\"", minimum: "31 1/2\"" },
    "Accra iSeries 80i - Parallel": { maximum: "38 3/4\"", minimum: "31 1/2\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "38 1/4\"", minimum: "28 1/2\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "38 1/4\"", minimum: "28 1/2\"" },
    "Accra iSteel Green 125 X": { maximum: "37 3/4\"", minimum: "28 1/2\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "38 3/4\"", minimum: "32 1/2\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "38 3/4\"", minimum: "32 1/2\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "38 3/4\"", minimum: "32 1/2\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "38 3/4\"", minimum: "32 1/2\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "38 3/4\"", minimum: "32 1/2\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "37 3/4\"", minimum: "33\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "37 3/4\"", minimum: "33\"" },

    "KBS Ctaper 120 S": { maximum: "38 1/4\"", minimum: "25 1/2\"" },
    "KBS Ctaper 130 X": { maximum: "38 1/4\"", minimum: "25 1/2\"" },
    "KBS Ctaper Lite 110 S": { maximum: "38 1/4\"", minimum: "25 1/2\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "38 3/4\"", minimum: "32 1/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "38 3/4\"", minimum: "32 1/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "38 3/4\"", minimum: "32 1/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "39 3/4\"", minimum: "31 3/4\"" },
    "KBS STaperLite 100 S": { maximum: "37 1/4\"", minimum: "27 1/2\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "38 3/4\"", minimum: "25 3/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "38 3/4\"", minimum: "25 3/4\"" },

    "KBS Tour 110 R": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
    "KBS Tour 120 S": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
    "KBS Tour 130 X": { maximum: "38 1/4\"", minimum: "27 3/4\"" },

    "KBS Tour PVD 110 R": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
    "KBS Tour PVD 120 S": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
    "KBS Tour PVD 130 X": { maximum: "38 1/4\"", minimum: "27 3/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "39 3/4\"", minimum: "31 3/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "39 3/4\"", minimum: "31 3/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "39 3/4\"", minimum: "31 3/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "39 3/4\"", minimum: "31 3/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "36 3/4\"", minimum: "26\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "36 3/4\"", minimum: "26\"" },

    "Nippon Modus Pro 105 R": { maximum: "38 1/4\"", minimum: "28 1/4\"" },
    "Nippon ModusPro 105 S": { maximum: "38 1/4\"", minimum: "28 1/4\"" },
    "Nippon ModusPro 105 X": { maximum: "38 1/4\"", minimum: "28 1/4\"" },
    "Nippon ModusPro 120 S": { maximum: "38 1/4\"", minimum: "28 1/4\"" },
    "Nippon ModusPro 120 X": { maximum: "38 1/4\"", minimum: "28 1/4\"" },

    "Nippon NSPro 950GH R": { maximum: "37 1/4\"", minimum: "27\"" },
    "Nippon NSPro 950GH S": { maximum: "37 1/4\"", minimum: "27\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "38 3/4\"", minimum: "27 1/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "38 3/4\"", minimum: "27 1/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "38 3/4\"", minimum: "27 1/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "38 3/4\"", minimum: "27 3/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "38 3/4\"", minimum: "27 1/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "39 3/4\"", minimum: "31 3/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "39 3/4\"", minimum: "30 3/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "39 3/4\"", minimum: "30 3/4\"" },

    "ProjectX PX 6.5 X": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "37 3/4\"", minimum: "28 1/2\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "37 3/4\"", minimum: "28 1/2\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "37 3/4\"", minimum: "27 1/2\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "37 3/4\"", minimum: "27 1/2\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "37 3/4\"", minimum: "27 1/2\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "37 3/4\"", minimum: "27 1/2\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "38 1/4\"", minimum: "28 1/2\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "38 1/4\"", minimum: "28 1/2\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "38 1/4\"", minimum: "28 1/2\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "NA", minimum: "NA" },
    "True Temper Dynamic Gold X100 X": { maximum: "37 3/4\"", minimum: "27 1/2\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
  },

  "PW": {
    "Accra iSeries 50i - Parallel": { maximum: "38 1/2\"", minimum: "31\"" },
    "Accra iSeries 60i - Parallel": { maximum: "38 1/2\"", minimum: "31\"" },
    "Accra iSeries 70i - Parallel": { maximum: "38 1/2\"", minimum: "31\"" },
    "Accra iSeries 80i - Parallel": { maximum: "38 1/2\"", minimum: "31\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "38\"", minimum: "28\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "38\"", minimum: "28\"" },
    "Accra iSteel Green 125 X": { maximum: "37 1/2\"", minimum: "28\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "38 1/2\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "38 1/2\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "38 1/2\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "38 1/2\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "38 1/2\"", minimum: "32\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "37 1/2\"", minimum: "32 1/2\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "37 1/2\"", minimum: "32 1/2\"" },

    "KBS Ctaper 120 S": { maximum: "38\"", minimum: "25\"" },
    "KBS Ctaper 130 X": { maximum: "38\"", minimum: "25\"" },
    "KBS Ctaper Lite 110 S": { maximum: "38\"", minimum: "25\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "38 1/2\"", minimum: "31 3/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "38 1/2\"", minimum: "31 3/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "38 1/2\"", minimum: "31 3/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "39 1/2\"", minimum: "31 1/4\"" },
    "KBS STaperLite 100 S": { maximum: "37\"", minimum: "27\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "38 1/2\"", minimum: "25 1/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "38 1/2\"", minimum: "25 1/4\"" },

    "KBS Tour 110 R": { maximum: "38\"", minimum: "27 1/4\"" },
    "KBS Tour 120 S": { maximum: "38\"", minimum: "27 1/4\"" },
    "KBS Tour 130 X": { maximum: "38\"", minimum: "27 1/4\"" },

    "KBS Tour PVD 110 R": { maximum: "38\"", minimum: "27 1/4\"" },
    "KBS Tour PVD 120 S": { maximum: "38\"", minimum: "27 1/4\"" },
    "KBS Tour PVD 130 X": { maximum: "38\"", minimum: "27 1/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "39 1/2\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "39 1/2\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "39 1/2\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "39 1/2\"", minimum: "31 1/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "36 1/2\"", minimum: "25 1/2\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "36 1/2\"", minimum: "25 1/2\"" },

    "Nippon Modus Pro 105 R": { maximum: "38\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 105 S": { maximum: "38\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 105 X": { maximum: "38\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 120 S": { maximum: "38\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 120 X": { maximum: "38\"", minimum: "27 3/4\"" },

    "Nippon NSPro 950GH R": { maximum: "37\"", minimum: "26 1/2\"" },
    "Nippon NSPro 950GH S": { maximum: "37\"", minimum: "26 1/2\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "38 1/2\"", minimum: "26 3/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "38 1/2\"", minimum: "26 3/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "38 1/2\"", minimum: "26 3/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "38 1/2\"", minimum: "27 1/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "38 1/2\"", minimum: "26 3/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "39 1/2\"", minimum: "31 1/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "39 1/2\"", minimum: "30 1/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "39 1/2\"", minimum: "30 1/4\"" },

    "ProjectX PX 6.5 X": { maximum: "38\"", minimum: "27 1/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "37 1/2\"", minimum: "28\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "37 1/2\"", minimum: "28\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "37 1/2\"", minimum: "27\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "37 1/2\"", minimum: "27\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "37 1/2\"", minimum: "27\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "37 1/2\"", minimum: "27\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "38\"", minimum: "28\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "38\"", minimum: "28\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "38\"", minimum: "28\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "37 1/2\"", minimum: "27\"" },
    "True Temper Dynamic Gold X100 X": { maximum: "37 1/2\"", minimum: "27\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "38 1/2\"", minimum: "27 3/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "38 1/2\"", minimum: "27 3/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "38 1/2\"", minimum: "27 3/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "38 1/2\"", minimum: "27 3/4\"" },
  },

  "GW/50°/52°": {
    "Accra iSeries 50i - Parallel": { maximum: "38 1/4\"", minimum: "31\"" },
    "Accra iSeries 60i - Parallel": { maximum: "38 1/4\"", minimum: "31\"" },
    "Accra iSeries 70i - Parallel": { maximum: "38 1/4\"", minimum: "31\"" },
    "Accra iSeries 80i - Parallel": { maximum: "38 1/4\"", minimum: "31\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "37 3/4\"", minimum: "28\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "37 3/4\"", minimum: "28\"" },
    "Accra iSteel Green 125 X": { maximum: "37 1/4\"", minimum: "28\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "38 1/4\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "38 1/4\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "38 1/4\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "38 1/4\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "38 1/4\"", minimum: "32\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "37 1/4\"", minimum: "32 1/2\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "37 1/4\"", minimum: "32 1/2\"" },

    "KBS Ctaper 120 S": { maximum: "37 3/4\"", minimum: "25\"" },
    "KBS Ctaper 130 X": { maximum: "37 3/4\"", minimum: "25\"" },
    "KBS Ctaper Lite 110 S": { maximum: "37 3/4\"", minimum: "25\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "38 1/4\"", minimum: "31 3/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "38 1/4\"", minimum: "31 3/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "38 1/4\"", minimum: "31 3/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "39 1/4\"", minimum: "31 1/4\"" },
    "KBS STaperLite 100 S": { maximum: "36 3/4\"", minimum: "27\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "38 1/4\"", minimum: "25 1/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "38 1/4\"", minimum: "25 1/4\"" },

    "KBS Tour 110 R": { maximum: "37 3/4\"", minimum: "27 1/4\"" },
    "KBS Tour 120 S": { maximum: "37 3/4\"", minimum: "27 1/4\"" },
    "KBS Tour 130 X": { maximum: "37 3/4\"", minimum: "27 1/4\"" },

    "KBS Tour PVD 110 R": { maximum: "37 3/4\"", minimum: "27 1/4\"" },
    "KBS Tour PVD 120 S": { maximum: "37 3/4\"", minimum: "27 1/4\"" },
    "KBS Tour PVD 130 X": { maximum: "37 3/4\"", minimum: "27 1/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "39 1/4\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "39 1/4\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "39 1/4\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "39 1/4\"", minimum: "31 1/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "36 1/4\"", minimum: "25 1/2\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "36 1/4\"", minimum: "25 1/2\"" },

    "Nippon Modus Pro 105 R": { maximum: "37 3/4\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 105 S": { maximum: "37 3/4\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 105 X": { maximum: "37 3/4\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 120 S": { maximum: "37 3/4\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 120 X": { maximum: "37 3/4\"", minimum: "27 3/4\"" },

    "Nippon NSPro 950GH R": { maximum: "36 3/4\"", minimum: "26 1/2\"" },
    "Nippon NSPro 950GH S": { maximum: "36 3/4\"", minimum: "26 1/2\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "38 1/4\"", minimum: "26 3/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "38 1/4\"", minimum: "26 3/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "38 1/4\"", minimum: "26 3/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "38 1/4\"", minimum: "27 1/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "38 1/4\"", minimum: "26 3/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "39 1/4\"", minimum: "31 1/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "39 1/4\"", minimum: "30 1/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "39 1/4\"", minimum: "30 1/4\"" },

    "ProjectX PX 6.5 X": { maximum: "37 3/4\"", minimum: "27 1/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "37 1/4\"", minimum: "28\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "37 1/4\"", minimum: "28\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "37 1/4\"", minimum: "27\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "37 1/4\"", minimum: "27\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "37 1/4\"", minimum: "27\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "37 1/4\"", minimum: "27\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "37 3/4\"", minimum: "28\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "37 3/4\"", minimum: "28\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "37 3/4\"", minimum: "28\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "37 1/4\"", minimum: "27\"" },
    "True Temper Dynamic Gold X100 X": { maximum: "37 1/4\"", minimum: "27\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "38 1/4\"", minimum: "27 3/4\"" },
  },
  "SW/54°/56°": {
    "Accra iSeries 50i - Parallel": { maximum: "38\"", minimum: "31\"" },
    "Accra iSeries 60i - Parallel": { maximum: "38\"", minimum: "31\"" },
    "Accra iSeries 70i - Parallel": { maximum: "38\"", minimum: "31\"" },
    "Accra iSeries 80i - Parallel": { maximum: "38\"", minimum: "31\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "37 1/2\"", minimum: "28\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "37 1/2\"", minimum: "28\"" },
    "Accra iSteel Green 125 X": { maximum: "37\"", minimum: "28\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "38\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "38\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "38\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "38\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "38\"", minimum: "32\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "37\"", minimum: "32 1/2\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "37\"", minimum: "32 1/2\"" },

    "KBS Ctaper 120 S": { maximum: "37 1/2\"", minimum: "25\"" },
    "KBS Ctaper 130 X": { maximum: "37 1/2\"", minimum: "25\"" },
    "KBS Ctaper Lite 110 S": { maximum: "37 1/2\"", minimum: "25\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "38\"", minimum: "31 3/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "38\"", minimum: "31 3/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "38\"", minimum: "31 3/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "39\"", minimum: "31 1/4\"" },
    "KBS STaperLite 100 S": { maximum: "36 1/2\"", minimum: "27\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "38\"", minimum: "25 1/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "38\"", minimum: "25 1/4\"" },

    "KBS Tour 110 R": { maximum: "37 1/2\"", minimum: "27 1/4\"" },
    "KBS Tour 120 S": { maximum: "37 1/2\"", minimum: "27 1/4\"" },
    "KBS Tour 130 X": { maximum: "37 1/2\"", minimum: "27 1/4\"" },

    "KBS Tour PVD 110 R": { maximum: "37 1/2\"", minimum: "27 1/4\"" },
    "KBS Tour PVD 120 S": { maximum: "37 1/2\"", minimum: "27 1/4\"" },
    "KBS Tour PVD 130 X": { maximum: "37 1/2\"", minimum: "27 1/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "39\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "39\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "39\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "39\"", minimum: "31 1/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "36\"", minimum: "25 1/2\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "36\"", minimum: "25 1/2\"" },

    "Nippon Modus Pro 105 R": { maximum: "37 1/2\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 105 S": { maximum: "37 1/2\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 105 X": { maximum: "37 1/2\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 120 S": { maximum: "37 1/2\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 120 X": { maximum: "37 1/2\"", minimum: "27 3/4\"" },

    "Nippon NSPro 950GH R": { maximum: "36 1/2\"", minimum: "26 1/2\"" },
    "Nippon NSPro 950GH S": { maximum: "36 1/2\"", minimum: "26 1/2\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "38\"", minimum: "26 3/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "38\"", minimum: "26 3/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "38\"", minimum: "26 3/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "38\"", minimum: "27 1/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "38\"", minimum: "26 3/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "39\"", minimum: "31 1/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "39\"", minimum: "30 1/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "39\"", minimum: "30 1/4\"" },

    "ProjectX PX 6.5 X": { maximum: "37 1/2\"", minimum: "27 1/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "37\"", minimum: "28\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "37\"", minimum: "28\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "37\"", minimum: "27\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "37\"", minimum: "27\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "37\"", minimum: "27\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "37\"", minimum: "27\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "37 1/2\"", minimum: "28\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "37 1/2\"", minimum: "28\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "37 1/2\"", minimum: "28\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "37\"", minimum: "27\"" },
    "True Temper Dynamic Gold X100 X": { maximum: "37\"", minimum: "27\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "38\"", minimum: "27 3/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "38\"", minimum: "27 3/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "38\"", minimum: "27 3/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "38\"", minimum: "27 3/4\"" },
  },
  "LW/58°/60°": {
    "Accra iSeries 50i - Parallel": { maximum: "37 3/4\"", minimum: "31\"" },
    "Accra iSeries 60i - Parallel": { maximum: "37 3/4\"", minimum: "31\"" },
    "Accra iSeries 70i - Parallel": { maximum: "37 3/4\"", minimum: "31\"" },
    "Accra iSeries 80i - Parallel": { maximum: "37 3/4\"", minimum: "31\"" },

    "Accra iSteel Green 105 R - Parallel": { maximum: "37 1/4\"", minimum: "28\"" },
    "Accra iSteel Green 115 S - Parallel": { maximum: "37 1/4\"", minimum: "28\"" },
    "Accra iSteel Green 125 X": { maximum: "36 3/4\"", minimum: "28\"" },

    "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "37 3/4\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "37 3/4\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "37 3/4\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "37 3/4\"", minimum: "32\"" },
    "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "37 3/4\"", minimum: "32\"" },

    "Dynamic Gold 95 R - Parallel": { maximum: "36 3/4\"", minimum: "32 1/2\"" },
    "Dynamic Gold 95 S - Parallel": { maximum: "36 3/4\"", minimum: "32 1/2\"" },

    "KBS Ctaper 120 S": { maximum: "37 1/4\"", minimum: "25\"" },
    "KBS Ctaper 130 X": { maximum: "37 1/4\"", minimum: "25\"" },
    "KBS Ctaper Lite 110 S": { maximum: "37 1/4\"", minimum: "25\"" },

    "KBS Max Graphite 45 L- Parallel": { maximum: "37 3/4\"", minimum: "31 3/4\"" },
    "KBS Max Graphite 55 A- Parallel": { maximum: "37 3/4\"", minimum: "31 3/4\"" },
    "KBS Max Graphite 65 R- Parallel": { maximum: "37 3/4\"", minimum: "31 3/4\"" },

    "KBS S Taper Lite R - Parallel": { maximum: "38 3/4\"", minimum: "31 1/4\"" },
    "KBS STaperLite 100 S": { maximum: "36 1/4\"", minimum: "27\"" },

    "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "37 3/4\"", minimum: "25 1/4\"" },
    "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "37 3/4\"", minimum: "25 1/4\"" },

    "KBS Tour 110 R": { maximum: "37 1/4\"", minimum: "27 1/4\"" },
    "KBS Tour 120 S": { maximum: "37 1/4\"", minimum: "27 1/4\"" },
    "KBS Tour 130 X": { maximum: "37 1/4\"", minimum: "27 1/4\"" },

    "KBS Tour PVD 110 R": { maximum: "37 1/4\"", minimum: "27 1/4\"" },
    "KBS Tour PVD 120 S": { maximum: "37 1/4\"", minimum: "27 1/4\"" },
    "KBS Tour PVD 130 X": { maximum: "37 1/4\"", minimum: "27 1/4\"" },

    "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "38 3/4\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "38 3/4\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "38 3/4\"", minimum: "31 1/4\"" },
    "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "38 3/4\"", minimum: "31 1/4\"" },

    "Mitsubishi MMT Taper 105 S": { maximum: "35 3/4\"", minimum: "25 1/2\"" },
    "Mitsubishi MMT Taper 125 X": { maximum: "35 3/4\"", minimum: "25 1/2\"" },

    "Nippon Modus Pro 105 R": { maximum: "37 1/4\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 105 S": { maximum: "37 1/4\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 105 X": { maximum: "37 1/4\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 120 S": { maximum: "37 1/4\"", minimum: "27 3/4\"" },
    "Nippon ModusPro 120 X": { maximum: "37 1/4\"", minimum: "27 3/4\"" },

    "Nippon NSPro 950GH R": { maximum: "36 1/4\"", minimum: "26 1/2\"" },
    "Nippon NSPro 950GH S": { maximum: "36 1/4\"", minimum: "26 1/2\"" },

    "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "37 3/4\"", minimum: "26 3/4\"" },
    "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "37 3/4\"", minimum: "26 3/4\"" },
    "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "37 3/4\"", minimum: "26 3/4\"" },

    "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "37 3/4\"", minimum: "27 1/4\"" },
    "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "37 3/4\"", minimum: "26 3/4\"" },
    "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "38 3/4\"", minimum: "31 1/4\"" },
    "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "38 3/4\"", minimum: "30 1/4\"" },
    "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "38 3/4\"", minimum: "30 1/4\"" },

    "ProjectX PX 6.5 X": { maximum: "37 1/4\"", minimum: "27 1/4\"" },
    "ProjectX PXLZ 6.0 S+": { maximum: "36 3/4\"", minimum: "28\"" },
    "ProjectX PXLZ 6.5 X": { maximum: "36 3/4\"", minimum: "28\"" },

    "True Temper Dynamic Gold 105 R": { maximum: "36 3/4\"", minimum: "27\"" },
    "True Temper Dynamic Gold 105 S": { maximum: "36 3/4\"", minimum: "27\"" },
    "True Temper Dynamic Gold 120 S": { maximum: "36 3/4\"", minimum: "27\"" },
    "True Temper Dynamic Gold 120 X": { maximum: "36 3/4\"", minimum: "27\"" },

    "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "37 1/4\"", minimum: "28\"" },
    "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "37 1/4\"", minimum: "28\"" },
    "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "37 1/4\"", minimum: "28\"" },

    "True Temper Dynamic Gold S400 S": { maximum: "36 3/4\"", minimum: "27\"" },
    "True Temper Dynamic Gold X100 X": { maximum: "36 3/4\"", minimum: "27\"" },

    "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "37 3/4\"", minimum: "27 3/4\"" },
    "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "37 3/4\"", minimum: "27 3/4\"" },
    "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "37 3/4\"", minimum: "27 3/4\"" },
    "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "37 3/4\"", minimum: "27 3/4\"" },
  },

};

const DESERT_CLUB_LENGTHS = {
  "Accra iSeries 50i - Parallel": { maximum: "39 1/4\"", minimum: "32\"" },
  "Accra iSeries 60i - Parallel": { maximum: "39 1/4\"", minimum: "32\"" },
  "Accra iSeries 70i - Parallel": { maximum: "39 1/4\"", minimum: "32\"" },
  "Accra iSeries 80i - Parallel": { maximum: "39 1/4\"", minimum: "32\"" },

  "Accra iSteel Green 105 R - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },
  "Accra iSteel Green 115 S - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },
  "Accra iSteel Green 125 X": { maximum: "38 1/4\"", minimum: "29\"" },

  "Aerotech SteelFiber Private Reserve 60A - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },
  "Aerotech SteelFiber Private Reserve 70R - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },
  "Aerotech SteelFiber Private Reserve 95R - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },
  "Aerotech SteelFiber Private Reserve 95S - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },
  "Aerotech SteelFiber Private Reserve 110S - Parallel": { maximum: "39 1/4\"", minimum: "33\"" },

  "Dynamic Gold 95 R - Parallel": { maximum: "38 1/4\"", minimum: "33 1/2\"" },
  "Dynamic Gold 95 S - Parallel": { maximum: "38 1/4\"", minimum: "33 1/2\"" },

  "KBS Ctaper 120 S": { maximum: "38 3/4\"", minimum: "26\"" },
  "KBS Ctaper 130 X": { maximum: "38 3/4\"", minimum: "26\"" },
  "KBS Ctaper Lite 110 S": { maximum: "38 3/4\"", minimum: "26\"" },

  "KBS Max Graphite 45 L- Parallel": { maximum: "39 1/4\"", minimum: "32 3/4\"" },
  "KBS Max Graphite 55 A- Parallel": { maximum: "39 1/4\"", minimum: "32 3/4\"" },
  "KBS Max Graphite 65 R- Parallel": { maximum: "39 1/4\"", minimum: "32 3/4\"" },

  "KBS S Taper Lite R - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
  "KBS STaperLite 100 S": { maximum: "37 3/4\"", minimum: "28\"" },

  "KBS TGIGraphite 70 R Iron - Parallel": { maximum: "39 1/4\"", minimum: "26 1/4\"" },
  "KBS TGIGraphite 80 S Iron - Parallel": { maximum: "39 1/4\"", minimum: "26 1/4\"" },

  "KBS Tour 110 R": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
  "KBS Tour 120 S": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
  "KBS Tour 130 X": { maximum: "38 3/4\"", minimum: "28 1/4\"" },

  "KBS Tour PVD 110 R": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
  "KBS Tour PVD 120 S": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
  "KBS Tour PVD 130 X": { maximum: "38 3/4\"", minimum: "28 1/4\"" },

  "Mitsubishi MMT 50 L Iron - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
  "Mitsubishi MMT 60 A Iron - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
  "Mitsubishi MMT 70 R Iron - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
  "Mitsubishi MMT 80 S Iron - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },

  "Mitsubishi MMT Taper 105 S": { maximum: "37 1/4\"", minimum: "26 1/2\"" },
  "Mitsubishi MMT Taper 125 X": { maximum: "37 1/4\"", minimum: "26 1/2\"" },

  "Nippon Modus Pro 105 R": { maximum: "38 3/4\"", minimum: "28 3/4\"" },
  "Nippon ModusPro 105 S": { maximum: "38 3/4\"", minimum: "28 3/4\"" },
  "Nippon ModusPro 105 X": { maximum: "38 3/4\"", minimum: "28 3/4\"" },
  "Nippon ModusPro 120 S": { maximum: "38 3/4\"", minimum: "28 3/4\"" },
  "Nippon ModusPro 120 X": { maximum: "38 3/4\"", minimum: "28 3/4\"" },

  "Nippon NSPro 950GH R": { maximum: "37 3/4\"", minimum: "27 1/2\"" },
  "Nippon NSPro 950GH S": { maximum: "37 3/4\"", minimum: "27 1/2\"" },

  "Project X Cypher 2.0 40i 4.0 - Parallel": { maximum: "39 1/4\"", minimum: "27 3/4\"" },
  "Project X Cypher 2.0 50i 5.0 - Parallel": { maximum: "39 1/4\"", minimum: "27 3/4\"" },
  "Project X Cypher 2.0 60i 5.5 - Parallel": { maximum: "39 1/4\"", minimum: "27 3/4\"" },

  "Project X Denali Silver 50i 4.0 - Parallel": { maximum: "39 1/4\"", minimum: "28 1/4\"" },
  "Project X Denali Silver 60i 5.0 - Parallel": { maximum: "39 1/4\"", minimum: "27 3/4\"" },
  "Project X Denali Silver 70i 5.5 - Parallel": { maximum: "40 1/4\"", minimum: "32 1/4\"" },
  "Project X Denali Silver 80i 6.0 - Parallel": { maximum: "40 1/4\"", minimum: "31 1/4\"" },
  "Project X Denali Silver 105i 6.0 - Parallel": { maximum: "40 1/4\"", minimum: "31 1/4\"" },

  "ProjectX PX 6.5 X": { maximum: "38 3/4\"", minimum: "28 1/4\"" },
  "ProjectX PXLZ 6.0 S+": { maximum: "38 1/4\"", minimum: "29\"" },
  "ProjectX PXLZ 6.5 X": { maximum: "38 1/4\"", minimum: "29\"" },

  "True Temper Dynamic Gold 105 R": { maximum: "38 1/4\"", minimum: "28\"" },
  "True Temper Dynamic Gold 105 S": { maximum: "38 1/4\"", minimum: "28\"" },
  "True Temper Dynamic Gold 120 S": { maximum: "38 1/4\"", minimum: "28\"" },
  "True Temper Dynamic Gold 120 X": { maximum: "38 1/4\"", minimum: "28\"" },

  "True Temper Dynamic Gold MID 115 R - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },
  "True Temper Dynamic Gold MID 115 S - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },
  "True Temper Dynamic Gold MID 115 X - Parallel": { maximum: "38 3/4\"", minimum: "29\"" },

  "True Temper Dynamic Gold S400 S": { maximum: "NA", minimum: "NA" },
  "True Temper Dynamic Gold X100 X": { maximum: "38 1/4\"", minimum: "28\"" },

  "UST Recoil 55 Dart F1- L Iron - Parallel": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
  "UST Recoil 65 Dart F2- A Iron - Parallel": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
  "UST Recoil 75 Dart F3- R Iron - Parallel": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
  "UST Recoil 75 Dart F4- S Iron - Parallel": { maximum: "39 1/4\"", minimum: "28 3/4\"" },
};

export default function IronLength() {
  const shaftMaxOverPlist = {
    "Accra iSeries 50i - Parallel": "+2 3/4\"",
    "Accra iSeries 60i - Parallel": "+2 3/4\"",
    "Accra iSeries 70i - Parallel": "+2 3/4\"",
    "Accra iSeries 80i - Parallel": "+2 3/4\"",

    "Accra iSteel Green 105 R - Parallel": "+2 1/4\"",
    "Accra iSteel Green 115 S - Parallel": "+2 1/4\"",
    "Accra iSteel Green 125 X": "+1 3/4\"",

    "Aerotech SteelFiber Private Reserve 60A - Parallel": "+2 3/4\"",
    "Aerotech SteelFiber Private Reserve 70R - Parallel": "+2 3/4\"",
    "Aerotech SteelFiber Private Reserve 95R - Parallel": "+2 3/4\"",
    "Aerotech SteelFiber Private Reserve 95S - Parallel": "+2 3/4\"",
    "Aerotech SteelFiber Private Reserve 110S - Parallel": "+2 3/4\"",

    "Dynamic Gold 95 R - Parallel": "+1 3/4\"",
    "Dynamic Gold 95 S - Parallel": "+1 3/4\"",

    "KBS Ctaper 120 S": "+2 1/4\"",
    "KBS Ctaper 130 X": "+2 1/4\"",
    "KBS Ctaper Lite 110 S": "+2 1/4\"",

    "KBS Max Graphite 45 L- Parallel": "+2 3/4\"",
    "KBS Max Graphite 55 A- Parallel": "+2 3/4\"",
    "KBS Max Graphite 65 R- Parallel": "+2 3/4\"",

    "KBS S Taper Lite R - Parallel": "+3 3/4\"",
    "KBS STaperLite 100 S": "+1 1/4\"",

    "KBS TGIGraphite 70 R Iron - Parallel": "+2 3/4\"",
    "KBS TGIGraphite 80 S Iron - Parallel": "+2 3/4\"",

    "KBS Tour 110 R": "+2 1/4\"",
    "KBS Tour 120 S": "+2 1/4\"",
    "KBS Tour 130 X": "+2 1/4\"",

    "KBS Tour PVD 110 R": "+2 1/4\"",
    "KBS Tour PVD 120 S": "+2 1/4\"",
    "KBS Tour PVD 130 X": "+2 1/4\"",

    "Mitsubishi MMT 50 L Iron - Parallel": "+3 3/4\"",
    "Mitsubishi MMT 60 A Iron - Parallel": "+3 3/4\"",
    "Mitsubishi MMT 70 R Iron - Parallel": "+3 3/4\"",
    "Mitsubishi MMT 80 S Iron - Parallel": "+3 3/4\"",

    "Mitsubishi MMT Taper 105 S": "+3/4\"",
    "Mitsubishi MMT Taper 125 X": "+3/4\"",

    "Nippon Modus Pro 105 R": "+2 1/4\"",
    "Nippon ModusPro 105 S": "+2 1/4\"",
    "Nippon ModusPro 105 X": "+2 1/4\"",
    "Nippon ModusPro 120 S": "+2 1/4\"",
    "Nippon ModusPro 120 X": "+2 1/4\"",

    "Nippon NSPro 950GH R": "+1 1/4\"",
    "Nippon NSPro 950GH S": "+1 1/4\"",

    "Project X Cypher 2.0 40i 4.0 - Parallel": "+2 3/4\"",
    "Project X Cypher 2.0 50i 5.0 - Parallel": "+2 3/4\"",
    "Project X Cypher 2.0 60i 5.5 - Parallel": "+2 3/4\"",

    "Project X Denali Silver 50i 4.0 - Parallel": "+2 1/4\"",
    "Project X Denali Silver 60i 5.0 - Parallel": "+2 3/4\"",
    "Project X Denali Silver 70i 5.5 - Parallel": "+3 3/4\"",
    "Project X Denali Silver 80i 6.0 - Parallel": "+3 3/4\"",
    "Project X Denali Silver 105i 6.0 - Parallel": "+3 3/4\"",

    "ProjectX PX 6.5 X": "+2 1/4\"",
    "ProjectX PXLZ 6.0 S+": "+1 3/4\"",
    "ProjectX PXLZ 6.5 X": "+1 3/4\"",

    "True Temper Dynamic Gold 105 R": "+1 3/4\"",
    "True Temper Dynamic Gold 105 S": "+1 3/4\"",
    "True Temper Dynamic Gold 120 S": "+1 3/4\"",
    "True Temper Dynamic Gold 120 X": "+1 3/4\"",

    "True Temper Dynamic Gold MID 115 R - Parallel": "+2 1/4\"",
    "True Temper Dynamic Gold MID 115 S - Parallel": "+2 1/4\"",
    "True Temper Dynamic Gold MID 115 X - Parallel": "+2 1/4\"",

    "True Temper Dynamic Gold S400 S": "+1 3/4\"",
    "True Temper Dynamic Gold X100 X": "+1 3/4\"",

    "UST Recoil 55 Dart F1- L Iron - Parallel": "+2 3/4\"",
    "UST Recoil 65 Dart F2- A Iron - Parallel": "+2 3/4\"",
    "UST Recoil 75 Dart F3- R Iron - Parallel": "+2 3/4\"",
    "UST Recoil 75 Dart F4- S Iron - Parallel": "+2 3/4\"",
  };
  const shaftMaxOverXPlist = {
    "Accra iSeries 50i - Parallel": "+2 1/4\"",
    "Accra iSeries 60i - Parallel": "+2 1/4\"",
    "Accra iSeries 70i - Parallel": "+2 1/4\"",
    "Accra iSeries 80i - Parallel": "+2 1/4\"",

    "Accra iSteel Green 105 R - Parallel": "+1 3/4\"",
    "Accra iSteel Green 115 S - Parallel": "+1 3/4\"",
    "Accra iSteel Green 125 X": "+1 1/4\"",

    "Aerotech SteelFiber Private Reserve 60A - Parallel": "+2 1/4\"",
    "Aerotech SteelFiber Private Reserve 70R - Parallel": "+2 1/4\"",
    "Aerotech SteelFiber Private Reserve 95R - Parallel": "+2 1/4\"",
    "Aerotech SteelFiber Private Reserve 95S - Parallel": "+2 1/4\"",
    "Aerotech SteelFiber Private Reserve 110S - Parallel": "+2 1/4\"",

    "Dynamic Gold 95 R - Parallel": "+1 1/4\"",
    "Dynamic Gold 95 S - Parallel": "+1 1/4\"",

    "KBS Ctaper 120 S": "+1 3/4\"",
    "KBS Ctaper 130 X": "+1 3/4\"",
    "KBS Ctaper Lite 110 S": "+1 3/4\"",

    "KBS Max Graphite 45 L- Parallel": "+2 1/4\"",
    "KBS Max Graphite 55 A- Parallel": "+2 1/4\"",
    "KBS Max Graphite 65 R- Parallel": "+2 1/4\"",

    "KBS S Taper Lite R - Parallel": "+3 1/4\"",
    "KBS STaperLite 100 S": "+3/4\"",

    "KBS TGIGraphite 70 R Iron - Parallel": "+2 1/4\"",
    "KBS TGIGraphite 80 S Iron - Parallel": "+2 1/4\"",

    "KBS Tour 110 R": "+1 3/4\"",
    "KBS Tour 120 S": "+1 3/4\"",
    "KBS Tour 130 X": "+1 3/4\"",

    "KBS Tour PVD 110 R": "+1 3/4\"",
    "KBS Tour PVD 120 S": "+1 3/4\"",
    "KBS Tour PVD 130 X": "+1 3/4\"",

    "Mitsubishi MMT 50 L Iron - Parallel": "+3 1/4\"",
    "Mitsubishi MMT 60 A Iron - Parallel": "+3 1/4\"",
    "Mitsubishi MMT 70 R Iron - Parallel": "+3 1/4\"",
    "Mitsubishi MMT 80 S Iron - Parallel": "+3 1/4\"",

    "Mitsubishi MMT Taper 105 S": "+1/4\"",
    "Mitsubishi MMT Taper 125 X": "+1/4\"",

    "Nippon Modus Pro 105 R": "+1 3/4\"",
    "Nippon ModusPro 105 S": "+1 3/4\"",
    "Nippon ModusPro 105 X": "+1 3/4\"",
    "Nippon ModusPro 120 S": "+1 3/4\"",
    "Nippon ModusPro 120 X": "+1 3/4\"",

    "Nippon NSPro 950GH R": "+3/4\"",
    "Nippon NSPro 950GH S": "+3/4\"",

    "Project X Cypher 2.0 40i 4.0 - Parallel": "+2 1/4\"",
    "Project X Cypher 2.0 50i 5.0 - Parallel": "+2 1/4\"",
    "Project X Cypher 2.0 60i 5.5 - Parallel": "+2 1/4\"",

    "Project X Denali Silver 50i 4.0 - Parallel": "+1 3/4\"",
    "Project X Denali Silver 60i 5.0 - Parallel": "+2 1/4\"",
    "Project X Denali Silver 70i 5.5 - Parallel": "+3 1/4\"",
    "Project X Denali Silver 80i 6.0 - Parallel": "+3 1/4\"",
    "Project X Denali Silver 105i 6.0 - Parallel": "+3 1/4\"",

    "ProjectX PX 6.5 X": "+1 3/4\"",
    "ProjectX PXLZ 6.0 S+": "+1 1/4\"",
    "ProjectX PXLZ 6.5 X": "+1 1/4\"",

    "True Temper Dynamic Gold 105 R": "+1 1/4\"",
    "True Temper Dynamic Gold 105 S": "+1 1/4\"",
    "True Temper Dynamic Gold 120 S": "+1 1/4\"",
    "True Temper Dynamic Gold 120 X": "+1 1/4\"",

    "True Temper Dynamic Gold MID 115 R - Parallel": "+1 3/4\"",
    "True Temper Dynamic Gold MID 115 S - Parallel": "+1 3/4\"",
    "True Temper Dynamic Gold MID 115 X - Parallel": "+1 3/4\"",

    "True Temper Dynamic Gold S400 S": "+1 1/4\"",
    "True Temper Dynamic Gold X100 X": "+1 1/4\"",

    "UST Recoil 55 Dart F1- L Iron - Parallel": "+2 1/4\"",
    "UST Recoil 65 Dart F2- A Iron - Parallel": "+2 1/4\"",
    "UST Recoil 75 Dart F3- R Iron - Parallel": "+2 1/4\"",
    "UST Recoil 75 Dart F4- S Iron - Parallel": "+2 1/4\"",
  };

  // --- Estado del formulario ---
// --- Estado del formulario ---
const [selectedHead, setSelectedHead] = useState(IRON_HEADS[0]);

const [selectedShaft, setSelectedShaft] = useState(
  "Accra iSeries 50i - Parallel"
);

// --- Identificar si es Desert Club ---
const isDesertClub = selectedHead === "Desert Club";

// --- Shafts disponibles según la cabeza ---
const shaftOptions = useMemo(() => {
  return Object.keys(
    isDesertClub
      ? DESERT_CLUB_LENGTHS
      : IRON_LENGTHS["3 Iron"]
  );
}, [isDesertClub]);

// --- Manejar cambio de cabeza ---
const handleHeadChange = (e) => {
  const nextHead = e.target.value;

  const availableShafts = Object.keys(
    nextHead === "Desert Club"
      ? DESERT_CLUB_LENGTHS
      : IRON_LENGTHS["3 Iron"]
  );

  setSelectedHead(nextHead);

  // Conservar el shaft seleccionado si está disponible.
  // De lo contrario, seleccionar el primero de la nueva lista.
  if (!availableShafts.includes(selectedShaft)) {
    setSelectedShaft(availableShafts[0] ?? "");
  }
};

// --- Calcular resultados ---
const results = useMemo(() => {
  const shaftLengthMaxOverP =
    shaftMaxOverPlist[selectedShaft] ?? "Not available";

  const shaftLengthMaxOverXP =
    shaftMaxOverXPlist[selectedShaft] ?? "Not available";

  return {
    result_shaft_Max_P: shaftLengthMaxOverP,
    result_shaft_Max_XP: shaftLengthMaxOverXP,
  };
}, [selectedShaft]);

// --- Calcular longitudes según la cabeza ---
const clubLengths = useMemo(() => {

  // Desert Club únicamente muestra una fila.
  if (isDesertClub) {
    const lengths = DESERT_CLUB_LENGTHS[selectedShaft];

    return [
      {
        club: "Desert Club",
        maximum: lengths?.maximum ?? "XX",
        minimum: lengths?.minimum ?? "XX",
      },
    ];
  }

  // Las demás cabezas conservan todos los clubes.
  return CLUBS.map((club) => {
    const lengths = IRON_LENGTHS[club]?.[selectedShaft];

    return {
      club,
      maximum: lengths?.maximum ?? "XX",
      minimum: lengths?.minimum ?? "XX",
    };
  });

}, [selectedShaft, isDesertClub]);

return (
  <div style={styles.containerWrapper}>
    <div style={styles.container}>

      <h1 style={styles.title}>
        Iron Length Calculator
      </h1>

      <p style={styles.subtitle}>
        All lengths assume standard tipping
      </p>

      <div style={styles.calculator}>

        {/* Columna izquierda: selecciones y restricciones */}
        <div style={styles.leftCol}>

          {/* Selector de cabeza */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>
              Iron Head
            </label>

            <select
              style={styles.selectContainer}
              value={selectedHead}
              onChange={handleHeadChange}
            >
              {IRON_HEADS.map((head) => (
                <option key={head} value={head}>
                  {head}
                </option>
              ))}
            </select>
          </div>

          {/* Selector de shaft */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>
              Shaft
            </label>

            <select
              style={styles.selectContainer}
              value={selectedShaft}
              onChange={(e) =>
                setSelectedShaft(e.target.value)
              }
            >
              {shaftOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Mostrar restricciones únicamente en hierros normales */}
          {!isDesertClub && (
            <>
              <div style={styles.resultRow}>
                <span style={{ lineHeight: 1.5 }}>
                  Maximum Length Over
                  <br />
                  Standard P, T, CB, ST
                </span>

                <span style={styles.resultBox}>
                  {results.result_shaft_Max_P}
                </span>
              </div>

              <div style={styles.resultRow}>
                <span style={{ lineHeight: 1.5 }}>
                  Maximum Length Over
                  <br />
                  Standard XP, Wildcat, Black Ops
                </span>

                <span style={styles.resultBox}>
                  {results.result_shaft_Max_XP}
                </span>
              </div>
            </>
          )}

        </div>

        {/* Columna derecha: tabla de longitudes */}
        <div style={styles.rightCol}>

          <div style={styles.tableHeader}>
            <span />

            <span>
              Maximum
              <br />
              Length
            </span>

            <span>
              Minimum
              <br />
              Length
            </span>
          </div>

          {clubLengths.map(({ club, maximum, minimum }) => (
            <div
              key={club}
              style={styles.tableRow}
            >
              <span style={styles.clubName}>
                {club}
              </span>

              <span
                style={
                  maximum !== "XX" && maximum !== "NA"
                    ? styles.tableResult
                    : undefined
                }
              >
                {maximum}
              </span>

              <span
                style={
                  minimum !== "XX" && minimum !== "NA"
                    ? styles.tableResult
                    : undefined
                }
              >
                {minimum}
              </span>
            </div>
          ))}

        </div>

      </div>
    </div>
  </div>
);
}

const styles = {
      containerWrapper: {
        display: "flex",
        justifyContent: "center", // Centrado horizontal
        alignItems: "center",     // Centrado vertical (opcional)
        width: "100%",
      minHeight: "calc(100vh - 60px)",
      boxSizing: "border-box"
    },
    container: { 
      fontFamily: "sans-serif", 
      textAlign: "center",
      padding: "32px 24px",
      width: "100%",
      maxWidth: "1050px",
      margin: "0 auto",
      fontSize: "clamp(10px, 1.1vw, 18px)", // Escala entre 14px y 18px según el ancho
    },
    title: { 
      margin: 0,
      fontSize: "clamp(20px, 1.5vw, 30px)", // Escala de 24px a 32px
      fontWeight: "bold", 
    },
    subtitle: { 
      fontSize: "clamp(10px, 1.15vw, 25px)", 
      color: "#555", 
     },
    calculator: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
      alignItems: "start",
      marginTop: "38px",
      gap: "clamp(38px, 8vw, 110px)",
      width: "100%",
    },
    leftCol: {
      display: "flex",
      flexDirection: "column",
      gap: "18px",
      width: "100%",
      textAlign: "left",
    },
    rightCol: { 
      width: "100%",
      fontSize: "clamp(13px, 1vw, 16px)",
    },
    fieldGroup: {
      display: "flex",
      flexDirection: "column",
      gap: "5px",
    },
    label: {
      fontWeight: 700,
      fontSize: "clamp(16px, 1.2vw, 19px)",
    },
    helperText: {
      color: "#555",
      fontSize: "12px",
    },
    resultRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      border: "1px solid #aaaaaaff",
      background: "#e0e0e0",
      padding: "15px 16px",
      gap: "18px",
      width: "100%",
      boxSizing: "border-box",
    },
    resultBox: {
      background: "#63ff1bff",
      padding: ".20vw .25vw",
      fontWeight: "bold",
      fontSize: "clamp(14px, 1.5vw, 17px)",
      whiteSpace: "nowrap",
    },
    selectContainer: {
      width: "100%",
      minHeight: "36px",
      padding: "5px 8px",
      border: "1px solid #888",
      borderRadius: "3px",
      background: "#fff",
      fontSize: "clamp(13px, 1.05vw, 17px)",
    },
    tableHeader: {
      display: "grid",
      gridTemplateColumns: "1.35fr 1fr 1fr",
      alignItems: "end",
      padding: "0 10px 8px",
      color: "#333",
      fontWeight: 700,
      lineHeight: 1.15,
      textAlign: "center",
    },
    tableRow: {
      display: "grid",
      gridTemplateColumns: "1.35fr 1fr 1fr",
      alignItems: "center",
      minHeight: "34px",
      padding: "0 10px",
      borderBottom: "1px solid #dedede",
      textAlign: "center",
    },
    clubName: {
      fontWeight: 600,
      textAlign: "left",
    },
    tableResult: {
      display: "inline-block",
      justifySelf: "center",
      /*background: "#63ff1bff",*/
      padding: "3px 6px",
      fontWeight: 700,
      whiteSpace: "nowrap",
    },
};
