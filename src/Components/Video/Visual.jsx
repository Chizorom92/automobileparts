

import "./Visual.css";

const Visual = () => {
  return (
    <section className="visual-section">
      <h2 className="visual-heading">
        Rel-Tiger <span>Oil</span>
      </h2>
      <video
        className="visual-video"
        src="images/oil-visual.mp4"
        autoPlay
        loop
        muted
        controls
        playsInline
      />
    </section>
  );
};

export default Visual;