"use client";
import { useEffect, useRef } from "react";

export default function ProgressBar({ value }) {
  const barRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    const label = labelRef.current;
    let current = 0;

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        const animate = () => {
          if (current < value) {
            current++;
            bar.style.width = `${current}%`;
            label.textContent = `${current}%`;
            requestAnimationFrame(animate);
          }
        };
        animate();
        observer.unobserve(bar);
      }
    });

    observer.observe(bar);
  }, [value]);

  return (
    <div className="ul-progressbar-wrapper">
      <div ref={barRef} className="ul-progressbar" data-ul-progress-value={value}>
        <span ref={labelRef} className="ul-progress-label">0%</span>
      </div>
    </div>
  );
}
