"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import worldGeo from "../maps/world.json";

export default function WorldMapStyled() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const chart = echarts.init(ref.current);
    echarts.registerMap("world", worldGeo);

    const ACTIVE_COUNTRIES = ["Indonesia", "Kyrgyzstan", "Tanzania"];

    const option = {
      backgroundColor: "transparent",
      tooltip: {
        trigger: "item",
        backgroundColor: "#121235",
        borderColor: "#ddba3a",
        borderWidth: 1,
        textStyle: {
          color: "#ffffff",
          fontSize: 13,
          fontWeight: 700,
        },
        formatter: (p) => (ACTIVE_COUNTRIES.includes(p.name) ? p.name : ""),
      },
      geo: {
        map: "world",
        roam: false,
        left: 10,
        right: 10,
        top: 20,
        bottom: 20,
        label: {
          show: true,
          color: "#121235",
          fontWeight: 800,
          fontSize: 13,
          formatter: (params) =>
            ACTIVE_COUNTRIES.includes(params.name) ? params.name : "",
        },
        itemStyle: {
          areaColor: "#EAF3F8",
          borderColor: "#ffffff",
          borderWidth: 0.8,
        },
        emphasis: {
          disabled: false,
          itemStyle: {
            areaColor: "#ddba3a",
          },
          label: {
            color: "#121235",
            fontWeight: 900,
          },
        },
        regions: ACTIVE_COUNTRIES.map((name) => ({
          name,
          itemStyle: {
            areaColor: "#ddba3a",
            borderColor: "#ffffff",
            borderWidth: 1,
          },
          label: {
            color: "#121235",
            fontWeight: 900,
          },
        })),
      },
      series: [
        {
          type: "map",
          map: "world",
          geoIndex: 0,
          silent: false,
          itemStyle: {
            borderColor: "#ffffff",
            borderWidth: 0.8,
          },
        },
      ],
    };

    chart.setOption(option);

    const resizeObserver = new ResizeObserver(() => chart.resize());
    resizeObserver.observe(ref.current);

    const onResize = () => chart.resize();
    window.addEventListener("resize", onResize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      chart.dispose();
    };
  }, []);

  return (
    <section className="world-presence-section ul-section-spacing">
      <style jsx>{`
        .world-presence-section {
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
        }

        .world-presence-card {
          position: relative;
          overflow: hidden;
          border-radius: 34px;
          padding: clamp(30px, 4vw, 70px);
          background: #ffffff;
          border: 1px solid rgba(221, 186, 58, 0.16);
          box-shadow: 0 26px 85px rgba(18, 18, 53, 0.09);
        }

        .world-presence-card::before {
          content: "";
          position: absolute;
          width: 340px;
          height: 340px;
          border-radius: 50%;
          background: rgba(221, 186, 58, 0.09);
          top: -150px;
          right: -130px;
        }

        .world-presence-card::after {
          content: "";
          position: absolute;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          border: 2px solid rgba(221, 186, 58, 0.16);
          bottom: -120px;
          left: -90px;
        }

        .world-header {
          position: relative;
          z-index: 2;
          text-align: center;
          margin-bottom: clamp(30px, 4vw, 60px);
        }

        .world-subtitle {
          display: inline-block;
          padding: 9px 18px;
          border-radius: 999px;
          background: rgba(221, 186, 58, 0.13);
          color: #121235;
          font-weight: 800;
          font-family: var(--font-quicksand);
          margin-bottom: 16px;
        }

        .world-title {
          font-size: clamp(34px, 3.16vw, 60px);
          font-weight: 900;
          color: var(--ul-black);
          font-family: var(--font-quicksand);
          margin-bottom: 16px;
          transition: color 0.3s ease;
        }

        .world-title:hover {
          color: var(--ul-primary);
        }

        .world-line {
          width: clamp(110px, 9vw, 170px);
          height: 6px;
          background: linear-gradient(90deg, #ddba3a, #faa019);
          border-radius: 999px;
          margin: 0 auto;
        }

        .world-map-container {
          position: relative;
          z-index: 2;
          background: linear-gradient(180deg, #f8fbfd 0%, #ffffff 100%);
          border-radius: 28px;
          padding: clamp(12px, 2vw, 28px);
          border: 1px solid rgba(221, 186, 58, 0.16);
          box-shadow: inset 0 0 0 1px rgba(18, 18, 53, 0.03);
        }

        .world-map-canvas {
          width: 100%;
          height: clamp(420px, 45vw, 680px);
        }

        .country-tags {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 28px;
        }

        .country-tag {
          padding: 10px 18px;
          border-radius: 999px;
          background: rgba(221, 186, 58, 0.13);
          color: #121235;
          font-weight: 800;
          font-family: var(--font-quicksand);
          border: 1px solid rgba(221, 186, 58, 0.25);
        }

        @media (max-width: 767px) {
          .world-presence-card {
            border-radius: 24px;
            padding: 24px;
          }

          .world-map-container {
            border-radius: 20px;
          }

          .world-map-canvas {
            height: 360px;
          }
        }
      `}</style>

      <div className="ul-container">
        <div className="world-presence-card">
          <div className="world-header">
            <span className="world-subtitle">Our Global Presence</span>
            <h2 className="world-title">NAMA Foundation operates in:</h2>
            <div className="world-line" />
          </div>

          <div className="world-map-container">
            <div ref={ref} className="world-map-canvas" />
          </div>

          <div className="country-tags">
            <span className="country-tag">Indonesia</span>
            <span className="country-tag">Kyrgyzstan</span>
            <span className="country-tag">Tanzania</span>
          </div>
        </div>
      </div>
    </section>
  );
}