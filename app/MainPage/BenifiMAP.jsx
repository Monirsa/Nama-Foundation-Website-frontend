"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import worldGeo from "../maps/world.json";

/* ---------- geo helpers ---------- */
function ringContains(point, ring) {
  if (!Array.isArray(ring) || ring.length < 3) return false;

  const [x, y] = point;
  let inside = false;

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];

    const intersect =
      yi > y !== yj > y &&
      x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;

    if (intersect) inside = !inside;
  }

  return inside;
}

function polygonContains(point, poly) {
  const [outer, ...holes] = poly;

  if (!ringContains(point, outer)) return false;

  for (const h of holes) {
    if (ringContains(point, h)) return false;
  }

  return true;
}

function multiPolygonContains(point, coords) {
  const polys = Array.isArray(coords[0][0][0]) ? coords : [coords];

  for (const poly of polys) {
    if (Array.isArray(poly) && poly.length && polygonContains(point, poly)) {
      return true;
    }
  }

  return false;
}

function featureBBox(geom) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const visit = (arr) => {
    for (const p of arr) {
      if (Array.isArray(p[0])) {
        visit(p);
      } else {
        const [x, y] = p;

        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  };

  visit(geom.coordinates);

  return [minX, minY, maxX, maxY];
}

const inBBox = ([x, y], [minX, minY, maxX, maxY]) =>
  x >= minX && x <= maxX && y >= minY && y <= maxY;

/* -------------------------------------------------- */

export default function PixelWorldMap() {
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!wrapRef.current) return;

    const chart = echarts.init(wrapRef.current);

    echarts.registerMap("world", worldGeo);

    const LOGO_BLUE = "#1F3C8C";
    const PIN_COLOR = "#ddba3a";

    const STEP_DEG = 3;
    const MIN_PX = 2;

    const feats = (worldGeo.features || [])
      .filter(
        (f) =>
          f.geometry &&
          (f.geometry.type === "Polygon" ||
            f.geometry.type === "MultiPolygon")
      )
      .map((f) => ({
        geom: f.geometry,
        bbox: featureBBox(f.geometry),
      }));

    const cells = [];

    for (let lat = -60; lat <= 80; lat += STEP_DEG) {
      for (let lon = -180; lon <= 180; lon += STEP_DEG) {
        const pt = [lon + STEP_DEG / 2, lat + STEP_DEG / 2];

        let onLand = false;

        for (let i = 0; i < feats.length; i++) {
          const { geom, bbox } = feats[i];

          if (!inBBox(pt, bbox)) continue;

          if (multiPolygonContains(pt, geom.coordinates)) {
            onLand = true;
            break;
          }
        }

        if (onLand) cells.push(pt);
      }
    }

    const points = [
      { name: "Malaysia", value: [101.6869, 3.139] },
      {
        name: "Indonesia",
        value: [106.8456, -6.2088],
        symbolOffset: [10, 8],
      },
      { name: "Kyrgyzstan", value: [74.605, 42.8747] },
      {
        name: "Tanzania",
        value: [35.739, -6.163],
        symbolOffset: [-10, 10],
      },
      {
        name: "Turkey",
        value: [32.8597, 39.9334],
        symbolOffset: [8, -8],
      },
      {
        name: "Yemen",
        value: [44.2075, 15.352],
        symbolOffset: [10, 10],
      },

      {
        name: "Kenya",
        value: [36.8219, -1.2921],
        symbolOffset: [10, -8],
      },
      {
        name: "Uganda",
        value: [32.5825, 0.3476],
        symbolOffset: [-12, -6],
      },
      {
        name: "Sudan",
        value: [32.5599, 15.5007],
        symbolOffset: [-10, -10],
      },
      {
        name: "United Kingdom",
        value: [-0.1276, 51.5072],
        symbolOffset: [-10, -8],
      },
      { name: "Canada", value: [-75.6972, 45.4215] },
      { name: "China", value: [116.4074, 39.9042] },
      {
        name: "Cyprus",
        value: [33.3823, 35.1856],
        symbolOffset: [12, 8],
      },
      { name: "USA", value: [-77.0369, 38.9072] },
      {
        name: "Russia",
        value: [37.6173, 55.7558],
        symbolOffset: [14, -10],
      },
      { name: "Australia", value: [149.13, -35.2809] },
      { name: "Costa Rica", value: [-84.0907, 9.9281] },
      {
        name: "Ireland",
        value: [-6.2603, 53.3498],
        symbolOffset: [-16, 6],
      },
      {
        name: "Ukraine",
        value: [30.5234, 50.4501],
        symbolOffset: [0, -14],
      },
      {
        name: "Egypt",
        value: [31.2357, 30.0444],
        symbolOffset: [-12, 6],
      },
      {
        name: "France",
        value: [2.3522, 48.8566],
        symbolOffset: [-8, 10],
      },
      {
        name: "Spain",
        value: [-3.7038, 40.4168],
        symbolOffset: [-12, 12],
      },
      {
        name: "Ethiopia",
        value: [38.7578, 8.9806],
        symbolOffset: [12, 0],
      },
      { name: "India", value: [77.209, 28.6139] },
      {
        name: "Netherlands",
        value: [4.9041, 52.3676],
        symbolOffset: [10, -12],
      },
      {
        name: "Romania",
        value: [26.1025, 44.4268],
        symbolOffset: [12, 6],
      },
      {
        name: "Rwanda",
        value: [30.0619, -1.9441],
        symbolOffset: [-14, 8],
      },
      { name: "South Africa", value: [28.2293, -25.7479] },
      {
        name: "Sweden",
        value: [18.0686, 59.3293],
        symbolOffset: [8, -12],
      },
      {
        name: "Thailand",
        value: [100.5018, 13.7563],
        symbolOffset: [-8, 10],
      },
      {
        name: "UAE",
        value: [54.3773, 24.4539],
        symbolOffset: [12, -8],
      },
    ];

    chart.setOption({
      backgroundColor: "transparent",

      tooltip: {
        trigger: "item",
        formatter: (p) =>
          p.seriesType === "scatter" && p.data?.name ? p.data.name : "",
        confine: true,
        padding: 8,
        backgroundColor: "rgba(31,60,140,0.95)",
        textStyle: {
          color: "#fff",
          fontWeight: 600,
        },
        borderWidth: 0,
      },

      geo: {
        map: "world",
        roam: false,
        left: "10%",
        right: "10%",
        top: "3%",
        bottom: "3%",
        itemStyle: {
          areaColor: "transparent",
          borderColor: "transparent",
        },
        emphasis: {
          itemStyle: {
            areaColor: "transparent",
          },
        },
        silent: true,
      },

      series: [
        {
          type: "custom",
          coordinateSystem: "geo",
          data: cells,
          silent: true,
          zlevel: 0,

          renderItem(params, api) {
            const lon = api.value(0);
            const lat = api.value(1);

            const [x, y] = api.coord([lon, lat]);
            const right = api.coord([lon + STEP_DEG, lat]);
            const down = api.coord([lon, lat + STEP_DEG]);

            const dx = Math.abs((right?.[0] ?? x) - x);
            const dy = Math.abs((down?.[1] ?? y) - y);

            const GAP_X = 2;
            const GAP_Y = 4;

            const sx = Math.max(MIN_PX, dx - GAP_X);
            const sy = Math.max(MIN_PX + 1, dy - GAP_Y);

            return {
              type: "rect",
              shape: {
                x: x - sx / 2,
                y: y - sy / 2,
                width: sx,
                height: sy,
              },
              style: {
                fill: LOGO_BLUE,
              },
            };
          },
        },

        {
          type: "scatter",
          coordinateSystem: "geo",
          zlevel: 3,
          symbol: "pin",
          symbolSize: 18,
          animation: false,
          emphasis: {
            scale: false,
          },
          itemStyle: {
  color: PIN_COLOR,
  borderColor: "#faa019",
  borderWidth: 1.5,
  shadowBlur: 4,
  shadowColor: "rgba(221,186,58,0.45)",
},
          label: {
            show: false,
          },
          data: points,
        },
      ],
    });

    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(wrapRef.current);

    return () => {
      ro.disconnect();
      chart.dispose();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{
        width: "100%",
        aspectRatio: "16 / 9",
      }}
    />
  );
}