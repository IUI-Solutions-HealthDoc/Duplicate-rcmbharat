export type BlogSection = {
  heading?: string;
  paragraphs?: string[];
  points?: string[];
};

export type Blog = {
  slug: string;
  number: string;
  title: string;
  excerpt: string;

  // UI metadata
  category: string;
  tags: string[];
  readTime: string;
  date?: string;
  createdBy?: string;
  editedBy?: string;

  // Replace these paths later with your actual images
  image?: string;

  sections: BlogSection[];
};
