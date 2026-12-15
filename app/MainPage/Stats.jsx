"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { apiClient } from "@/lib/api-client";
import {
  DEFAULT_COUNTERS,
  counterIcon,
  formatCount,
  groupCounters,
} from "@/lib/counters";

export default function Stats() {
  // Numbers come from Admin -> Counters. The defaults show until they load,
  // and stay if the API cannot be reached.
  const [counters, setCounters] = useState(DEFAULT_COUNTERS);
  const [dashboardEnabled, setDashboardEnabled] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [view, setView] = useState("highlights");
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    let alive = true;
    apiClient
      .get("/counters")
      .then((res) => {
        const data = res?.data;
        if (!alive || !data) return;
        if (Array.isArray(data.counters) && data.counters.length > 0) {
          setCounters(data.counters);
        }
        setDashboardEnabled(Boolean(data.dashboard_enabled));
        setUpdatedAt(data.updated_at || null);
      })
      .catch(() => {
        /* keep the default numbers */
      });
    return () => {
      alive = false;
    };
  }, []);

  // Let the bars grow in after switching to the dashboard.
  useEffect(() => {
    if (view !== "dashboard") return;
    setAnimate(false);
    const t = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(t);
  }, [view]);

  const showDashboard = dashboardEnabled && view === "dashboard";

  return (
    <>
      <style jsx>{`
        .stats-section,
        .stats-section::before,
        .stats-section::after,
        .stats-section .ul-stats-wrapper,
        .stats-section .ul-stats-wrapper::before,
        .stats-section .ul-stats-wrapper::after {
          background-image: none !important;
        }

        .stats-section {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.03) 0%,
            rgba(255, 255, 255, 0.08) 100%
          ) !important;
        }

        .stats-section .ul-stats-wrapper {
          position: relative;
          z-index: 2;
        }

        .stats-section .ul-section-title {
          transition: color 0.3s ease;
        }

        .stats-section .ul-section-title:hover {
          color: var(--ul-primary);
        }

        .stats-section .ul-banner-descr {
          max-width: 850px;
          margin: 0 auto clamp(35px, 4vw, 60px);
          color: #5f5f6b !important;
          line-height: 1.8;
        }

        .stats-card {
          height: 100%;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(8px);
          border-radius: 24px;
          padding: clamp(26px, 2.2vw, 38px) 20px;
          border: 1px solid rgba(221, 186, 58, 0.16);
          box-shadow: 0 16px 45px rgba(18, 18, 53, 0.08);
          transition: 0.35s ease;
        }

        .stats-card:hover {
          transform: translateY(-8px);
          border-color: #ddba3a;
          box-shadow: 0 26px 70px rgba(18, 18, 53, 0.13);
        }

        .stats-icon {
          color: #ddba3a;
          margin-bottom: 15px;
        }

        .stats-number {
          display: block;
          color: #121235;
          font-size: clamp(28px, 2.4vw, 44px);
          font-weight: 900;
          line-height: 1.15;
          font-family: var(--font-quicksand);
          margin-bottom: 8px;
        }

        .stats-label {
          display: block;
          color: #5f5f6b;
          font-size: clamp(14px, 0.95vw, 17px);
          font-weight: 700;
          line-height: 1.4;
        }

        .stats-switch {
          display: inline-flex;
          background: #f5f3ec;
          border-radius: 999px;
          padding: 5px;
          margin: 0 auto 34px;
          gap: 4px;
        }
        .stats-switch button {
          border: 0;
          background: transparent;
          padding: 9px 22px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 15px;
          color: #5f5f6b;
          cursor: pointer;
          transition: 0.25s ease;
        }
        .stats-switch button.active {
          background: #ddba3a;
          color: #121235;
          box-shadow: 0 6px 18px rgba(221, 186, 58, 0.35);
        }
        .stats-dashboard {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
          text-align: left;
        }
        .stats-panel {
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(221, 186, 58, 0.2);
          border-radius: 24px;
          padding: 26px 28px;
          box-shadow: 0 16px 45px rgba(18, 18, 53, 0.08);
        }
        .stats-panel h3 {
          font-size: 20px;
          font-weight: 800;
          color: #121235;
          margin: 0 0 18px;
        }
        .stats-row {
          display: grid;
          grid-template-columns: 34px 1fr auto;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .stats-row-label {
          font-weight: 700;
          color: #3d3d4a;
          font-size: 15px;
          margin-bottom: 6px;
        }
        .stats-track {
          height: 10px;
          background: #f2efe4;
          border-radius: 999px;
          overflow: hidden;
        }
        .stats-fill {
          height: 100%;
          background: linear-gradient(90deg, #ddba3a, #f0d36b);
          border-radius: 999px;
          transition: width 1s ease;
        }
        .stats-row-value {
          font-family: var(--font-quicksand);
          font-weight: 900;
          font-size: 20px;
          color: #121235;
          white-space: nowrap;
        }
        .stats-updated {
          margin-top: 18px;
          text-align: center;
          color: #8a8a96;
          font-size: 14px;
        }
      `}</style>

      <div className="ul-stats ul-section-spacing stats-section">
        <div className="ul-container">
          <div className="ul-stats-wrapper wow animate__fadeInUp">
            <div className="ul-section-heading-center align-items-center wow animate__fadeInUp">
              <div className="center">
                <h2 className="ul-section-title">The Number That Counts</h2>

                <p className="ul-banner-descr">
                  NAMA Foundation is a dedicated nonprofit organization
                  established to provide support and assistance to individuals
                  and communities in need. Our mission is to offer a lifeline
                  through educational programs and community development
                  projects.
                </p>
              </div>
            </div>

            {dashboardEnabled && (
              <div className="text-center">
                <div className="stats-switch" role="tablist" aria-label="How to show the numbers">
                  <button
                    role="tab"
                    aria-selected={view === "highlights"}
                    className={view === "highlights" ? "active" : ""}
                    onClick={() => setView("highlights")}
                  >
                    Highlights
                  </button>
                  <button
                    role="tab"
                    aria-selected={view === "dashboard"}
                    className={view === "dashboard" ? "active" : ""}
                    onClick={() => setView("dashboard")}
                  >
                    Dashboard
                  </button>
                </div>
              </div>
            )}

            {showDashboard ? (
              <>
                <div className="stats-dashboard">
                  {groupCounters(counters).map((group) => {
                    const max = Math.max(...group.items.map((c) => Number(c.value) || 0), 1);
                    return (
                      <div className="stats-panel" key={group.name}>
                        <h3>{group.name}</h3>
                        {group.items.map((item) => (
                          <div className="stats-row" key={item.id ?? item.label}>
                            <FontAwesomeIcon
                              icon={counterIcon(item.icon)}
                              style={{ color: "#ddba3a", fontSize: 24 }}
                            />
                            <div>
                              <div className="stats-row-label">{item.label}</div>
                              <div className="stats-track">
                                <div
                                  className="stats-fill"
                                  style={{
                                    width: animate
                                      ? `${Math.max(3, ((Number(item.value) || 0) / max) * 100)}%`
                                      : 0,
                                  }}
                                />
                              </div>
                            </div>
                            <span className="stats-row-value">
                              {formatCount(item.value)}
                              {item.suffix}
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
                {updatedAt && (
                  <p className="stats-updated">
                    Last updated{" "}
                    {new Date(updatedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                )}
              </>
            ) : (
              <div className="row g-4 row-cols-1 row-cols-md-4 justify-content-center">
                {counters.map((item) => (
                  <div className="col" key={item.id ?? item.label}>
                    <div className="ul-stats-item">
                      <FontAwesomeIcon
                        icon={counterIcon(item.icon)}
                        size="3x"
                        style={{
                          color: "#ddba3a",
                          marginBottom: "10px",
                        }}
                      />
                      <span className="number stats-number">
                        {formatCount(item.value)}
                        {item.suffix}
                      </span>
                      <span className="txt stats-label">{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
