"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import worldGeo from "../maps/world.json";

export default function WorldMapStyled() {
  const ref = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const chart = echarts.init(el);
    chartRef.current = chart;

    echarts.registerMap("world", worldGeo);

    const points = [
      { name: "Malaysia",   value: [101.6869,  3.1390] },
      { name: "Indonesia",  value: [106.8456, -6.2088] },
      { name: "Kyrgyzstan", value: [ 74.6050, 42.8747] },
      { name: "Tanzania",   value: [ 35.7390, -6.1630] },
    ];

    const TEAL = "#47D7C5";
    const LAND = "#DFF1FF";

    const baseOption = {
      backgroundColor: "#ffffff",
      tooltip: {
        trigger: "item",
        formatter: (p) => (p.data?.name ? p.data.name : ""),
      },
      geo: {
        map: "world",
        roam: false,               // disable zoom/pan
        left: 0, right: 0, top: 0, bottom: 0,
        label: { show: false },
        itemStyle: { areaColor: LAND, borderColor: "#ffffff", borderWidth: 0 },
        emphasis: { itemStyle: { areaColor: LAND } },
      },
      series: [
        { type: "map", map: "world", geoIndex: 0, zlevel: 0 },
        {
          type: "effectScatter",
          coordinateSystem: "geo",
          geoIndex: 0,
          zlevel: 2,
          symbol: "circle",
          symbolSize: 10,
          rippleEffect: { period: 3, scale: 4, brushType: "stroke" },
          itemStyle: { color: TEAL },
          label: {
            show: true,
            formatter: "{b}",
            color: "#4b5563",
            fontWeight: 500,
            fontSize: 13,
            position: "right",
            distance: 8,
          },
          data: points,
        },
      ],

      // Responsive tweaks using ECharts media queries
      media: [
        // Small screens: shrink labels/markers a bit
        {
          query: { maxWidth: 480 },
          option: {
            series: [
              {},
              {
                symbolSize: 8,
                label: { fontSize: 11, distance: 6 },
                rippleEffect: { period: 3, scale: 3.4 },
              },
            ],
          },
        },
        // Very small height containers
        {
          query: { maxHeight: 360 },
          option: {
            series: [
              {},
              {
                label: { fontSize: 10, distance: 4 },
                rippleEffect: { period: 2.8, scale: 3 },
              },
            ],
          },
        },
      ],
    };

    chart.setOption(baseOption);

    // Resize on container size change (more reliable than window.resize alone)
    const ro = new ResizeObserver(() => {
      chart.resize();
    });
    ro.observe(el);

    // Fallback on window resize as well
    const onWinResize = () => chart.resize();
    window.addEventListener("resize", onWinResize);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onWinResize);
      chart.dispose();
      chartRef.current = null;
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

        {/* Chart container — height controlled by CSS below */}
        <div className="world-map-container">
          <div ref={ref} id="world-map-canvas" />
        </div>
      </div>
    </section>
  );
}
