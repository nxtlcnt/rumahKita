import { ComponentType } from "react";

import PermukimanBerkelanjutan from "../content/articles/permukiman-berkelanjutan.mdx";
import WajahPermukimanKumuh from "../content/articles/wajah-permukiman-kumuh.mdx";
import SdgsKotaBerkelanjutan from "../content/articles/sdgs-kota-berkelanjutan.mdx";
import RusunawaJadiKunci from "../content/articles/rusunawa-jadi-kunci.mdx";

export interface Article {
  title: string;
  description: string;
  date: string;
  image: string;
  tags: string[];
  slug: string;
  content: ComponentType;
}

export const articles: Article[] = [
  {
    title: "Permukiman Berkelanjutan bagi Penduduk Perkotaan",
    description:
      "Mengapa Indonesia butuh permukiman berkelanjutan? Tantangan urbanisasi dan solusi konkret.",
    date: "2024-04-26",
    image: "/images/article/1.jpg",
    tags: ["Perumahan", "Kota Berkelanjutan", "Urbanisasi"],
    slug: "permukiman-berkelanjutan",
    content: PermukimanBerkelanjutan,
  },
  {
    title: "SDGs dan Kota Berkelanjutan",
    description:
      "Bagaimana SDG 11 bisa mewujudkan kota yang layak huni dan berkelanjutan di Indonesia.",
    date: "2024-04-26",
    image: "/images/article/2.jpg",
    tags: ["SDGs", "Kota Berkelanjutan", "Urbanisasi"],
    slug: "sdgs-kota-berkelanjutan",
    content: SdgsKotaBerkelanjutan,
  },
  {
    title: "Wajah Permukiman Kumuh di Kota",
    description:
      "Realitas keras kawasan kumuh di balik gemerlap kota-kota besar Indonesia.",
    date: "2024-04-26",
    image: "/images/article/3.jpg",
    tags: ["Ketimpangan", "Perumahan", "Urbanisasi"],
    slug: "wajah-permukiman-kumuh",
    content: WajahPermukimanKumuh,
  },
  {
    title: "Rusunawa Jadi Kunci Hunian Layak untuk Semua",
    description: "Mengapa rusunawa menjadi kunci hunian layak untuk semua?",
    date: "2024-05-26",
    image: "/images/article/4.jpg",
    tags: ["Rusunawa", "Permukiman Berkelanjutan"],
    slug: "rusunawa-jadi-kunci",
    content: RusunawaJadiKunci,
  },
];
