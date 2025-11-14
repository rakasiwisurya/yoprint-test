import type { TResponseList } from "./global";

export type TAnime = {
  mal_id: number;
  url: string | null;
  images: {
    jpg: {
      image_url: string | null;
      small_image_url: string | null;
      large_image_url: string | null;
    };
    webp: {
      image_url: string | null;
      small_image_url: string | null;
      large_image_url: string | null;
    };
  };
  trailer: {
    youtube_id: any;
    url: any;
    embed_url: string | null;
    images: {
      image_url: any;
      small_image_url: any;
      medium_image_url: any;
      large_image_url: any;
      maximum_image_url: any;
    };
  };
  approved: boolean;
  titles: {
    type: string | null;
    title: string | null;
  }[];
  title: string | null;
  title_english: string | null;
  title_japanese: string | null;
  title_synonyms: string[];
  type: string | null;
  source: string | null;
  episodes: number;
  status: string | null;
  airing: boolean;
  aired: {
    from: string | null;
    to: string | null;
    prop: {
      from: {
        day: number;
        month: number;
        year: number;
      };
      to: {
        day: any;
        month: any;
        year: any;
      };
    };
    string: string | null;
  };
  duration: string | null;
  rating: string | null;
  score: number;
  scored_by: number;
  rank: number;
  popularity: number;
  members: number;
  favorites: number;
  synopsis: string | null;
  background: string | null;
  season: any;
  year: any;
  broadcast: {
    day: any;
    time: any;
    timezone: any;
    string: any;
  };
  producers: any[];
  licensors: any[];
  studios: {
    mal_id: number;
    type: string | null;
    name: string | null;
    url: string | null;
  }[];
  genres: {
    mal_id: 1;
    type: string | null;
    name: string | null;
    url: string | null;
  }[];
  explicit_genres: any[];
  themes: {
    mal_id: number;
    type: string | null;
    name: string | null;
    url: string | null;
  }[];
  demographics: {
    mal_id: number;
    type: string | null;
    name: string | null;
    url: string | null;
  }[];
};

export type TAnimeState = {
  animes: TResponseList<TAnime>;
  isAnimesLoading: boolean;
  animesSuccess: any;
  animesError: any;

  anime: TAnime | null;
  isAnimeLoading: boolean;
  animeSuccess: any;
  animeError: any;
};
