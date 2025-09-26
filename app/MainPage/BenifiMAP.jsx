"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import worldGeo from "../maps/world.json";

/* ---------- geo helpers (same as before) ---------- */
function ringContains(point, ring) {
  if (!Array.isArray(ring) || ring.length < 3) return false;
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}
function polygonContains(point, poly) {
  const [outer, ...holes] = poly;
  if (!ringContains(point, outer)) return false;
  for (const h of holes) if (ringContains(point, h)) return false;
  return true;
}
function multiPolygonContains(point, coords) {
  const polys = Array.isArray(coords[0][0][0]) ? coords : [coords];
  for (const poly of polys) if (Array.isArray(poly) && poly.length && polygonContains(point, poly)) return true;
  return false;
}
function featureBBox(geom) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const visit = (arr) => {
    for (const p of arr) {
      if (Array.isArray(p[0])) visit(p);
      else {
        const [x, y] = p;
        if (x < minX) minX = x; if (y < minY) minY = y;
        if (x > maxX) maxX = x; if (y > maxY) maxY = y;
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

    const LOGO_BLUE = "#1F3C8C";   // map squares
    const PIN_COLOR = "##020284";   // new teal pin color

    const STEP_DEG = 3;
    const MIN_PX = 2;

    // build land-only cells
    const feats = (worldGeo.features || [])
      .filter(f => f.geometry && (f.geometry.type === "Polygon" || f.geometry.type === "MultiPolygon"))
      .map(f => ({ geom: f.geometry, bbox: featureBBox(f.geometry) }));

    const cells = [];
    for (let lat = -60; lat <= 80; lat += STEP_DEG) {
      for (let lon = -180; lon <= 180; lon += STEP_DEG) {
        const pt = [lon + STEP_DEG / 2, lat + STEP_DEG / 2];
        let onLand = false;
        for (let i = 0; i < feats.length; i++) {
          const { geom, bbox } = feats[i];
          if (!inBBox(pt, bbox)) continue;
          if (multiPolygonContains(pt, geom.coordinates)) { onLand = true; break; }
        }
        if (onLand) cells.push(pt);
      }
    }

    // points WITH names (for tooltip)
    const points = [
      { name: "Malaysia",   value: [101.6869,  3.1390] },
      { name: "Indonesia",  value: [106.8456, -6.2088] },
      { name: "Kyrgyzstan", value: [ 74.6050, 42.8747] },
      { name: "Tanzania",   value: [ 35.7390, -6.1630] },
      { name: "Turkey",     value: [ 32.8597, 39.9334] }, // Ankara
      { name: "Yemen",      value: [ 44.2075, 15.3520] }, // Sana'a
    ];

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "item",
        // show country name on hover only for markers
        formatter: (p) => (p.seriesType === "scatter" && p.data?.name ? p.data.name : ""),
        confine: true,
        padding: 8,
        backgroundColor: "rgba(31,60,140,0.95)",
        textStyle: { color: "#fff", fontWeight: 600 },
        borderWidth: 0,
      },
      geo: {
        map: "world",
        roam: false,
        left: "10%",
        right: "10%",
        top: "3%",
        bottom: "3%",
        itemStyle: { areaColor: "transparent", borderColor: "transparent" },
        emphasis: { itemStyle: { areaColor: "transparent" } },
        silent: true,
      },
      series: [
        // pixel squares
        {
          type: "custom",
          coordinateSystem: "geo",
          data: cells,
          silent: true,
          zlevel: 0,
          renderItem(params, api) {
            const lon = api.value(0), lat = api.value(1);
            const [x, y] = api.coord([lon, lat]);
            const right = api.coord([lon + STEP_DEG, lat]);
            const down  = api.coord([lon, lat + STEP_DEG]);
            const dx = Math.abs((right?.[0] ?? x) - x);
            const dy = Math.abs((down?.[1]  ?? y) - y);
            const GAP_X = 2, GAP_Y = 4;
            const sx = Math.max(MIN_PX, dx - GAP_X);
            const sy = Math.max(MIN_PX + 1, dy - GAP_Y);
            return {
              type: "rect",
              shape: { x: x - sx / 2, y: y - sy / 2, width: sx, height: sy },
              style: { fill: LOGO_BLUE },
            };
          },
        },
        // pins: no ripple, no scale-on-hover, new color, tooltip shows name
        {
          type: "scatter",
          coordinateSystem: "geo",
          zlevel: 3,
          symbol: "pin",
          symbolSize: 22,
          animation: false,               // 🔕 no animation
          emphasis: { scale: false },     // 🔕 no grow on hover
          itemStyle: {
            color: PIN_COLOR,             // teal pin
            borderColor: "#020284",       // darker rim to match
            borderWidth: 1.5,
          },
          label: { show: false },
          data: points,
        },
      ],
    });

    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(wrapRef.current);
    return () => { ro.disconnect(); chart.dispose(); };
  }, []);

  return (
    <div
      ref={wrapRef}
      style={{ width: "100%", aspectRatio: "16 / 9" }}
    />
  );
}
