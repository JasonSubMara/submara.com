import source from './source/content.json';
import generated from './generated/en.json';

export type SiteContent = typeof source;

export const contentZh: SiteContent = source;
export const contentEn = generated as SiteContent;
