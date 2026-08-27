export type ResultItem = {
  id: string;
  beforeImage: string;
  afterImage: string;
  resultType: string;
  description: string;
  alt: string;
  consentToPublish: boolean;
};

export const resultsData: ResultItem[] = [
  // TODO: sostituire con casi reali autorizzati
  // {
  //   id: "case-001",
  //   beforeImage: "/images/results/case-001-before.jpg",
  //   afterImage: "/images/results/case-001-after.jpg",
  //   resultType: "Copertura frontale",
  //   description: "Descrizione istituzionale del caso.",
  //   alt: "Prima e dopo del caso 001",
  //   consentToPublish: true,
  // },
];

export const publishedResults = resultsData.filter((item) => item.consentToPublish);
