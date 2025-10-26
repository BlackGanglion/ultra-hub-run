export interface Runner {
  id: string;
  name: string;
  'name:zh'?: string;
  'name:zh-TW'?: string;
  'name:en'?: string;
  'name:es'?: string;
  'name:pt'?: string;
  'name:fr'?: string;
  'name:de'?: string;
  'name:ja'?: string;
  'name:ko'?: string;
  'name:ru'?: string;
  gender: 'Men' | 'Women';
  nationality: string;
  itra_url: string;
  utmb_url: string;
  strava_url: string | null;
  x_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  tiktok_url: string | null;
  wikipedia_url: string | null;
  linkedin_url: string | null;
  substack_url: string | null;
  website_url: string | null;
  xiaohongshu_url: string | null;
  weibo_url: string | null;
  promo_ids: string[];
  postcard_ids: string[];
  sponsors: string[];
}

export type GroupByType = 'alphabet' | 'country' | 'sponsor';

export interface GroupedRunners {
  [key: string]: Runner[];
}
