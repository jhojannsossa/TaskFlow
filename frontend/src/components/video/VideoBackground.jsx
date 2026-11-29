import "./VideoBackground.css";

function VideoBackground({ variant = "auth" }) {
  return (
    <div
      className={`video-container video-container--${variant}`}
    >
      <video
        className="video-player"
        src="/videos/taskflow.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />
    </div>
  );
}

export default VideoBackground;