'use client';
import { useState } from 'react';
import VolunteerForm from './VolunteerForm';

export default function VolunteerPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const accordionItems = [
    {
      title: 'Recognition and Fulfillment',
      content:
        'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
    },
    {
      title: 'Why Join Us as a Volunteer?',
      content:
        'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
    },
    {
      title: 'Be Part of a Community',
      content:
        'Aonsectetur adipiscing elit Aenean scelerisque augue vitae consequat Juisque eget congue velit in cursus leo sodales the turpis euismod quis sapien euismod quis sapien the. E-learning is suitable for students, professionals, and anyone interested.',
    },
  ];

  return (
    <main>
      <section className="ul-breadcrumb ul-section-spacing Volunteer-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Volunteer</h2>
          <ul className="ul-breadcrumb-nav">
            <li><a href="index.html">Home</a></li>
            <li><span className="separator"><i className="flaticon-right"></i></span></li>
            <li>Volunteer</li>
          </ul>
        </div>
      </section>

      <section className="ul-why-join ul-section-spacing">
        <div className="ul-why-join-wrapper ul-section-spacing">
          <div className="ul-container">
            <div className="row row-cols-md-2 row-cols-1 gy-4 align-items-center">
              <div className="col">
                <div className="ul-why-join-img">
                  <img src="/img/why-volunteer.jpg" alt="Image" />
                </div>
              </div>

              <div className="col">
                <div className="ul-why-join-txt">
                  <span className="ul-section-sub-title">Join us</span>
                  <h2 className="ul-section-title">Why We Need You Become a Volunteer</h2>
                  <p className="ul-section-descr">
                    We help companies develop powerful corporate social responsibility,
                    grantmaking, and employee engagement strategies.
                  </p>

                  <div className="ul-accordion">
                    {accordionItems.map((item, index) => (
                      <div
                        key={index}
                        className={`ul-card-accordion ${openIndex === index ? 'open' : ''}`}
                      >
                        <div
                          className="ul-card-header"
                          onClick={() =>
                            setOpenIndex(openIndex === index ? null : index)
                          }
                        >
                          <h3>{item.title}</h3>
                          <span className="icon">
                            <i className="flaticon-next"></i>
                          </span>
                        </div>

                        <div className="ul-card-body">
                          <p>{item.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <VolunteerForm/>
    </main>
  );
}
