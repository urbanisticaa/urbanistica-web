export type InstagramPost = {
  id: number;
  image: string;
  link: string;
  type: "image" | "video";
  video?: string;
};

export const instagramPosts: InstagramPost[] = [
  {
    id: 1,
    image: "/instagram/post-01.webp",
    link: "https://www.instagram.com/",
    type: "image",
  },
  {
    id: 2,
    image: "/instagram/post-02.webp",
    link: "https://www.instagram.com/",
    type: "image",
  },
  {
    id: 3,
    image: "/instagram/post-03.webp",
    link: "https://www.instagram.com/",
    type: "image",
  },
  {
    id: 4,
    image: "/instagram/post-04.webp",
    link: "https://www.instagram.com/",
    type: "image",
  },
  {
    id: 5,
    image: "/instagram/post-05.webp",
    link: "https://www.instagram.com/",
    type: "image",
  },
  {
    id: 6,
    image: "/instagram/post-06.webp",
    link: "https://www.instagram.com/",
    type: "image",
  },

//   {
//     id: 7,
//     image: "/instagram/post-07.webp",
//     link: "https://www.instagram.com/p/XXXXXXXX/",
//     type: "image",
//     },

    // {
    //     id: 8,
    //     image: "/instagram/post-08.webp",
    //     video: "/instagram/post-08.mp4",
    //     link: "https://www.instagram.com/p/XXXXXXXX/",
    //     type: "video",
    // },
];