import { Language, SiteContent } from './types';

export const EMAIL = "3040600482@qq.com";

export const TEXT_CONTENT: SiteContent = {
  [Language.ZH]: {
    label: "维护通知",
    title: "网站建设中",
    subtitle: "请联系管理员",
    contactLabel: "联系方式",
    copySuccess: "已复制",
    footer: "© 2024 系统升级维护"
  },
  [Language.EN]: {
    label: "Maintenance Notice",
    title: "Under Construction",
    subtitle: "Please contact the administrator.",
    contactLabel: "Contact Support",
    copySuccess: "Copied!",
    footer: "© 2024 System Upgrade"
  }
};