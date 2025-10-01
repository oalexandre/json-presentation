export interface Presentation {
  title: string;
  author: string;
  authorPosition?: string;
  name?: string;           // Nome da apresentação para o menu
  date?: string;           // Data da apresentação
  location?: string;       // Local onde foi apresentada
}

export interface Badge {
  text: string;
  class: string;
}

export interface YearRange {
  start: string;
  end: string;
}

export interface InsightBox {
  title: string;
  items?: string[];
  text?: string;
}

export interface Modal {
  icon: string;
  title: string;
  description?: string;
  bullets?: string[];
  image?: string;
  imageCaption?: string;
  badge: string;
}

export interface Contacts {
  email?: string;
  github?: string;
}

export interface BaseSlide {
  type: 'cover' | 'content' | 'tools-summary' | 'closing' | 'qna';
}

export interface CoverSlide extends BaseSlide {
  type: 'cover';
  title: string;
  subtitle: string;
  hook: string;
  author: string;
}

export interface ContentSlide extends BaseSlide {
  type: 'content';
  year?: string;
  yearRange?: YearRange;
  title: string;
  subtitle: string;
  backgroundImage?: string;
  bullets?: string[];
  text?: string;
  hook?: string;
  badges?: Badge[];
  insightBox?: InsightBox;
  modal?: Modal;
}

export interface ToolsSummarySlide extends BaseSlide {
  type: 'tools-summary';
  year: string;
  title: string;
  subtitle: string;
  backgroundImage?: string;
  hook?: string;
  tools: Badge[];
  modal?: Modal;
}

export interface ClosingSlide extends BaseSlide {
  type: 'closing';
  title: string;
  subtitle: string;
  bullets?: string[];
  hook?: string;
}

export interface QnASlide extends BaseSlide {
  type: 'qna';
  title: string;
  subtitle: string;
  icon: string;
  bullets?: string[];
  contacts?: Contacts;
}

export type Slide = CoverSlide | ContentSlide | ToolsSummarySlide | ClosingSlide | QnASlide;

export interface SlidesData {
  presentation: Presentation;
  slides: Slide[];
}
