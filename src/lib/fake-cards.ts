export interface DeckCard {
  id: string;
  question: string;
  answer: string;
}

export const fakeCards: DeckCard[] = [
  {
    id: "c1",
    question: "What does the mitochondria do?",
    answer: "Produces most of the cell's ATP (energy).",
  },
  {
    id: "c2",
    question: "What is the function of the nucleus?",
    answer: "Stores DNA and controls the cell's activities.",
  },
  {
    id: "c3",
    question: "Where does photosynthesis take place?",
    answer: "In the chloroplasts of plant cells.",
  },
  {
    id: "c4",
    question: "What do ribosomes make?",
    answer: "Proteins.",
  },
  {
    id: "c5",
    question: "What controls what enters and leaves a cell?",
    answer: "The cell membrane.",
  },
  {
    id: "c6",
    question: "What is the job of the Golgi apparatus?",
    answer: "Packages and ships proteins out of the cell.",
  },
];
