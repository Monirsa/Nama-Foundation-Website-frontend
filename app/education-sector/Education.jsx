import Link from "next/link";

export function CEOPage() {
  return (
   <main>
        {/* <!-- BREADCRUMBS SECTION START --> */}
        <section class="ul-breadcrumb ul-section-spacing">
            <div class="ul-container">
                <h2 class="ul-breadcrumb-title">Blog Standard</h2>
                <ul class="ul-breadcrumb-nav">
                    <li><a href="index.html">Home</a></li>
                    <li><span class="separator"><i class="flaticon-right"></i></span></li>
                    <li>Blog Standard</li>
                </ul>
            </div>
        </section>
        {/* <!-- BREADCRUMBS SECTION END --> */}


        <div class="ul-section-spacing">
            <div class="ul-container">
                <div class="row ul-bs-row gy-5 flex-column-reverse flex-md-row">
                    {/* <!-- sidebar --> */}
                    <div class="col-lg-4 col-md-5">
                        <div class="ul-inner-sidebar">
                            {/* <!-- single widget /search --> */}
                            <div class="ul-inner-sidebar-widget ul-inner-sidebar-search">
                                <h3 class="ul-inner-sidebar-widget-title">Search</h3>
                                <div class="ul-inner-sidebar-widget-content">
                                    <form action="#" class="ul-blog-search-form">
                                        <input type="search" name="blog-search" id="ul-blog-search" placeholder="Search Here"/>
                                        <button type="submit"><span class="icon"><i class="flaticon-search"></i></span></button>
                                    </form>
                                </div>
                            </div>

                            {/* <!-- single widget / Categories --> */}
                            <div class="ul-inner-sidebar-widget categories">
                                <h3 class="ul-inner-sidebar-widget-title">Categories</h3>
                                <div class="ul-inner-sidebar-widget-content">
                                    <div class="ul-inner-sidebar-categories">
                                        <a href="donations.html">Charity <span>(08)</span></a>
                                        <a href="donations.html">Crowdfunding <span>(11)</span></a>
                                        <a href="donations.html">Industries <span>(18)</span></a>
                                        <a href="donations.html">Innovations <span>(11)</span></a>
                                        <a href="donations.html">Technology <span>(07)</span></a>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- single widget / Recent Posts --> */}
                            <div class="ul-inner-sidebar-widget posts">
                                <h3 class="ul-inner-sidebar-widget-title">Recent Posts</h3>
                                <div class="ul-inner-sidebar-widget-content">
                                    <div class="ul-inner-sidebar-posts">
                                        {/* <!-- single post --> */}
                                        <div class="ul-inner-sidebar-post">
                                            <div class="img">
                                                <img src="assets/img/blog-2.jpg" alt="Post Image"/>
                                            </div>

                                            <div class="txt">
                                                <h4 class="title"><a href="blog-details.html">There are many vario ns of passages of</a></h4>
                                                <span class="date"> <span>May 12, 2025</span></span>
                                            </div>
                                        </div>

                                        {/* <!-- single post --> */}
                                        <div class="ul-inner-sidebar-post">
                                            <div class="img">
                                                <img src="assets/img/blog-1.jpg" alt="Post Image"/>
                                            </div>

                                            <div class="txt">
                                                <h4 class="title"><a href="blog-details.html">There are many vario ns of passages of</a></h4>
                                                <span class="date"> <span>May 12, 2025</span></span>
                                            </div>
                                        </div>

                                        {/* <!-- single post --> */}
                                        <div class="ul-inner-sidebar-post">
                                            <div class="img">
                                                <img src="assets/img/blog-3.jpg" alt="Post Image"/>
                                            </div>

                                            <div class="txt">
                                                <h4 class="title"><a href="blog-details.html">There are many vario ns of passages of</a></h4>
                                                <span class="date"> <span>May 12, 2025</span></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- single widget / Tags --> */}
                            <div class="ul-inner-sidebar-widget tags">
                                <h3 class="ul-inner-sidebar-widget-title">Tag Cloud</h3>
                                <div class="ul-inner-sidebar-widget-content">
                                    <div class="ul-inner-sidebar-tags">
                                        <a href="donations.html">Crowdfunding</a>
                                        <a href="donations.html">Innovations</a>
                                        <a href="donations.html">Justice</a>
                                        <a href="donations.html">Lead</a>
                                        <a href="donations.html">Startup</a>
                                        <a href="donations.html">Technology</a>
                                        <a href="donations.html">Market</a>
                                        <a href="donations.html">Court</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <!-- left/blogs --> */}
                    <div class="col-lg-8 col-md-7">
                        {/* <!-- blogs --> */}
                        <div>
                            {/* <!-- single blog --> */}
                            <div class="ul-blog ul-blog-2 ul-blog-inner">
                                <div class="ul-blog-img"><img src="assets/img/blog-b-1.jpg" alt="Blog Image"/></div>
                                <div class="ul-blog-txt">
                                    <div class="ul-blog-infos">
                                        {/* <!-- single info --> */}
                                        <div class="ul-blog-info">
                                            <span class="icon"><i class="flaticon-account"></i></span>
                                            <span class="text">By Admin</span>
                                        </div>
                                        {/* <!-- single info --> */}
                                        <div class="ul-blog-info">
                                            <span class="icon"><i class="flaticon-price-tag"></i></span>
                                            <span class="text">Donation</span>
                                        </div>
                                    </div>
                                    <a href="blog-details.html" class="ul-blog-title">Outstanding entrepreneurs and develop your skills.</a>
                                    <p class="ul-blog-excerpt">When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template fo looking bare or minimizing the distractions of the draft copy. Second, use lorem ipsum if you think placeholder text will distracting. in voluptate velit esse. Cursus libero viverra.</p>
                                    <a href="blog-details.html" class="ul-btn"><i class="flaticon-fast-forward-double-right-arrows-symbol"></i> Read More</a>
                                </div>
                            </div>

                            {/* <!-- single blog --> */}
                            <div class="ul-blog ul-blog-2 ul-blog-inner">
                                <div class="ul-blog-img"><img src="assets/img/blog-b-2.jpg" alt="Blog Image"/></div>
                                <div class="ul-blog-txt">
                                    <div class="ul-blog-infos">
                                        {/* <!-- single info --> */}
                                        <div class="ul-blog-info">
                                            <span class="icon"><i class="flaticon-account"></i></span>
                                            <span class="text">By Admin</span>
                                        </div>
                                        {/* <!-- single info --> */}
                                        <div class="ul-blog-info">
                                            <span class="icon"><i class="flaticon-price-tag"></i></span>
                                            <span class="text">Donation</span>
                                        </div>
                                    </div>
                                    <a href="blog-details.html" class="ul-blog-title">Best outstanding and develop your personal skills.</a>
                                    <p class="ul-blog-excerpt">When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template fo looking bare or minimizing the distractions of the draft copy. Second, use lorem ipsum if you think placeholder text will distracting. in voluptate velit esse. Cursus libero viverra.</p>
                                    <a href="blog-details.html" class="ul-btn"><i class="flaticon-fast-forward-double-right-arrows-symbol"></i> Read More</a>
                                </div>
                            </div>

                            {/* <!-- single blog --> */}
                            <div class="ul-blog ul-blog-2 ul-blog-inner">
                                <div class="ul-blog-img"><img src="assets/img/blog-b-3.jpg" alt="Blog Image"/></div>
                                <div class="ul-blog-txt">
                                    <div class="ul-blog-infos">
                                        {/* <!-- single info --> */}
                                        <div class="ul-blog-info">
                                            <span class="icon"><i class="flaticon-account"></i></span>
                                            <span class="text">By Admin</span>
                                        </div>
                                        {/* <!-- single info --> */}
                                        <div class="ul-blog-info">
                                            <span class="icon"><i class="flaticon-price-tag"></i></span>
                                            <span class="text">Donation</span>
                                        </div>
                                    </div>
                                    <a href="blog-details.html" class="ul-blog-title">Money markets rates finding the best account</a>
                                    <p class="ul-blog-excerpt">When to Use Lorem Ipsum generally, lorem ipsum is best suited to keeping template fo looking bare or minimizing the distractions of the draft copy. Second, use lorem ipsum if you think placeholder text will distracting. in voluptate velit esse. Cursus libero viverra.</p>
                                    <a href="blog-details.html" class="ul-btn"><i class="flaticon-fast-forward-double-right-arrows-symbol"></i> Read More</a>
                                </div>
                            </div>
                        </div>

                        {/* <!-- pagination --> */}
                        <div class="ul-pagination">
                            <ul>
                                <li><a href="#"><i class="flaticon-back"></i></a></li>
                                <li class="pages">
                                    <a href="#" class="active">1</a>
                                    <a href="#">2</a>
                                    <a href="#">3</a>
                                </li>
                                <li><a href="#"><i class="flaticon-next"></i></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>

  );
}
