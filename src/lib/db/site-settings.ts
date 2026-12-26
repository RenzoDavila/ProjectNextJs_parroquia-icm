import { query } from '@/lib/db/postgres';
import {
  DEFAULT_BACKGROUND_MUSIC_URL,
  DEFAULT_HOME_SLIDER_BACKGROUND_URL,
} from '@/lib/site-settings';

export type PublicSiteSettings = {
  backgroundMusicUrl: string;
  homeSliderBackgroundUrl: string;
};

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  const settings: PublicSiteSettings = {
    backgroundMusicUrl: DEFAULT_BACKGROUND_MUSIC_URL,
    homeSliderBackgroundUrl: DEFAULT_HOME_SLIDER_BACKGROUND_URL,
  };

  try {
    const result = await query(
      `SELECT config_key, config_value
       FROM site_config
       WHERE config_key IN ('background_music_url', 'home_slider_background_url')`
    );

    for (const row of result.rows as { config_key: string; config_value: string | null }[]) {
      if (row.config_key === 'background_music_url') {
        settings.backgroundMusicUrl = row.config_value || '';
      } else if (row.config_key === 'home_slider_background_url') {
        settings.homeSliderBackgroundUrl = row.config_value || '';
      }
    }
  } catch (error) {
    console.error('Error fetching public site settings:', error);
  }

  return settings;
}
