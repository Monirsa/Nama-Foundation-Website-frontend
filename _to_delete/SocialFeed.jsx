"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faLinkedinIn,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

// Edit these to change which accounts the section shows.
const SOCIAL = {
  facebook: "https://www.facebook.com/namafoundation.org",
  linkedin: "https://www.linkedin.com/company/namafoundation",
  youtube: "https://www.youtube.com/channel/UC9u-61zhZXdfwBd4W2TXkrg",
};

const facebookPluginSrc = (width) =>
  `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
    SOCIAL.facebook
  )}&tabs=timeline&width=${width}&height=620&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

export function SocialFeed() {
  const [videos, setVideos] = useState([]);
  const [videosLoading, setVideosLoading] = useState(true);
  const [fbWidth, setFbWidth] = useState(500);

  useEffect(() => {
    fetch("/api/youtube-feed?limit=3")
      .then((r) => r.json())
      .then((d) => setVideos(d?.videos || []))
      .catch(() => setVideos([]))
      .finally(() => setVideosLoading(false));
  }, []);

  // The Facebook widget only accepts widths from 180 to 500px.
  useEffect(() => {
    const update = () => {
      const el = document.getElementById("nama-fb-wrap");
      if (el) setFbWidth(Math.max(180, Math.min(500, el.clientWidth)));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section className="nama-social-section">
      <style jsx>{`
        .nama-social-section {
          background: linear-gradient(180deg, #fafafa 0%, #ffffff 100%);
          padding: clamp(70px, 7vw, 120px) 0;
        }
        .nama-social-header {
          text-align: center;
          margin-bottom: clamp(35px, 4vw, 60px);
        }
        .nama-social-subtitle {
          display: inline-block;
          padding: 9px 18px;
          border-radius: 999px;
          background: rgba(221, 186, 58, 0.13);
          color: #121235;
          font-weight: 800;
          font-size: 14px;
          margin-bottom: 16px;
          font-family: var(--font-quicksand);
        }
        .nama-social-title {
          font-family: var(--font-quicksand);
          font-size: clamp(34px, 3.16vw, 60px);
          font-weight: 900;
          color: var(--ul-black);
          margin-bottom: 16px;
        }
        .nama-social-line {
          width: clamp(110px, 9vw, 170px);
          height: 6px;
          background: linear-gradient(90deg, #ddba3a, #faa019);
          border-radius: 999px;
          margin: 0 auto;
        }
        .nama-social-grid {
          display: grid;
          grid-template-columns: minmax(0, 500px) minmax(0, 1fr);
          gap: 30px;
          align-items: start;
        }
        @media (max-width: 991px) {
          .nama-social-grid {
            grid-template-columns: 1fr;
          }
        }
        .nama-social-card {
          background: #fff;
          border-radius: 24px;
          border: 1px solid rgba(221, 186, 58, 0.18);
          box-shadow: 0 18px 55px rgba(18, 18, 53, 0.1);
          padding: 22px;
        }
        .nama-social-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }
        .nama-social-card-head h3 {
          font-family: var(--font-quicksand);
          font-size: 20px;
          font-weight: 800;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .nama-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 17px;
        }
        .fb {
          background: #1877f2;
        }
        .yt {
          background: #ff0000;
        }
        .li {
          background: #0a66c2;
        }
        .nama-follow-btn {
          font-weight: 700;
          font-size: 14px;
          padding: 8px 16px;
          border-radius: 999px;
          background: var(--ul-primary);
          color: #121235;
          text-decoration: none;
          white-space: nowrap;
        }
        .nama-follow-btn:hover {
          background: var(--ul-secondary);
          color: #121235;
        }
        #nama-fb-wrap {
          width: 100%;
          overflow: hidden;
          border-radius: 14px;
        }
        .nama-right-col {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        .nama-videos {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        @media (max-width: 767px) {
          .nama-videos {
            grid-template-columns: 1fr;
          }
        }
        .nama-video {
          text-decoration: none;
          color: inherit;
          display: block;
        }
        .nama-video-thumb {
          position: relative;
          aspect-ratio: 16 / 9;
          border-radius: 14px;
          overflow: hidden;
          background: #eee;
        }
        .nama-video-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }
        .nama-video:hover .nama-video-thumb img {
          transform: scale(1.05);
        }
        .nama-video-title {
          font-weight: 700;
          font-size: 15px;
          line-height: 1.35;
          margin: 10px 0 4px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .nama-video-date {
          font-size: 13px;
          color: #777;
        }
        .nama-muted {
          color: #777;
          margin: 0;
        }
        .nama-li-text {
          margin: 0 0 4px;
          color: #444;
        }
      `}</style>

      <div className="ul-container">
        <div className="nama-social-header">
          <span className="nama-social-subtitle">Social Media</span>
          <h2 className="nama-social-title">Follow Our Journey</h2>
          <div className="nama-social-line" />
        </div>

        <div className="nama-social-grid">
          {/* Facebook: official Page widget, always shows the latest posts */}
          <div className="nama-social-card">
            <div className="nama-social-card-head">
              <h3>
                <span className="nama-icon fb">
                  <FontAwesomeIcon icon={faFacebookF} />
                </span>
                Facebook
              </h3>
              <a
                className="nama-follow-btn"
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow
              </a>
            </div>
            <div id="nama-fb-wrap">
              <iframe
                key={fbWidth}
                title="NAMA Foundation on Facebook"
                src={facebookPluginSrc(fbWidth)}
                width={fbWidth}
                height="620"
                style={{ border: "none", overflow: "hidden", display: "block" }}
                scrolling="no"
                frameBorder="0"
                allow="encrypted-media; clipboard-write; picture-in-picture; web-share"
                loading="lazy"
              />
            </div>
          </div>

          <div className="nama-right-col">
            {/* YouTube: latest uploads from the channel feed */}
            <div className="nama-social-card">
              <div className="nama-social-card-head">
                <h3>
                  <span className="nama-icon yt">
                    <FontAwesomeIcon icon={faYoutube} />
                  </span>
                  Latest Videos
                </h3>
                <a
                  className="nama-follow-btn"
                  href={SOCIAL.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Subscribe
                </a>
              </div>

              {videosLoading ? (
                <p className="nama-muted">Loading videos…</p>
              ) : videos.length === 0 ? (
                <p className="nama-muted">
                  Watch our latest videos on{" "}
                  <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer">
                    YouTube
                  </a>
                  .
                </p>
              ) : (
                <div className="nama-videos">
                  {videos.map((v) => (
                    <a
                      key={v.id}
                      className="nama-video"
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="nama-video-thumb">
                        <img src={v.thumbnail} alt={v.title} loading="lazy" />
                      </div>
                      <p className="nama-video-title">{v.title}</p>
                      <span className="nama-video-date">
                        {formatDate(v.published)}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* LinkedIn: no public feed embed, so a follow card */}
            <div className="nama-social-card">
              <div className="nama-social-card-head">
                <h3>
                  <span className="nama-icon li">
                    <FontAwesomeIcon icon={faLinkedinIn} />
                  </span>
                  LinkedIn
                </h3>
                <a
                  className="nama-follow-btn"
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow
                </a>
              </div>
              <p className="nama-li-text">
                Read our latest news, partnerships and opportunities on
                LinkedIn.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
