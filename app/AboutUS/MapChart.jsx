"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import worldGeo from "../maps/world.json";

export default function WorldMapStyled() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const chart = echarts.init(el);

    echarts.registerMap("world", worldGeo);

    // ✅ only once
    const ACTIVE_COUNTRIES = [
      "Malaysia",
      "Indonesia",
      "Kyrgyzstan",
      "Tanzania",
      // "Yemen"
    ];
    const LAND = "#DFF1FF"; // base land fill
    const ACTIVE = "#8ED1FC"; // selected countries fill

    const option = {
      backgroundColor: "#ffffff",
      tooltip: {
        trigger: "item",
        // show tooltip ONLY for selected countries
        formatter: (p) => (ACTIVE_COUNTRIES.includes(p.name) ? p.name : ""),
      },
      geo: {
        map: "world",
        roam: false,
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        label: {
          show: true,
          color: "#2A2A72",
          fontWeight: 600,
          fontSize: 13,
          formatter: (params) =>
            ACTIVE_COUNTRIES.includes(params.name) ? params.name : "",
        },
        itemStyle: {
          areaColor: LAND,
          borderColor: "transparent", // ✅ no border color
          borderWidth: 0, // ✅ force hide borders
        },
        emphasis: {
          disabled: true,
        },
        regions: ACTIVE_COUNTRIES.map((name) => ({
          name,
          itemStyle: {
            areaColor: ACTIVE,
            borderColor: "transparent",
            borderWidth: 0,
          },
        })),
      },
      series: [
        {
          type: "map",
          map: "world",
          geoIndex: 0,
          zlevel: 0,
          emphasis: { disabled: true }, // belt & suspenders
          itemStyle: { borderColor: "rgba(0,0,0,0)", borderWidth: 0 },
        },
      ],
    };

    chart.setOption(option);

    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(el);
    const onWinResize = () => chart.resize();
    window.addEventListener("resize", onWinResize);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onWinResize);
      chart.dispose();
    };
  }, []);

  return (
    <section>
      <div className="ul-testimonial-container">
        <div className="ul-section-heading text-center map">
          <div className="ul-tes">
            <span className="ul-section-sub-title">Our Global Presence</span>
            <h2 className="ul-section-title">NAMA foundation operates in:</h2>
          </div>
        </div>

        <div className="world-map-container">
          <div ref={ref} id="world-map-canvas" className="world-map-canvas" />
        </div>
      </div>
    </section>
  );
}
