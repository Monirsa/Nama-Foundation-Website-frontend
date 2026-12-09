'use client';
import { useState } from 'react';
import VolunteerForm from './VolunteerForm';

export default function VolunteerPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const accordionItems = [
    {
      title: 'Recognition and Fulfillment',
      content:
        'Contributing your time and expertise to NAMA Foundation offers a rewarding experience that combines personal growth with meaningful social impact. Volunteers and interns play a vital role in advancing our mission while gaining valuable practical experience and professional development opportunities.',
    },
    {
      title: 'Why Join Us as a Volunteer?',
      content:
        'Volunteering with NAMA Foundation allows you to support transformative educational and community initiatives, develop leadership and teamwork skills, and contribute to sustainable development efforts that create lasting benefits for communities.',
    },
    {
      title: 'Be Part of a Community',
      content:
        'Join a diverse network of volunteers, interns, partners, and professionals who are united by a shared commitment to positive change. Together, we foster collaboration, innovation, and collective impact in the communities we serve.',
    },
  ];

  return (
    <main>
      <section className="ul-breadcrumb ul-section-spacing Volunteer-header">
        <div className="ul-container">
          <h2 className="ul-breadcrumb-title">Volunteer and Internship Application</h2>
          <ul className="ul-breadcrumb-nav">
            <li><a href="index.html">Home</a></li>
            <li><span className="separator"><i className="flaticon-right"></i></span></li>
            <li>Volunteer and Internship Application</li>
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
