export type Colleague = {
  name: string;
  role: string;
  message: string;
};

export const team: Colleague[] = [
  {
    name: "Max",
    role: "Workshop host",
    message: "Welcome! Add yourself to this page through a pull request.",
  },
  {
    name: "Max Gallup",
    role: "Workshop participant",
    message: "Hello from my first PR!",
  },
  {
    name: "Danny",
    role: "DTP'er",
    message: "Hallo vanuit mijn eerste PR!",
  },
];
