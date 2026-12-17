import { css } from "../css.js";
import Header from "../components/Header.jsx";
import FooterSecond from "../components/FooterSecond.jsx";
export default function Project() {
  return (
    <>
      {" "}
      <div className={"cursor-page-inner"}>
        {" "}
        <div className={"circle-cursor circle-cursor-inner"}></div>{" "}
        <div className={"circle-cursor circle-cursor-outer"}></div>{" "}
      </div>{" "}
      <div id={"header"}>
        <Header />
      </div>{" "}
      <div
        className={"main-content background-position-left-top bg-concrete-gray"}
        ref={css(
          "\n        background-image: url(images/demo-design-agency-vertical-line-bg.svg);\n      ",
        )}
      >
        {" "}
        <section
          className={
            "page-title-separate-breadcrumbs big-section position-relative ipad-top-space-margin overflow-hidden"
          }
        >
          {" "}
          <div
            id={"particles-style-01"}
            className={
              "position-absolute h-100 top-0 left-0 w-100 z-index-minus-1"
            }
            data-particle={"true"}
            data-particle-options={
              '{"particles":{"number":{"value":15,"density":{"enable":true,"value_area":1843.9238699953512}},"color":{"value":"#ffffff"},"shape":{"type":"circle","stroke":{"width":0,"color":"#000000"},"polygon":{"nb_sides":5},"image":{"src":"img/github.svg","width":100,"height":100}},"opacity":{"value":0,"random":false,"anim":{"enable":false,"speed":0.8932849335314796,"opacity_min":0.1,"sync":false}},"size":{"value":4.008530152163807,"random":true,"anim":{"enable":false,"speed":40,"size_min":0.1,"sync":false}},"line_linked":{"enable":false,"distance":2000,"color":"#ffffff","opacity":0.9620472365193137,"width":4.489553770423464},"move":{"enable":true,"speed":6,"direction":"none","random":false,"straight":false,"out_mode":"out","bounce":false,"attract":{"enable":false,"rotateX":600,"rotateY":1200}}},"interactivity":{"detect_on":"window","events":{"onhover":{"enable":true,"mode":"bubble"},"onclick":{"enable":true,"mode":"push"},"resize":true},"modes":{"grab":{"distance":400,"line_linked":{"opacity":1}},"bubble":{"distance":400,"size":40,"duration":2,"opacity":8,"speed":3},"repulse":{"distance":200,"duration":0.4},"push":{"particles_nb":4},"remove":{"particles_nb":2}}},"retina_detect":true}'
            }
          ></div>{" "}
          <div className={"container"}>
            {" "}
            <div
              className={
                "row align-items-end justify-content-center mt-8 md-mt-0"
              }
            >
              {" "}
              <div
                className={
                  "col-12 col-xxl-4 col-xl-4 col-lg-5 col-md-12 position-relative page-title-large md-mb-30px"
                }
                data-anime={
                  '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
                }
              >
                {" "}
                <h1
                  className={"text-dark-gray alt-font fw-400 ls-minus-1px mb-0"}
                >
                  {" "}
                  <span className={"text-base-color"}>{"//"}</span>
                  {"Projects "}
                </h1>{" "}
              </div>{" "}
              <div
                className={
                  "col-12 col-xxl-7 col-xl-7 col-lg-7 offset-xl-1 last-paragraph-no-margin"
                }
              >
                {" "}
                <h2
                  className={
                    "fs-55 lh-65 text-dark-gray fw-600 ls-minus-2px mb-0"
                  }
                  data-anime={
                    '{ "el": "lines", "translateY": [30, 0], "translateX": [0, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 250, "easing": "easeOutQuad" }'
                  }
                >
                  {
                    " Showcasing my projects: innovation, skill, and creativity in action. "
                  }
                </h2>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section id={"research-paper"} className={"p-0 overflow-hidden"}>
          {" "}
          <div className={"container-fluid"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-12 col-md-12 text-uppercase"}>
                {" "}
                <div className={"outside-box-left-5"}>
                  {" "}
                  <div
                    className={
                      "fs-325 text-base-color word-break-normal alt-font ls-minus-3px"
                    }
                    data-bottom-top={
                      "transform:scale(1, 1) translate3d(91.1243px, 0px, 0px);"
                    }
                    data-top-bottom={
                      "transform:scale(1.1, 1.1) translate3d(91.1243px, 0px, 0px);"
                    }
                  >
                    {" "}
                    <span className={"text-sliding-line sliding-text-white"}>
                      {"Reseach"}
                    </span>
                    {" Paper "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"pb-0"}>
          {" "}
          <div className={"container"}>
            {" "}
            <div
              className={
                "row row-cols-1 row-cols-lg-3 row-cols-md-2 justify-content-center g-0"
              }
              id={"projects1-container"}
            ></div>{" "}
          </div>{" "}
          <br />
          <br />{" "}
        </section>{" "}
        <section id={"excel"} className={"p-0 overflow-hidden"}>
          {" "}
          <div className={"container-fluid"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-12 col-md-12 text-uppercase"}>
                {" "}
                <div className={"outside-box-left-5"}>
                  {" "}
                  <div
                    className={
                      "fs-325 text-base-color word-break-normal alt-font ls-minus-3px"
                    }
                    data-bottom-top={
                      "transform:scale(1, 1) translate3d(91.1243px, 0px, 0px);"
                    }
                    data-top-bottom={
                      "transform:scale(1.1, 1.1) translate3d(91.1243px, 0px, 0px);"
                    }
                  >
                    {" "}
                    <span className={"text-sliding-line sliding-text-white"}>
                      {" Excel "}
                    </span>
                    {" Projects "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"pb-0"}>
          {" "}
          <div className={"container"}>
            {" "}
            <div
              className={
                "row row-cols-1 row-cols-lg-3 row-cols-md-2 justify-content-center g-0"
              }
              id={"projects1-container"}
            >
              {" "}
              <div className={"col"}>
                {" "}
                <div className={"portfolio-box"}>
                  {" "}
                  <div className={"portfolio-image"}>
                    {" "}
                    <img
                      src={"images/arjunimages/74.jpg"}
                      alt={"Expenses Dashboard FY 2025"}
                    />{" "}
                  </div>{" "}
                  <div className={"portfolio-caption"}>
                    {" "}
                    <span className={"text-dark-gray fs-18 alt-font"}>
                      {" Expenses Dashboard | FY 2025 "}
                    </span>{" "}
                    <a
                      href={
                        "https://docs.google.com/spreadsheets/d/1Bs5yPYApgh8m-IVFawCGLI63_RUZI8So/edit?usp=sharing&ouid=112706619263358889657&rtpof=true&sd=true"
                      }
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                      className={"excel-view-btn"}
                    >
                      {" View Excel File "}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"col"}>
                {" "}
                <div className={"portfolio-box"}>
                  {" "}
                  <div className={"portfolio-image"}>
                    {" "}
                    <img
                      src={"images/arjunimages/73.png"}
                      alt={"HR Analytics Dashboard"}
                    />{" "}
                  </div>{" "}
                  <div className={"portfolio-caption"}>
                    {" "}
                    <span className={"text-dark-gray fs-18 alt-font"}>
                      {" HR Analytics Dashboard "}
                    </span>{" "}
                    <a
                      href={
                        "https://docs.google.com/spreadsheets/d/1wNPjG6RBTN8-lmEOdHTUBfXmVxwo3xxT/edit?usp=sharing&ouid=112706619263358889657&rtpof=true&sd=true"
                      }
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                      className={"excel-view-btn"}
                    >
                      {" View Excel File "}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"col"}>
                {" "}
                <div className={"portfolio-box"}>
                  {" "}
                  <div className={"portfolio-image"}>
                    {" "}
                    <img
                      src={"images/arjunimages/72.png"}
                      alt={"Customer Analytics Dashboard Using Google Gemini"}
                    />{" "}
                  </div>{" "}
                  <div className={"portfolio-caption"}>
                    {" "}
                    <span className={"text-dark-gray fs-18 alt-font"}>
                      {" Customer Analytics Dashboard Using Google Gemini "}
                    </span>{" "}
                    <a
                      href={
                        "https://docs.google.com/spreadsheets/d/13hjXuVSliNxdq-RkFM0wWRB1Vhpx-nG4/edit?usp=sharing&ouid=112706619263358889657&rtpof=true&sd=true"
                      }
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                      className={"excel-view-btn"}
                    >
                      {" View Excel File "}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <br />
          <br />{" "}
        </section>{" "}
        <section id={"powerbi"} className={"p-0 overflow-hidden"}>
          {" "}
          <div className={"container-fluid"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-12 col-md-12 text-uppercase"}>
                {" "}
                <div className={"outside-box-left-5"}>
                  {" "}
                  <div
                    className={
                      "fs-325 text-base-color word-break-normal alt-font ls-minus-3px"
                    }
                    data-bottom-top={
                      "transform:scale(1, 1) translate3d(91.1243px, 0px, 0px);"
                    }
                    data-top-bottom={
                      "transform:scale(1.1, 1.1) translate3d(91.1243px, 0px, 0px);"
                    }
                  >
                    {" "}
                    <span className={"text-sliding-line sliding-text-white"}>
                      {" Power BI "}
                    </span>
                    {" Projects "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"pb-0"}>
          {" "}
          <div className={"container"}>
            {" "}
            <div
              className={
                "row row-cols-1 row-cols-lg-3 row-cols-md-2 justify-content-center g-0"
              }
              id={"powerbi-projects-container"}
            >
              {" "}
              <div className={"col"}>
                {" "}
                <div className={"portfolio-box"}>
                  {" "}
                  <div className={"portfolio-image"}>
                    {" "}
                    <img
                      src={"images/arjunimages/75.png"}
                      alt={"Revenue & Sales Analytics Dashboard"}
                    />{" "}
                  </div>{" "}
                  <div className={"portfolio-caption"}>
                    {" "}
                    <span className={"text-dark-gray fs-18 alt-font"}>
                      {" Revenue & Sales Analytics Dashboard "}
                    </span>{" "}
                    <a
                      href={
                        "https://drive.google.com/file/d/1zU9PnYbjIC9NFqbAMCWXy1E2zrK7t-8F/view?usp=sharing"
                      }
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                      className={"excel-view-btn powerbi-view-btn"}
                    >
                      {" View Power BI Report "}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"col"}>
                {" "}
                <div className={"portfolio-box"}>
                  {" "}
                  <div className={"portfolio-image"}>
                    {" "}
                    <img
                      src={"images/arjunimages/76.png"}
                      alt={"Sales Performance & Revenue Analytics Dashboard"}
                    />{" "}
                  </div>{" "}
                  <div className={"portfolio-caption"}>
                    {" "}
                    <span className={"text-dark-gray fs-18 alt-font"}>
                      {" Sales Performance & Revenue Analytics Dashboard "}
                    </span>{" "}
                    <a
                      href={
                        "https://drive.google.com/file/d/1PGuCjPT_jRPO5mggkWfYoR344axCAtv7/view?usp=sharing"
                      }
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                      className={"excel-view-btn powerbi-view-btn"}
                    >
                      {" View Power BI Report "}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"col"}>
                {" "}
                <div className={"portfolio-box"}>
                  {" "}
                  <div className={"portfolio-image"}>
                    {" "}
                    <img
                      src={"images/arjunimages/78.jpg"}
                      alt={"Sales Performance & Revenue Analytics Dashboard"}
                    />{" "}
                  </div>{" "}
                  <div className={"portfolio-caption"}>
                    {" "}
                    <span className={"text-dark-gray fs-18 alt-font"}>
                      {" HR Analytics Dashboard "}
                    </span>{" "}
                    <a
                      href={
                        "https://drive.google.com/file/d/1osEeSoyLhU2Qn3pZ8t5q6jKU-U2U3k7n/view?usp=sharing"
                      }
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                      className={"excel-view-btn powerbi-view-btn"}
                    >
                      {" View Power BI Report "}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <br />
          <br />{" "}
        </section>{" "}
        <section className={"p-0 overflow-hidden"}>
          {" "}
          <div className={"container-fluid"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-12 col-md-12 text-uppercase"}>
                {" "}
                <div className={"outside-box-left-5"}>
                  {" "}
                  <div
                    className={
                      "fs-325 text-base-color word-break-normal alt-font ls-minus-3px"
                    }
                    data-bottom-top={
                      "transform:scale(1, 1) translate3d(91.1243px, 0px, 0px);"
                    }
                    data-top-bottom={
                      "transform:scale(1.1, 1.1) translate3d(91.1243px, 0px, 0px);"
                    }
                  >
                    {" "}
                    <span className={"text-sliding-line sliding-text-white"}>
                      {"Explore"}
                    </span>
                    {" Coding "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"pb-0"}>
          {" "}
          <div className={"container"}>
            {" "}
            <div
              className={
                "row row-cols-1 row-cols-lg-3 row-cols-md-2 justify-content-center g-0"
              }
              id={"projects-container"}
            ></div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"pb-0"}>
          {" "}
          <div className={"container"}>
            {" "}
            <div className={"row mb-6"}>
              {" "}
              <div className={"col-lg-5 md-mb-50px"}>
                {" "}
                <div
                  className={"position-sticky top-120px"}
                  data-anime={
                    '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
                  }
                >
                  {" "}
                  <div
                    className={
                      "bg-light-medium-gray border-radius-100px fs-13 lh-34 text-dark-gray ps-25px pe-25px d-inline-block text-uppercase fw-600 mb-30px"
                    }
                  >
                    {" MBA Research & Analytics "}
                  </div>{" "}
                  <h2 className={"text-dark-gray fw-600 ls-minus-2px mb-45px"}>
                    {
                      " Combining AI, HR Analytics, and FinTech Innovation for Business Solutions. "
                    }
                  </h2>{" "}
                  <a
                    href={"images/arjunimages/resume.pdf"}
                    download={"Arjun_S_Resume.pdf"}
                    className={
                      "btn btn-dark-gray btn-large btn-switch-text btn-box-shadow"
                    }
                  >
                    {" "}
                    <span>
                      {" "}
                      <span
                        className={"btn-double-text"}
                        data-text={"Download Resume"}
                      >
                        {" Download Resume "}
                      </span>{" "}
                    </span>{" "}
                  </a>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"col-xl-5 col-lg-7 offset-xl-1"}>
                {" "}
                <div
                  className={"row row-cols-auto row-cols-sm-1"}
                  data-anime={
                    '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
                  }
                >
                  {" "}
                  <div className={"col last-paragraph-no-margin"}>
                    {" "}
                    <span
                      className={
                        "text-dark-gray fs-20 d-inline-block fw-600 mb-10px"
                      }
                    >
                      {" HR Analytics & AI "}
                    </span>{" "}
                    <p className={"w-90 justify"}>
                      {
                        " Developed AI-driven HR analytics solutions to analyze employee behavior, workplace communication patterns, and engagement insights for early stress detection and performance enhancement. "
                      }
                    </p>{" "}
                  </div>{" "}
                  <div className={"col-12 mb-8 mt-8"}>
                    {" "}
                    <div
                      className={
                        "separator-line-5px w-100 bg-medium-gray opacity-3 bg-sliding-line"
                      }
                    ></div>{" "}
                  </div>{" "}
                  <div className={"col last-paragraph-no-margin"}>
                    {" "}
                    <span
                      className={
                        "text-dark-gray fs-20 d-inline-block fw-600 mb-10px"
                      }
                    >
                      {" FinTech & Agentic AI "}
                    </span>{" "}
                    <p className={"w-90 justify"}>
                      {
                        " Research focused on reducing gender bias in loan approval systems using Agentic AI frameworks for fair and intelligent FinTech decision-making. "
                      }
                    </p>{" "}
                  </div>{" "}
                  <div className={"col-12 mb-8 mt-8"}>
                    {" "}
                    <div
                      className={
                        "separator-line-5px w-100 bg-medium-gray opacity-3 bg-sliding-line"
                      }
                    ></div>{" "}
                  </div>{" "}
                  <div className={"col last-paragraph-no-margin"}>
                    {" "}
                    <span
                      className={
                        "text-dark-gray fs-20 d-inline-block fw-600 mb-10px"
                      }
                    >
                      {" Research & Innovation "}
                    </span>{" "}
                    <p className={"w-90 justify"}>
                      {
                        " Awarded Best Paper at an International Conference for innovative research in AI-driven business management and smart automation systems. "
                      }
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"position-relative overflow-hidden"}>
          {" "}
          <div className={"marquee-wrapper"}>
            {" "}
            <div className={"marquee-track"}>
              {" "}
              <div
                className={
                  "fs-300 xl-fs-250 md-fs-200 sm-fs-140 word-break-normal alt-font text-sliding-line bg-base-color ls-minus-1px marquee-text"
                }
              >
                {" HR & Marketing Specialist "}
              </div>{" "}
              <div
                className={
                  "fs-300 xl-fs-250 md-fs-200 sm-fs-140 word-break-normal alt-font text-sliding-line bg-base-color ls-minus-1px marquee-text"
                }
              >
                {" HR & Marketing Specialist "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
      </div>{" "}
      <div id={"footerseond"}>
        <FooterSecond />
      </div>{" "}
      <div className={"scroll-progress d-none d-xxl-block"}>
        {" "}
        <a href={"#"} className={"scroll-top"} aria-label={"scroll"}>
          {" "}
          <span className={"scroll-text"}>{"Scroll"}</span>
          <span className={"scroll-line"}>
            <span className={"scroll-point"}></span>
          </span>{" "}
        </a>{" "}
      </div>{" "}
      <div className={"image-lightbox"} id={"imageLightbox"}>
        {" "}
        <button
          className={"image-lightbox-close"}
          id={"lightboxClose"}
          aria-label={"Close image"}
        >
          {" × "}
        </button>{" "}
        <img id={"lightboxImage"} src={""} alt={"Project Preview"} />{" "}
      </div>{" "}
    </>
  );
}
