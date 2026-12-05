export type TheoremChapter = {
  title: string;
  sections: readonly {
    heading: string;
    text: string;
    formula?: string;
  }[];
  exercise?: { question: string; answer: string };
};
