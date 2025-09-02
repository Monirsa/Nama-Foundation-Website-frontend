// components/VisionAndMission.jsx
'use client';

import { useState, useCallback } from 'react';
import SwiperManager from '../js/SwiperManager';

export function VisionAndMission() {
  const [activeTab, setActiveTab] = useState('tab-mission');

  const isActive = useCallback(
    (id) => (activeTab === id ? ' active' : ''),
    [activeTab]
  );

  return (
    <section className="ul-about-tabs ul-events ul-section-spacing pt-5">
      <div className="ul-container">
        {/* heading */}
        <div className="ul-section-heading align-items-center wow animate__fadeInUp">
          <div className="left">
            <span className="ul-section-sub-title">Our Organization History</span>
            <h2 className="ul-section-title text-white">
              Charitics Information of Event Schedule
            </h2>
          </div>
          <a href="events.html" className="ul-btn">
            <i className="flaticon-fast-forward-double-right-arrows-symbol"></i> Donate Now
          </a>
        </div>

        {/* tab group */}
        <div className="tab-group">
          {/* tabs */}
          <div className="ul-about-tabs-wrapper">
            <div id="tab-mission" className={`ul-tab ul-about-tab${isActive('tab-mission')}`}>
              <div className="ul-about-tab-img">
                <img src="/img/mission-img.jpg" alt="Image" />
              </div>

              <div className="ul-about-tab-txt">
                <h3 className="ul-about-tab-title">Where can I get some?</h3>
                <p className="ul-about-tab-descr">
                  Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula,
                  eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla.
                  Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl
                  arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus.
                  Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.
                </p>
                <ul className="ul-about-tab-list">
                  <li>Suspendisse pulvinar orci vitae condimentum feugiat.</li>
                  <li>Curabitur cursus sapien eu ex cursus ultrices ac nec purus.</li>
                  <li>Duis vehicula elit ut placerat rutrum.</li>
                  <li>Nunc et felis non neque vehicula porttitor.</li>
                </ul>
                <p className="ul-about-tab-descr">
                  Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula,
                  eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla.
                  Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl
                  arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus.
                  Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.
                </p>
              </div>
            </div>

            {/* tab 02 / vision */}
            <div id="tab-vision" className={`ul-tab ul-about-tab${isActive('tab-vision')}`}>
              <div className="ul-about-tab-img">
                <img src="/img/why-join.jpg" alt="Image" />
              </div>

              <div className="ul-about-tab-txt">
                <h3 className="ul-about-tab-title">Our Vision</h3>
                <p className="ul-about-tab-descr">
                  Integer lobortis, velit quis facilisis pellentesque, massa quam pretium ligula,
                  eget mattis arcu elit at nisi. Nullam nec enim at urna tempor fringilla.
                  Vestibulum sed nibh laoreet, vulputate nibh a, sollicitudin arcu. Nam tempus nisl
                  arcu. Phasellus cursus et tellus eget tincidunt. Phasellus mattis sagittis luctus.
                  Maecenas vel justo sollicitudin, laoreet mauris vitae, rutrum urna.
                </p>
                <ul className="ul-about-tab-list">
                  <li>Suspendisse pulvinar orci vitae condimentum feugiat.</li>
                  <li>Curabitur cursus sapien eu ex cursus ultrices ac nec purus.</li>
                  <li>Duis vehicula elit ut placerat rutrum.</li>
                  <li>Nunc et felis non neque vehicula porttitor.</li>
                  <li>Suspendisse pulvinar orci vitae condimentum feugiat.</li>
                  <li>Curabitur cursus sapien eu ex cursus ultrices ac nec purus.</li>
                  <li>Duis vehicula elit ut placerat rutrum.</li>
                  <li>Nunc et felis non neque vehicula porttitor.</li>
                </ul>
              </div>
            </div>

           
          </div>

          {/* tab navs */}
          <div className="tab-navs ul-about-tabs-nav" role="tablist" aria-label="About tabs">
            <button
              type="button"
              className={`tab-nav${isActive('tab-mission')}`}
              data-tab="tab-mission"
              role="tab"
              aria-selected={activeTab === 'tab-mission'}
              aria-controls="tab-mission"
              onClick={() => setActiveTab('tab-mission')}
            >
              Our Mission
            </button>

            <button
              type="button"
              className={`tab-nav${isActive('tab-vision')}`}
              data-tab="tab-vision"
              role="tab"
              aria-selected={activeTab === 'tab-vision'}
              aria-controls="tab-vision"
              onClick={() => setActiveTab('tab-vision')}
            >
              Our Vision
            </button>

            
          </div>
        </div>

        {/* vectors */}
        <div className="ul-events-vectors">
          <img src="/img/events-vector-2.svg" alt="Events Image" className="vector-2" />
        </div>
      </div>

      {/* SwiperManager not needed for tabs, keep empty to satisfy the import */}
      <SwiperManager configs={[]} />
    </section>
  );
}
