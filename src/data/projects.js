// "accent" é a cor do planeta do projeto. Use sempre 6 dígitos (#rrggbb).
export const projects = [
  {
    id: "proj-tatuador",
    image: "studio-tattoo",
    imageAlt: "Site Studio Tattoo, com a apresentação dos dois tatuadores e botões de contato",
    kind: "Demonstração",
    title: "Studio Tattoo",
    description:
      "Mostra o portfólio dos tatuadores e facilita o pedido de orçamento. Tem galeria de trabalhos, perfil dos artistas e agendamento.",
    link: "https://luizdev10.github.io/tattooProject/",
    accent: "#a99cf0",
  },
  {
    id: "proj-advocacia",
    image: "advocacia",
    imageAlt: "Site de advocacia, com apresentação do escritório e botão para agendar consulta",
    kind: "Demonstração",
    title: "Advocacia",
    description:
      "Passa credibilidade para quem procura um advogado. Apresenta o escritório, as áreas de atuação e um caminho direto para o contato.",
    link: "https://luizdev10.github.io/PROJETO-ADVOCACIA/",
    accent: "#d4ac62",
  },
  {
    id: "proj-petshop",
    image: "petshop",
    imageAlt: "Landing page de pet shop, com foto de animais, serviços e botão de contato",
    kind: "Template",
    title: "Pet shop",
    description:
      "Landing page que apresenta os serviços do pet shop e leva o tutor direto ao WhatsApp para marcar o atendimento.",
    link: "https://luizdev10.github.io/petshop-site/",
    accent: "#a6d16a",
  },
  {
    id: "proj-Academia",
    image: "academia",
    imageAlt: "Landing page de academia, com horário de funcionamento, planos e botão de WhatsApp",
    kind: "Template",
    title: "Academia",
    description:
      "Landing page que apresenta as modalidades e os serviços da academia e leva o interessado direto ao WhatsApp para pedir informações.",
    link: "https://luizdev10.github.io/template-academia/",
    accent: "#ff7a3d",
  },
  {
    id: "proj-estetica",
    image: "estetica",
    imageAlt: "Site de clínica de estética, com foto em destaque e botão para agendar avaliação",
    kind: "Template",
    title: "Estética",
    description:
      "Apresenta os procedimentos e a profissional, tira as dúvidas mais comuns e leva o pedido de avaliação direto para o WhatsApp.",
    link: "https://luizdev10.github.io/template-estetica/",
    accent: "#e2768a",
  },
];

export function projectImage(project) {
  return `${import.meta.env.BASE_URL}projetos/${project.image}.webp`;
}
