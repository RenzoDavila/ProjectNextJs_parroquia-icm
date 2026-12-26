'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { DEFAULT_BACKGROUND_MUSIC_URL } from '@/lib/site-settings';

interface YouTubePlayer {
  destroy(): void;
  mute(): void;
  playVideo(): void;
  setVolume(volume: number): void;
  unMute(): void;
}

interface YouTubeIframeApi {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      playerVars: Record<string, number | string>;
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onAutoplayBlocked: () => void;
        onStateChange: (event: { data: number; target: YouTubePlayer }) => void;
        onError: (event: { data: number }) => void;
      };
    },
  ) => YouTubePlayer;
}

declare global {
  interface Window {
    YT?: YouTubeIframeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const DEFAULT_VOLUME = 35;
let youTubeApiPromise: Promise<YouTubeIframeApi> | null = null;

function getYouTubeVideoId(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, '');
    let videoId: string | null = null;

    if (hostname === 'youtu.be') {
      videoId = parsedUrl.pathname.split('/').filter(Boolean)[0] || null;
    } else if (
      hostname === 'youtube.com' ||
      hostname === 'm.youtube.com' ||
      hostname === 'youtube-nocookie.com'
    ) {
      videoId =
        parsedUrl.searchParams.get('v') ||
        parsedUrl.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1] ||
        null;
    }

    return videoId && /^[\w-]{11}$/.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
}

function loadYouTubeIframeApi(): Promise<YouTubeIframeApi> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (youTubeApiPromise) {
    return youTubeApiPromise;
  }

  youTubeApiPromise = new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => {
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('La API de YouTube se cargó sin inicializar el reproductor.'));
      }
    };

    let script = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );

    if (!script) {
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }

    script.addEventListener(
      'error',
      () => reject(new Error('No se pudo cargar la API de YouTube.')),
      { once: true },
    );
  });

  return youTubeApiPromise;
}

export default function MusicPlayer() {
  const [musicUrl, setMusicUrl] = useState(DEFAULT_BACKGROUND_MUSIC_URL);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [isMuted, setIsMuted] = useState(false);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const playerHostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const isMutedRef = useRef(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/site-settings', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`No se pudo cargar la configuración de música (${response.status})`);
        }

        const data = await response.json();
        if (data.success && typeof data.settings?.backgroundMusicUrl === 'string') {
          setMusicUrl(data.settings.backgroundMusicUrl);
        }
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') return;
        console.error('Error al cargar la música de fondo:', error);
      });

    return () => controller.abort();
  }, []);

  const videoId = getYouTubeVideoId(musicUrl);

  useEffect(() => {
    const host = playerHostRef.current;
    if (!videoId || !host) return;

    let cancelled = false;
    let player: YouTubePlayer | null = null;

    loadYouTubeIframeApi()
      .then((api) => {
        if (cancelled) return;
        setPlayerError(null);

        const mountPoint = document.createElement('div');
        host.replaceChildren(mountPoint);

        player = new api.Player(mountPoint, {
          videoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            enablejsapi: 1,
            fs: 0,
            loop: 1,
            origin: window.location.origin,
            playlist: videoId,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: ({ target }) => {
              if (cancelled) {
                target.destroy();
                return;
              }

              player = target;
              playerRef.current = target;
              target.setVolume(volumeRef.current);
              if (isMutedRef.current) target.mute();
              target.playVideo();
            },
            onAutoplayBlocked: () => {
              const readyPlayer = playerRef.current;
              if (cancelled || isMutedRef.current || !readyPlayer) return;

              isMutedRef.current = true;
              setIsMuted(true);
              readyPlayer.mute();
              readyPlayer.playVideo();
            },
            onStateChange: ({ data, target }) => {
              if (data === 0) target.playVideo();
            },
            onError: ({ data }) => {
              console.error(`El reproductor de YouTube informó el error ${data}.`);
              setPlayerError('No se pudo reproducir la música. Revisa la URL en el administrador.');
            },
          },
        });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        console.error('Error al iniciar la música de fondo:', error);
        setPlayerError('No se pudo cargar la música. Inténtalo nuevamente más tarde.');
      });

    return () => {
      cancelled = true;
      if (playerRef.current === player) playerRef.current = null;
      player?.destroy();
      host.replaceChildren();
    };
  }, [videoId]);

  const toggleMute = () => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const player = playerRef.current;
    if (!player) return;

    if (nextMuted) {
      player.mute();
    } else {
      if (volumeRef.current === 0) {
        volumeRef.current = DEFAULT_VOLUME;
        setVolume(DEFAULT_VOLUME);
      }
      player.setVolume(volumeRef.current);
      player.unMute();
      player.playVideo();
    }
  };

  const updateVolume = (event: ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.currentTarget.value);
    volumeRef.current = nextVolume;
    setVolume(nextVolume);

    const player = playerRef.current;
    if (nextVolume === 0) {
      isMutedRef.current = true;
      setIsMuted(true);
      player?.mute();
      return;
    }

    player?.setVolume(nextVolume);
    if (isMutedRef.current) {
      isMutedRef.current = false;
      setIsMuted(false);
      player?.unMute();
    }
  };

  if (!videoId) return null;

  return (
    <>
      <div
        ref={playerHostRef}
        className="fixed left-[-9999px] top-0 h-[200px] w-[200px] overflow-hidden"
        aria-hidden="true"
      />
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur-md">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Habilitar el audio de fondo' : 'Deshabilitar el audio de fondo'}
          aria-pressed={isMuted}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#002F57] p-0 text-white shadow-md transition hover:bg-[#06477c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002F57]"
        >
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
        <label className="flex items-center gap-2 pr-2">
          <span className="sr-only">Volumen de música</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={volume}
            onChange={updateVolume}
            aria-label="Volumen de música"
            aria-valuetext={`${volume}%`}
            className="w-20 accent-[#002F57] sm:w-24"
          />
          <span className="w-8 text-right text-xs font-medium text-slate-700">{volume}%</span>
        </label>
        {playerError && (
          <p
            role="alert"
            className="absolute bottom-full right-0 mb-2 w-72 rounded-lg bg-red-700 px-3 py-2 text-sm text-white shadow-lg"
          >
            {playerError}
          </p>
        )}
      </div>
    </>
  );
}
