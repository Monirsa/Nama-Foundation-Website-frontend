export default function ScholarshipHome() {
  return (
    <>
      {/* // <!-- BREADCRUMBS SECTION START --> */}
      <section class="ul-breadcrumb ul-section-spacing">
        <div class="ul-container">
          <h2 class="ul-breadcrumb-title">Blog Standard</h2>
          <ul class="ul-breadcrumb-nav">
            <li>
              <a href="index.html">Home</a>
            </li>
            <li>
              <span class="separator">
                <i class="flaticon-right"></i>
              </span>
            </li>
            <li>Blog Standard</li>
          </ul>
        </div>
      </section>
      <div class="col m-40">
        {/* <!-- blogs --> */}
        <div>
          {/* <!-- single blog --> */}
          <div class="ul-blog ul-blog-2 ul-blog-inner">
            <div class="ul-blog-img">
              <img src="/img/blog-b-1.jpg" alt="Blog Image" />
            </div>
            <div class="ul-blog-txt">
              <div class="ul-blog-infos">
                {/* <!-- single info --> */}
                <div class="ul-blog-info">
                  <span class="icon">
                    <i class="flaticon-account"></i>
                  </span>
                  <span class="text">By Admin</span>
                </div>
                {/* <!-- single info --> */}
                <div class="ul-blog-info">
                  <span class="icon">
                    <i class="flaticon-price-tag"></i>
                  </span>
                  <span class="text">Donation</span>
                </div>
              </div>
              <a href="blog-details.html" class="ul-blog-title">
                Outstanding entrepreneurs and develop your skills.
              </a>
              <p class="ul-blog-excerpt">
                When to Use Lorem Ipsum generally, lorem ipsum is best suited to
                keeping template fo looking bare or minimizing the distractions
                of the draft copy. Second, use lorem ipsum if you think
                placeholder text will distracting. in voluptate velit esse.
                Cursus libero viverra.
              </p>
              <a href="blog-details.html" class="ul-btn">
                <i class="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
                Read More
              </a>
            </div>
          </div>

          {/* <!-- single blog --> */}
          <div class="ul-blog ul-blog-2 ul-blog-inner">
            <div class="ul-blog-img">
              <img src="/img/blog-b-2.jpg" alt="Blog Image" />
            </div>
            <div class="ul-blog-txt">
              <div class="ul-blog-infos">
                {/* <!-- single info --> */}
                <div class="ul-blog-info">
                  <span class="icon">
                    <i class="flaticon-account"></i>
                  </span>
                  <span class="text">By Admin</span>
                </div>
                {/* <!-- single info --> */}
                <div class="ul-blog-info">
                  <span class="icon">
                    <i class="flaticon-price-tag"></i>
                  </span>
                  <span class="text">Donation</span>
                </div>
              </div>
              <a href="blog-details.html" class="ul-blog-title">
                Best outstanding and develop your personal skills.
              </a>
              <p class="ul-blog-excerpt">
                When to Use Lorem Ipsum generally, lorem ipsum is best suited to
                keeping template fo looking bare or minimizing the distractions
                of the draft copy. Second, use lorem ipsum if you think
                placeholder text will distracting. in voluptate velit esse.
                Cursus libero viverra.
              </p>
              <a href="blog-details.html" class="ul-btn">
                <i class="flaticon-fast-forward-double-right-arrows-symbol"></i>{" "}
                Read More
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
