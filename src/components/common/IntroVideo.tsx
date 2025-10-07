import { INTRO_VIDEO } from "config";
import { FC, useEffect, useRef, useState } from "react";
import { CircularText } from "./LocationMap";
import { useInView } from "framer-motion";

const PlayIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <mask
      id="mask0_7_25"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="24"
      height="24"
    >
      <rect width="24" height="24" fill="#D9D9D9" />
    </mask>
    <g mask="url(#mask0_7_25)">
      <path d="M8 19V5L19 12L8 19Z" fill="#ED1C24" />
    </g>
  </svg>
);

const PauseIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <mask
      id="mask0_7_19"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="24"
      height="24"
    >
      <rect width="24" height="24" fill="#D9D9D9" />
    </mask>
    <g mask="url(#mask0_7_19)">
      <path d="M14 19V5H18V19H14ZM6 19V5H10V19H6Z" fill="#ED1C24" />
    </g>
  </svg>
);

const MutedIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <mask
      id="mask0_7_37"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="24"
      height="24"
    >
      <rect width="24" height="24" fill="#D9D9D9" />
    </mask>
    <g mask="url(#mask0_7_37)">
      <path
        d="M19.8 22.6L16.775 19.575C16.3583 19.8417 15.9167 20.0708 15.45 20.2625C14.9833 20.4542 14.5 20.6083 14 20.725V18.675C14.2333 18.5917 14.4625 18.5083 14.6875 18.425C14.9125 18.3417 15.125 18.2417 15.325 18.125L12 14.8V20L6.99999 15H2.99999V9H6.19999L1.39999 4.2L2.79999 2.8L21.2 21.2L19.8 22.6ZM19.6 16.8L18.15 15.35C18.4333 14.8333 18.6458 14.2917 18.7875 13.725C18.9292 13.1583 19 12.575 19 11.975C19 10.4083 18.5417 9.00834 17.625 7.775C16.7083 6.54167 15.5 5.70834 14 5.275V3.225C16.0667 3.69167 17.75 4.7375 19.05 6.3625C20.35 7.9875 21 9.85834 21 11.975C21 12.8583 20.8792 13.7083 20.6375 14.525C20.3958 15.3417 20.05 16.1 19.6 16.8ZM16.25 13.45L14 11.2V7.95C14.7833 8.31667 15.3958 8.86667 15.8375 9.6C16.2792 10.3333 16.5 11.1333 16.5 12C16.5 12.25 16.4792 12.4958 16.4375 12.7375C16.3958 12.9792 16.3333 13.2167 16.25 13.45ZM12 9.2L9.39999 6.6L12 4V9.2Z"
        fill="#ED1C24"
      />
    </g>
  </svg>
);

const VolumeIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <mask
      id="mask0_7_43"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="24"
      height="24"
    >
      <rect width="24" height="24" fill="#D9D9D9" />
    </mask>
    <g mask="url(#mask0_7_43)">
      <path
        d="M14 20.725V18.675C15.5 18.2417 16.7083 17.4083 17.625 16.175C18.5417 14.9417 19 13.5417 19 11.975C19 10.4083 18.5417 9.00834 17.625 7.77501C16.7083 6.54167 15.5 5.70834 14 5.27501V3.22501C16.0667 3.69167 17.75 4.73751 19.05 6.36251C20.35 7.98751 21 9.85834 21 11.975C21 14.0917 20.35 15.9625 19.05 17.5875C17.75 19.2125 16.0667 20.2583 14 20.725ZM3 15V9.00001H7L12 4.00001V20L7 15H3ZM14 16V7.95001C14.7833 8.31667 15.3958 8.86667 15.8375 9.60001C16.2792 10.3333 16.5 11.1333 16.5 12C16.5 12.85 16.2792 13.6375 15.8375 14.3625C15.3958 15.0875 14.7833 15.6333 14 16Z"
        fill="#ED1C24"
      />
    </g>
  </svg>
);

const Player: FC<{ opened: boolean; close: () => void }> = ({
  close,
  opened,
}) => {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const play = () => {
    if (!video.current) return;
    try {
      video.current.play();
      setPlaying(true);
    } catch (error) {
      setError(true);
      setPlaying(false);
    }
  };

  const pause = () => {
    if (!video.current) return;
    video.current.pause();
    setPlaying(false);
  };

  const unmute = () => {
    if (!video.current) return;
    video.current.volume = 1;
    setMuted(false);
  };

  const mute = () => {
    if (!video.current) return;
    video.current.volume = 0;
    setMuted(true);
  };

  const reset = () => {
    if (!video.current) return;
    video.current.currentTime = 0;
  };

  useEffect(() => {
    if (opened) {
      play();
      unmute();
    } else {
      pause();
      reset();
    }
  }, [opened]);

  return (
    <div
      className={`${
        opened ? "" : "invisible opacity-0"
      } fixed left-0 top-0 z-[9999999999] w-full h-full bg-white bg-opacity-90 backdrop-blur-sm page-padding py-[20px] flex flex-col transition-all duration-500`}
    >
      <div className="flex justify-end">
        <button onClick={close} className="active:scale-95">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <mask
              id="mask0_6_7"
              style={{ maskType: "alpha" }}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="24"
              height="24"
            >
              <rect width="24" height="24" fill="#D9D9D9" />
            </mask>
            <g mask="url(#mask0_6_7)">
              <path
                d="M6.4 19L5 17.6L10.6 12L5 6.4L6.4 5L12 10.6L17.6 5L19 6.4L13.4 12L19 17.6L17.6 19L12 13.4L6.4 19Z"
                fill="black"
              />
            </g>
          </svg>
        </button>
      </div>
      <div className="h-[calc(100%-44px)] mt-auto">
        <video
          onLoadStart={() => setLoading(true)}
          onLoadedData={() => setLoading(false)}
          onError={() => setError(true)}
          onEnded={() => setPlaying(false)}
          ref={video}
          playsInline
          className="w-full h-[calc(100%-60px)] object-contain bg-black object-center rounded-[24px]"
        >
          <source src={INTRO_VIDEO} type="video/mp4" />
        </video>
        <div className="flex items-center justify-center space-x-[20px] font-medium p-[20px]">
          {loading ? (
            <span className="text-blue text-center">Loading...</span>
          ) : (
            ""
          )}
          {error ? (
            <span className="text-red text-center">
              Oops! Error occured while loading this video. Close this popup and
              try again.
            </span>
          ) : (
            ""
          )}
          {!loading && !error ? (
            <>
              <button
                title={playing ? "Pause" : "Play"}
                onClick={() => (playing ? pause() : play())}
              >
                {playing ? <PauseIcon /> : <PlayIcon />}
              </button>
              <button
                title={muted ? "Unmute" : "Mute"}
                onClick={() => (muted ? unmute() : mute())}
              >
                {!muted ? <VolumeIcon /> : <MutedIcon />}
              </button>
            </>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export const IntroVideo: FC<{ className?: string }> = ({ className }) => {
  const [showing, setShowing] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const videoPlaying = useInView(video);
  useEffect(() => {
    if (!video.current) return;
    if (videoPlaying) {
      video.current.play();
    } else {
      video.current.pause();
    }
  }, [videoPlaying]);
  return (
    <>
      <section className={`${className || ""} relative`}>
        <CircularText className="bottom-[-90px] md:bottom-[-100px] left-[-60px] md:left-0" />
        <button
          onClick={() => setShowing(true)}
          className="relative w-full h-[206px] md:h-[556px] overflow-hidden group"
        >
          <div className="w-full h-full relative rounded-[24px] overflow-hidden">
            <video
              muted
              ref={video}
              playsInline
              poster="/intro-poster.png"
              className="object-cover w-full h-full object-center rounded-[24px] bg-gray-F0F0F0"
            >
              <source src={INTRO_VIDEO} type="video/mp4" />
            </video>
          </div>
          <svg
            width="725"
            height="648"
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 group-active:scale-95 w-full h-[120%] group-hover:fill-red transition-all duration-300 fill-white"
            viewBox="0 0 725 648"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M309.89 627.055C239.663 568.664 144.993 385.863 35.1681 96.5829C15.1016 43.734 -0.319297 0.5 0.890576 0.5C2.10045 0.5 19.4263 31.6241 39.3792 69.6595C140.026 261.468 230.78 382.802 301.708 420.366C336.447 438.76 386.392 438.645 422.107 420.089C488.215 385.735 562.205 294.635 662.625 123.958C695.692 67.7581 723.566 22.6024 724.569 23.6071C728.519 27.592 635.158 245.67 588.221 342.097C533.743 454.018 480.502 543.541 437.835 594.94C390.022 652.549 352.021 662.09 309.89 627.055ZM363.253 380.5C412.061 380.5 451.627 340.653 451.627 291.5C451.627 242.347 412.061 202.5 363.253 202.5C314.446 202.5 274.88 242.347 274.88 291.5C274.88 340.653 314.446 380.5 363.253 380.5Z"
              fillOpacity="0.8"
            />
          </svg>
          <svg
            width="51"
            height="60"
            className="absolute left-1/2 -translate-x-[40%] top-[40%] w-[23px] h-[23px] md:w-[60px] md:h-[60px] group-hover:fill-white transition-all duration-500 fill-red"
            viewBox="0 0 51 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M50.0142 30L0.118032 59.0118L0.118034 0.988147L50.0142 30Z" />
          </svg>
        </button>
      </section>
      <Player close={() => setShowing(false)} opened={showing} />
    </>
  );
};
