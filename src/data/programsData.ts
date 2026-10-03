import { ProgramDetail, ProgramItem } from "@/types/program";

export const DEFAULT_PROGRAMS: ProgramItem[] = [
  {
    id: "arithmetic-studies",
    slug: "arithmetic-studies",
    title: "Arithmetic Studies (ቁጥር ቤት)",
    duration: "2 years",
    rating: "5.0",
    image: "/assets/image-6.png",
    description: "Foundational church mathematics, Geez numerals, and calendar calculations (Bahre Hasab).",
    enrolledStudents: 1240,
  },
  {
    id: "liturgical-music",
    slug: "liturgical-music",
    title: "Liturgical Music (ዜማ ቤት)",
    duration: "3 years",
    rating: "5.0",
    image: "/assets/image-7.png",
    description: "Sacred chants of Saint Yared including Digua, Tsome Digua, Mieraf, and Zimare/Mewasiet.",
    enrolledStudents: 2850,
  },
  {
    id: "qene",
    slug: "qene",
    title: "Qene (ቅኔ ቤት)",
    duration: "2 years",
    rating: "5.0",
    image: "/assets/image-8.png",
    description: "Classical Ge'ez poetic compositions, wax-and-gold allegorical verse, and syntax mastery.",
    enrolledStudents: 1890,
  },
  {
    id: "scriptural-studies",
    slug: "scriptural-studies",
    title: "Scriptural Studies (መጽሐፍ ቤት)",
    duration: "2 years",
    rating: "5.0",
    image: "/assets/image-9.png",
    description: "Deep verse-by-verse patristic exegesis of Old and New Testaments and monastic manuscripts.",
    enrolledStudents: 3100,
  },
];

export const DEFAULT_PROGRAM_DETAIL: ProgramDetail = {
  id: "mariology",
  slug: "mariology",
  title: "Mariology (ነገረ ማርያም)",
  duration: "4 hours",
  rating: "5.0",
  reviewsCount: 200,
  enrolledStudents: 30000,
  instructor: "Betremaryam abebaw",
  price: 700,
  currency: "Birr",
  image: "/assets/image-1.png",
  overview:
    "This introductory course provides a comprehensive exploration of Mariology, focusing on the life and significance of Mary in various religious contexts. Through engaging discussions, historical insights, and practical applications, you will gain a deeper understanding of Marian doctrines and their impact on faith and spirituality.",
  modules: [
    {
      id: "m1",
      title: "Module 1: The Life of Mary",
      topics: [
        "Early life and family background",
        "Key events in Mary's life",
        "Mary in the New Testament",
        "Theological significance of Mary in Christianity",
      ],
    },
    {
      id: "m2",
      title: "Module 2: Marian Devotions and Practices",
      topics: ["Intercession and prayers", "Wudase Mariam chanting", "Feasts and commemorations"],
    },
    {
      id: "m3",
      title: "Module 3: Mary in Different Cultures",
      topics: ["Ethiopian Orthodox traditions", "Eastern Christian perspectives", "Universal veneration"],
    },
    {
      id: "m4",
      title: "Module 4: Theological Perspectives on Mary",
      topics: ["Theotokos dogma", "Patristic teachings", "Typology in the Old Testament"],
    },
    {
      id: "m5",
      title: "Module 5: Mary in Art and Literature",
      topics: ["Iconography conventions", "Marian hymnals and poetry", "Manuscript illuminations"],
    },
    {
      id: "m6",
      title: "Module 6: Contemporary Issues in Mariology",
      topics: ["Modern theological dialogues", "Spiritual devotion in daily life", "Summary and final evaluation"],
    },
  ],
  review: {
    quote:
      "An enlightening course that beautifully intertwines theology and personal reflection. The lessons on Mary's life and her role in various cultures were particularly impactful, enhancing my understanding of her significance in faith.",
    author: "Dawit tesfaye",
    role: "Theology Student",
    rating: 5,
  },
  info: {
    duration: "4 hours",
    lessons: "20 Lessons",
    level: "Beginner to Intermediate",
    language: "Amharic",
    certificate: "Included",
    lastUpdated: "May 10, 2025",
  },
};
