import { useEffect, useRef, useState } from 'react';
import { useLanguage } from 'i18n';
import {
  AudioFilePicker,
  AudioPlayerPanel,
  PlayerControls,
  PlayerEyebrow,
  PlayerHeader,
  PlayerRange,
  PlayerStatus,
  PlayerTime,
  PlayerTimeline,
  PlayerTrackInfo,
  PlayerTrackName,
  PlayerTrackNote,
  PlayerTransport,
  PlayerVolume,
  VinylRecord,
} from './Calculator.styled';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

function CalculatorPlayer() {
  const { t } = useLanguage();
  const audioRef = useRef(null);
  const objectUrlsRef = useRef([]);
  const playAfterLoadRef = useRef(false);
  const [tracks, setTracks] = useState([]);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [playerError, setPlayerError] = useState('');
  const currentTrack = tracks[trackIndex];

  // Revoke temporary local-file URLs when tracks change or the player unmounts.
  useEffect(
    () => () => {
      objectUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
    },
    []
  );

  const handleFilesSelected = event => {
    const files = Array.from(event.target.files || []);
    if (!files.length) {
      return;
    }

    const invalidFile = files.find(file => file.type && !file.type.startsWith('audio/'));
    if (invalidFile) {
      setPlayerError(t('player.audioOnly'));
      event.target.value = '';
      return;
    }

    audioRef.current?.pause();
    objectUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
    const nextTracks = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));

    objectUrlsRef.current = nextTracks.map(track => track.url);
    playAfterLoadRef.current = false;
    setTracks(nextTracks);
    setTrackIndex(0);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setPlayerError('');
    event.target.value = '';
  };

  const handlePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) {
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setPlayerError('');
      } catch (error) {
        setPlayerError(t('player.playError', { message: error.message }));
      }
      return;
    }

    audio.pause();
  };

  const changeTrack = index => {
    if (!tracks.length) {
      return;
    }

    playAfterLoadRef.current = isPlaying;
    audioRef.current?.pause();
    setTrackIndex((index + tracks.length) % tracks.length);
    setCurrentTime(0);
    setDuration(0);
  };

  const handleLoadedMetadata = event => {
    const audio = event.currentTarget;
    setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    audio.volume = volume;

    if (playAfterLoadRef.current) {
      playAfterLoadRef.current = false;
      audio.play().catch(error => {
        setPlayerError(t('player.playError', { message: error.message }));
      });
    }
  };

  const handleTrackEnded = () => {
    if (tracks.length > 1) {
      changeTrack(trackIndex + 1);
    } else {
      setIsPlaying(false);
    }
  };

  const handleSeek = event => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = Number(event.target.value);
      setCurrentTime(audio.currentTime);
    }
  };

  const handleVolumeChange = event => {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);
    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }
  };

  return (
    <AudioPlayerPanel aria-label={t('player.ariaLabel')}>
      <PlayerHeader>
        <VinylRecord $playing={isPlaying} aria-hidden="true" />
        <PlayerTrackInfo>
          <PlayerEyebrow>{t('player.eyebrow')}</PlayerEyebrow>
          <PlayerTrackName title={currentTrack?.name}>
            {currentTrack?.name || t('player.chooseTracks')}
          </PlayerTrackName>
          <PlayerTrackNote>
            {currentTrack
              ? t('player.trackCount', {
                  current: trackIndex + 1,
                  total: tracks.length,
                })
              : t('player.localOnly')}
          </PlayerTrackNote>
        </PlayerTrackInfo>
      </PlayerHeader>

      {/* Keep the native audio element hidden; custom controls below operate it. */}
      <audio
        key={currentTrack?.url || 'empty-audio-player'}
        ref={audioRef}
        src={currentTrack?.url}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={event => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleTrackEnded}
        hidden
      />

      <PlayerTimeline>
        <PlayerTime>{formatTime(currentTime)}</PlayerTime>
        <PlayerRange
          type="range"
          min="0"
          max={duration || 1}
          step="0.1"
          value={Math.min(currentTime, duration || 1)}
          disabled={!currentTrack || !duration}
          aria-label={t('player.seek')}
          onChange={handleSeek}
        />
        <PlayerTime>{formatTime(duration)}</PlayerTime>
      </PlayerTimeline>

      <PlayerControls>
        <div>
          <PlayerTransport
            type="button"
            disabled={tracks.length < 2}
            aria-label={t('player.previous')}
            onClick={() => changeTrack(trackIndex - 1)}
          >
            {t('player.prevShort')}
          </PlayerTransport>{' '}
          <PlayerTransport
            type="button"
            $primary
            disabled={!currentTrack}
            aria-label={t(isPlaying ? 'player.pause' : 'player.play')}
            onClick={handlePlayPause}
          >
            {t(isPlaying ? 'player.pauseShort' : 'player.playShort')}
          </PlayerTransport>{' '}
          <PlayerTransport
            type="button"
            disabled={tracks.length < 2}
            aria-label={t('player.next')}
            onClick={() => changeTrack(trackIndex + 1)}
          >
            {t('player.nextShort')}
          </PlayerTransport>
        </div>
        <PlayerVolume>
          {t('player.volumeShort')}
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            aria-label={t('player.volume')}
            onChange={handleVolumeChange}
          />
        </PlayerVolume>
        <AudioFilePicker>
          {t('player.addAudio')}
          <input type="file" accept="audio/*" multiple onChange={handleFilesSelected} />
        </AudioFilePicker>
      </PlayerControls>

      {playerError && <PlayerStatus role="alert">{playerError}</PlayerStatus>}
    </AudioPlayerPanel>
  );
}

export default CalculatorPlayer;
