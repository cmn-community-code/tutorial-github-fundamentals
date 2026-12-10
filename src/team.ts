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
    name: "Suna van Angeren",
    role: "Workshop participant",
    message: "Happy to be here!",
  },
  {
    name: "Sjoerd",
    role: "Workshop participant",
    message: "Let's a go",
  },
  {
    name: "RobWoutering",
    role: "Workshop participant",
    message:
      "Van ‘help’ naar GitHub met Max 🚀 Samen bouwen, wijzigingen bijhouden en met vertrouwen experimenteren. Max laat je zien hoe GitHub werkt — stap voor stap, met ruimte om zelf te proberen!",
  },
];
