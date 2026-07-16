import { Chapter } from "./types";
import { chapters1to3 } from "./data_ch1_3";
import { chapters4to6 } from "./data_ch4_6";
import { chapters7to9 } from "./data_ch7_9";
import { chapters10to12 } from "./data_ch10_12";

export const allChapters: Chapter[] = [
  ...chapters1to3,
  ...chapters4to6,
  ...chapters7to9,
  ...chapters10to12,
];
