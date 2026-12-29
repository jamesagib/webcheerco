import { TESTIMONIAL_VIDEO_URL } from "./config";

export function TestimonialSlot() {
  if (!TESTIMONIAL_VIDEO_URL) return null;

  const isFile = /\.(mp4|webm|ogg)(\?|$)/i.test(TESTIMONIAL_VIDEO_URL);

  return (
    <section className="ai-section" id="story" aria-labelledby="story-title">
      <div className="wrap">
        <div className="ai-section-head">
          <h2 id="story-title">Client story</h2>
        </div>
        <div className="ai-story">
          {isFile ? (
            <video
              className="ai-story-media"
              src={TESTIMONIAL_VIDEO_URL}
              controls
              playsInline
              preload="metadata"
            />
          ) : (
            <iframe
              className="ai-story-media"
              src={TESTIMONIAL_VIDEO_URL}
              title="Client story"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </section>
  );
}
