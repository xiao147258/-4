export enum Language {
  ZH = 'ZH',
  EN = 'EN'
}

export interface ContentText {
  label: string;
  title: string;
  subtitle: string;
  contactLabel: string;
  copySuccess: string;
  footer: string;
}

export interface SiteContent {
  [Language.ZH]: ContentText;
  [Language.EN]: ContentText;
}