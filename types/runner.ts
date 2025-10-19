export interface Runner {
  id: string; // URL-friendly identifier like 'jim.walmsley'
  name: string;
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
  linkedin_url?: string | null;
  website_url: string | null;
  weibo_url: string | null;
  vedio_urls: string[];
  postcard_urls: string[];
  sponsors: string[];
}

export type GroupByType = 'alphabet' | 'country' | 'sponsor';

export interface GroupedRunners {
  [key: string]: Runner[];
}
