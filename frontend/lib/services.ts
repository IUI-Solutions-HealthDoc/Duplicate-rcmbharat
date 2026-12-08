
export type ExpertiseItem = {
  title: string;
  desc: string;
};

export type Faq = {
  q: string;
  a: string;
};

export type Service = {
  slug: string;
  title: string;
  teaser: string;
  bannerHeadline: string;
  bannerSubheadline: string;
  whatIsItHeading: string;
  whatIsIt: string;
  expertise: ExpertiseItem[];
  benefits: string[];
  image: string;
  faqs: Faq[];
  iconName: string;
};
