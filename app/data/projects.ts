export interface Project {
  id: number;
  title: string;
  slug: string;

  thumbnail: string;
  cover: string;

  client: string;
  year: string;
  category: string;

  services: string[];

  description: string;

  gallery: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Star Hair Clinic",
    slug: "star-hair-clinic",

    thumbnail: "/cover1.png",
    cover: "/cover1.png",

    client: "Star Hair Clinic",
    year: "2025",
    category: "Brand Identity",

    services: [
      "Branding",
      "Social Media",
      "Content Creation",
    ],

    description: "Project description goes here.",

    gallery: [
      "/cover1.png",
    ],
  },

  {
    id: 2,
    title: "ArtGo",
    slug: "artgo",

    thumbnail: "/cover2.png",
    cover: "/cover2.png",

    client: "ArtGo",
    year: "2025",
    category: "Social Media",

    services: [
      "Design",
      "Content",
      "Advertising",
    ],

    description: "Project description goes here.",

    gallery: [
      "/cover2.png",
    ],
  },

  {
    id: 3,
    title: "Bronet Mobilje",
    slug: "bronet-mobilje",

    thumbnail: "/cover3.png",
    cover: "/cover3.png",

    client: "Bronet Mobilje",
    year: "2025",
    category: "Furniture",

    services: [
      "Brand Identity",
      "Photography",
      "Marketing",
    ],

    description: "Project description goes here.",

    gallery: [
      "/cover3.png",
    ],
  },

  {
    id: 4,
    title: "Cultura Next",
    slug: "cultura-next",

    thumbnail: "/cover4.png",
    cover: "/cover4.png",

    client: "Cultura Next",
    year: "2025",
    category: "Campaign",

    services: [
      "Creative",
      "Video",
      "Design",
    ],

    description: "Project description goes here.",

    gallery: [
      "/cover4.png",
    ],
  },

  {
    id: 5,
    title: "Art Media",
    slug: "art-media",

    thumbnail: "/cover5.png",
    cover: "/cover5.png",

    client: "Art Media",
    year: "2025",
    category: "Marketing",

    services: [
      "Strategy",
      "Advertising",
      "Content",
    ],

    description: "Project description goes here.",

    gallery: [
      "/cover5.png",
    ],
  },

  {
    id: 6,
    title: "SOT Post",
    slug: "sot-post",

    thumbnail: "/cover6.png",
    cover: "/cover6.png",

    client: "SOT Post",
    year: "2025",
    category: "Digital Media",

    services: [
      "News",
      "Social Media",
      "Content",
    ],

    description: "Project description goes here.",

    gallery: [
      "/cover6.png",
    ],
  },
];