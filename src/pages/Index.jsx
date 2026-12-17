import { css } from "../css.js";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
export default function Index() {
  return (
    <>
      {" "}
      <div id={"preloader"}>
        {" "}
        <div className={"loader"}>
          {" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"text"}>
            <span>{"Loading"}</span>
          </div>{" "}
          <div className={"line"}></div>{" "}
        </div>{" "}
      </div>{" "}
      <div id={"header"}>
        <Header />
      </div>{" "}
      <section
        className={
          "p-0 border-radius-6px full-screen md-h-600px sm-h-450px ipad-top-space-margin position-relative overflow-hidden"
        }
      >
        {" "}
        <div
          id={"particles-style-01"}
          className={"position-absolute h-100 top-0 left-0 w-100"}
          data-particle={"true"}
          data-particle-options={
            '{"particles":{"number":{"value":10,"density":{"enable":true,"value_area":800}},"color":{"value":["#000000", "#BEFF01"]},"shape":{"type":"circle","stroke":{"width":0,"color":"#000000"},"polygon":{"nb_sides":5},"image":{"src":"img/github.svg","width":100,"height":100}},"opacity":{"value":1,"random":false,"anim":{"enable":false,"speed":1,"opacity_min":0.1,"sync":false}},"size":{"value":4,"random":true,"anim":{"enable":false,"speed":40,"size_min":0.1,"sync":false}},"line_linked":{"enable":false,"distance":150,"color":"#ffffff","opacity":0.4,"width":1},"move":{"enable":true,"speed":6,"direction":"none","random":false,"straight":false,"out_mode":"out","bounce":false,"attract":{"enable":false,"rotateX":600,"rotateY":1200}}},"interactivity":{"detect_on":"canvas","events":{"onhover":{"enable":true,"mode":"repulse"},"onclick":{"enable":true,"mode":"push"},"resize":true},"modes":{"grab":{"distance":400,"line_linked":{"opacity":1}},"bubble":{"distance":400,"size":40,"duration":2,"opacity":8,"speed":3},"repulse":{"distance":200,"duration":0.4},"push":{"particles_nb":4},"remove":{"particles_nb":2}}},"retina_detect":true}'
          }
        ></div>{" "}
        <div className={"looping-wrapper md-h-100"}></div>{" "}
        <div
          className={
            "text-base-color absolute-middle-center banner-title fw-600 d-none d-md-inline-block"
          }
          data-anime={
            '{ "el": "lines", "translateX": [50, 0], "opacity": [0,1], "duration": 600, "delay": 0, "staggervalue": 300, "easing": "easeOutQuad" }'
          }
        >
          {" creative "}
        </div>{" "}
        <div className={"container h-100 position-relative"}>
          {" "}
          <div
            className={"row align-items-center justify-content-center h-100"}
          >
            {" "}
            <div className={"text-center"}>
              {" "}
              <div
                className={
                  "fs-120 lh-110 sm-fs-100 text-dark-gray fw-600 ls-minus-4px"
                }
              >
                {" Hello, I’m Arjun "}
              </div>{" "}
              <br />
              <br />{" "}
              <div
                className={
                  "fs-120 lh-110 sm-fs-100 text-dark-gray fw-600 ls-minus-4px"
                }
              >
                {" HR | People Analytics |Digital Innovation "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className={"p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div
            className={
              "row justify-content-center align-items-center flex-column flex-sm-row"
            }
            data-anime={
              '{ "el": "childs", "translateX": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
            }
          >
            {" "}
            <div
              className={
                "col-auto icon-with-text-style-08 md-mb-10px text-center text-md-start"
              }
            >
              {" "}
              <div
                className={
                  "feature-box feature-box-left-icon-middle d-inline-flex align-middle"
                }
              >
                {" "}
                <div className={"feature-box-icon me-5px"}>
                  {" "}
                  <br className={"mobile-br"} />{" "}
                  <i
                    className={"bi bi-patch-check-fill fs-15 text-dark-gray"}
                  ></i>{" "}
                </div>{" "}
                <div className={"feature-box-content"}>
                  {" "}
                  <br className={"mobile-br"} />{" "}
                  <span
                    className={
                      "fs-14 fw-600 text-dark-gray text-uppercase mobile-nowrap"
                    }
                  >
                    {" MBA HR & Marketing Student | Web Developer "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-auto md-mb-15px d-none d-md-flex"}>
              {" "}
              <span
                className={
                  "progress-step-separator bg-dark-gray w-100px lg-w-70px separator-line-1px d-block mx-auto"
                }
              ></span>{" "}
            </div>{" "}
            <div
              className={
                "col-auto icon-with-text-style-08 md-mb-10px text-center text-md-start"
              }
            >
              {" "}
              <div
                className={
                  "feature-box feature-box-left-icon-middle d-inline-flex align-middle"
                }
              >
                {" "}
                <div className={"feature-box-icon me-5px"}>
                  {" "}
                  <i
                    className={"bi bi-geo-alt-fill fs-15 text-dark-gray"}
                  ></i>{" "}
                </div>{" "}
                <div className={"feature-box-content"}>
                  {" "}
                  <span
                    className={"fs-14 fw-600 text-dark-gray text-uppercase"}
                  >
                    {"Located at trivandrum"}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-auto md-mb-15px d-none d-md-flex"}>
              {" "}
              <span
                className={
                  "progress-step-separator bg-dark-gray w-100px lg-w-70px separator-line-1px d-block mx-auto"
                }
              ></span>{" "}
            </div>{" "}
            <div
              className={
                "col-auto icon-with-text-style-08 text-center text-md-start"
              }
            >
              {" "}
              <div
                className={
                  "feature-box feature-box-left-icon-middle d-inline-flex align-middle"
                }
              >
                {" "}
                <div className={"feature-box-icon me-5px"}>
                  {" "}
                  <i
                    className={"bi bi-patch-check-fill fs-15 text-dark-gray"}
                  ></i>{" "}
                </div>{" "}
                <div className={"feature-box-content"}>
                  {" "}
                  <span
                    className={"fs-14 fw-600 text-dark-gray text-uppercase"}
                  >
                    {"1 Year Experience"}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className={"position-relative overflow-hidden section-dark"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row align-items-center position-relative"}>
            {" "}
            <div className={"col-lg-6"}>
              {" "}
              <div
                className={"outside-box-left-20 md-outside-box-left-0"}
                data-bottom-top={"transform:scale(1.1, 1.1)"}
                data-top-bottom={"transform:scale(1, 1)"}
              >
                {" "}
                <img src={"images/arjunimages/50.png"} alt={""} />{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={"col-lg-5 offset-lg-1 z-index-9 md-mt-35px"}
              data-anime={
                '{ "el": "childs", "translateX": [15, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
              }
            >
              {" "}
              <h1
                className={
                  "text-dark-gray fw-600 mb-40px md-mb-25px outside-box-left-15 md-outside-box-left-0 ls-minus-3px word-break-normal mobile-heading"
                }
              >
                {" "}
                <span ref={css("color: #fea76f !important")}>{"Brid"}</span>
                {"ging HR, "}
                <span ref={css("color: #fea76f !important")}>{"Mar"}</span>
                {"keting"}
                <span ref={css("color: #fea76f !important")}>{"&"}</span>
                {"Technology "}
              </h1>{" "}
              <p className={"lh-34 w-95 mb-30px lg-w-100 justify"}>
                {
                  " I am Arjun, an MBA (HR & Marketing) student with a background in Electronics and Communication Engineering, passionate about HR analytics, employee engagement, and AI-driven business solutions. I enjoy combining business strategy, marketing, and technology to create innovative digital solutions. I also have experience in web development with strong interests in teamwork, leadership, communication, and continuous learning. "
                }
              </p>{" "}
              <a
                href={"about.html"}
                className={
                  "btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700"
                }
              >
                <span className={"bg-base-color"}></span>
                {"About Me"}
              </a>{" "}
              <div
                className={
                  "outside-box-right-30 position-absolute right-0px bottom-minus-50px xl-outside-box-right-25 md-outside-box-right-0 d-none d-md-inline-block"
                }
              >
                {" "}
                <div
                  className={
                    "text-gradient-base-color fs-300 xl-fs-250 lg-fs-200 text-base-color fw-600 ls-minus-20px word-break-normal"
                  }
                  data-bottom-top={
                    "transform:scale(1, 1) translate3d(-362.193px, 80px, 0px);"
                  }
                  data-top-bottom={
                    "transform:scale(1, 1) translate3d(-362.193px, 80px, 0px);"
                  }
                >
                  {" about "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id={"expertise"} className={"p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"col-lg-5 text-center text-lg-start"}>
            {" "}
            <h2
              className={
                "text-dark-gray fw-600 mb-25px w-90 md-w-100 ls-minus-3px"
              }
            >
              {" Technical Expertise "}
            </h2>{" "}
          </div>{" "}
          <div
            className={
              "row row-cols-1 row-cols-lg-3 row-cols-md-2 m-0 justify-content-center"
            }
            data-anime={
              '{ "el": "childs", "translateY": [40, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
            }
          >
            {" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 01 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {"Python"}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Expertise in Python programming for building dynamic and efficient applications. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative mt-40px md-mt-0 hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 02 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {"MySQL"}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Proficiency in MySQL database management and query optimization. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 03 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {"HTML5"}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Skilled in creating semantic and responsive layouts using HTML5. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 04 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {"CSS"}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Expert in styling websites with CSS, including animations and transitions. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 05 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {"Bootstrap"}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Proficient in using Bootstrap for responsive and mobile-first web development. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 06 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {"Django"}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Experienced in building scalable web applications using Django framework. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 07 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {"JavaScript"}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Proficient in JavaScript for creating interactive and dynamic web pages. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 08 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {"React.js"}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Skilled in building dynamic user interfaces with React.js. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id={"expertise"} className={"p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"col-lg-5 text-center text-lg-start"}>
            {" "}
            <h2
              className={
                "text-dark-gray fw-600 mb-25px w-90 md-w-100 ls-minus-3px"
              }
            >
              {" HR Tools & Analytics "}
            </h2>{" "}
          </div>{" "}
          <div
            className={
              "row row-cols-1 row-cols-lg-3 row-cols-md-2 m-0 justify-content-center"
            }
            data-anime={
              '{ "el": "childs", "translateY": [40, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
            }
          >
            {" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 01 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Power BI "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Skilled in HR analytics, dashboard development, workforce reporting, data visualization, and employee insights using Power BI. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative mt-40px md-mt-0 hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 02 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Microsoft Excel "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Proficient in Excel for HR reporting, employee data management, payroll analysis, dashboards, PivotTables, formulas, and analytics. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 03 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Microsoft Word "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Experienced in preparing HR documents, policies, reports, employee letters, offer letters, and professional documentation. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 04 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Microsoft PowerPoint "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Skilled in creating professional HR presentations, management reports, training materials, and data-driven business presentations. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 05 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Zoho People "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Familiar with HRIS processes including employee records, attendance, leave management, onboarding, and workforce administration. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 06 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Zoho Payroll "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Familiar with payroll processes including salary management, deductions, payslips, payroll data, and employee compensation records. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 07 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" HR Analytics "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Applying data analytics to understand employee performance, attrition, attendance, compensation, recruitment, and workforce trends. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 10 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Canva "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Skilled in creating professional HR presentations, recruitment creatives, training materials, employee communication, and visual reports. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id={"expertise"} className={"p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"col-lg-5 text-center text-lg-start"}>
            {" "}
            <h2
              className={
                "text-dark-gray fw-600 mb-25px w-90 md-w-100 ls-minus-3px"
              }
            >
              {" Professional Skills "}
            </h2>{" "}
          </div>{" "}
          <div
            className={
              "row row-cols-1 row-cols-lg-3 row-cols-md-2 m-0 justify-content-center"
            }
            data-anime={
              '{ "el": "childs", "translateY": [40, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
            }
          >
            {" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 01 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" HR Data Analysis "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Skilled in analyzing employee and organizational data to support data-driven HR and business decisions. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative mt-40px md-mt-0 hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 02 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Employee Engagement "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Focused on understanding employee needs and supporting positive workplace experiences and engagement. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 03 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Organizational Development "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Interested in organizational growth, workplace culture, employee development, and performance improvement. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 04 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Workplace Communication "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Strong interpersonal and communication skills for professional interaction, collaboration, and employee relations. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 05 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Leadership & Teamwork "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Effective in teamwork, collaboration, leadership, and adapting to dynamic organizational environments. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 06 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Problem Solving "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Capable of identifying workplace challenges, evaluating situations, and developing practical solutions. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 07 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Critical Thinking "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Applying analytical and critical thinking to evaluate information and make effective workplace decisions. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 08 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" AI & Digital HR "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Interested in AI-driven HR solutions, HR technology, workforce intelligence, and digital transformation. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 09 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Presentation & Reporting "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Skilled in presenting HR insights, preparing reports, and communicating data-driven findings to stakeholders. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id={"hr-skills"} className={"p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"col-lg-5 text-center text-lg-start"}>
            {" "}
            <h2
              className={
                "text-dark-gray fw-600 mb-25px w-90 md-w-100 ls-minus-3px"
              }
            >
              {" HR Skills "}
            </h2>{" "}
          </div>{" "}
          <div
            className={
              "row row-cols-1 row-cols-lg-3 row-cols-md-2 m-0 justify-content-center"
            }
            data-anime={
              '{ "el": "childs", "translateY": [40, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
            }
          >
            {" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 01 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Recruitment & Talent Acquisition "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Understanding of sourcing, screening, interview coordination, candidate evaluation, selection, and onboarding processes. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative mt-40px md-mt-0 hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 02 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" HR Analytics "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Analyzing workforce data related to attrition, attendance, performance, compensation, and employee trends. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 03 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Employee Engagement "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Understanding employee engagement, satisfaction, feedback, and initiatives that support a positive workplace. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 04 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Performance Management "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Knowledge of KPI tracking, performance reviews, appraisal processes, feedback, and employee development. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 05 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Learning & Development "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Understanding training needs, employee development, learning initiatives, and workforce capability building. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 06 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Compensation & Payroll "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Familiar with salary structures, payroll data, deductions, payslips, compensation records, and payroll administration. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 07 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" HR Operations "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Understanding employee records, attendance, leave management, HR documentation, onboarding, and day-to-day HR administration. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 08 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" Organizational Behavior "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Knowledge of workplace behavior, organizational culture, employee motivation, and team dynamics. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col process-step-style-10 ps-5 pe-5 pt-3 pb-3 sm-mb-20px position-relative hover-box"
              }
            >
              {" "}
              <div
                className={
                  "process-step-icon-box position-absolute top-minus-15px left-25px md-left-0px"
                }
              >
                {" "}
                <div
                  className={
                    "number d-inline-block fs-90 fw-700 text-outline text-outline-color-extra-medium-gray"
                  }
                >
                  {" 09 "}
                </div>{" "}
              </div>{" "}
              <span
                className={
                  "fs-19 fw-600 text-dark-gray mb-5px d-block position-relative"
                }
              >
                {" HR Technology & HRIS "}
              </span>{" "}
              <div
                className={"position-relative pb-60px last-paragraph-no-margin"}
              >
                {" "}
                <p className={"lh-30 w-90 sm-w-100"}>
                  {
                    " Familiar with HR technology, HRIS platforms, employee information systems, and digital HR processes. "
                  }
                </p>{" "}
                <a
                  className={
                    "hover-content d-flex justify-content-center align-items-center icon-box w-45px h-45px rounded-circle bg-base-color border-2"
                  }
                >
                  {" "}
                  <i
                    className={
                      "feather icon-feather-arrow-right text-dark-gray icon-small"
                    }
                  ></i>{" "}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"best-paper-text"}>{"HR Internship"}</div>{" "}
      </section>{" "}
      <section className={"stack-box py-0 z-index-99"}>
        {" "}
        <div className={"stack-box-contain"}>
          {" "}
          <div
            className={
              "stack-item stack-item-01 bg-white lg-pt-8 lg-pb-8 md-pb-0"
            }
          >
            {" "}
            <div className={"stack-item-wrapper"}>
              {" "}
              <div
                className={"best-paper-award-wrapper d-none d-md-block md-mb-6"}
              ></div>{" "}
              <div className={"container-fluid px-0"}>
                {" "}
                <div
                  className={"row align-items-center full-screen md-h-auto g-0"}
                >
                  {" "}
                  <div
                    className={
                      "col-lg-6 position-relative overflow-hidden video-column"
                    }
                  >
                    {" "}
                    <video
                      id={"autoPlayVideo"}
                      className={"w-100 h-100 object-fit-cover"}
                      muted
                      loop
                      playsInline
                      preload={"metadata"}
                    >
                      {" "}
                      <source
                        src={"images/arjunimages/48.mp4"}
                        type={"video/mp4"}
                      />
                      {" Your browser does not support the video tag. "}
                    </video>{" "}
                    <div
                      className={"position-absolute right-0px bottom-minus-1px"}
                    >
                      {" "}
                      <div className={"vertical-title-center"}>
                        {" "}
                        <div
                          className={
                            "title fw-700 fs-15 alt-font text-uppercase text-dark-gray bg-white pt-30px pb-30px ps-10px pe-10px"
                          }
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div
                    className={
                      "col-lg-6 ps-12 pe-14 xxl-ps-8848 xxl-pe-10 xl-pe-8 lg-ps-6 lg-pe-4 md-p-50px sm-ps-30px sm-pe-30px position-relative align-self-center text-md-start text-center content-column"
                    }
                  >
                    {" "}
                    <div className={"mb-15px"}>
                      {" "}
                      <span
                        className={
                          "w-25px h-1px d-inline-block bg-base-color me-5px align-middle"
                        }
                      ></span>{" "}
                      <span
                        className={
                          "text-gradient-base-color fs-15 alt-font fw-700 ls-05px text-uppercase d-inline-block align-middle"
                        }
                      >
                        {" Recruitment & Talent Acquisition "}
                      </span>{" "}
                    </div>{" "}
                    <h1
                      className={
                        "text-dark-gray alt-font fw-600 ls-minus-4px mb-25px"
                      }
                    >
                      {" ElevatED. Smart Learning "}
                    </h1>{" "}
                    <p className={"w-95 md-w-100 mb-35px justify"}>
                      {
                        " Assisting in recruitment and talent acquisition activities including resume screening, candidate shortlisting, and interview coordination. Supporting workforce planning initiatives while gaining practical exposure to modern HR practices and organizational development. "
                      }
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={
              "stack-item stack-item-02 bg-linen md-pt-0 md-pb-0 desktop-only-section"
            }
          >
            {" "}
            <div className={"stack-item-wrapper"}>
              {" "}
              <div className={"container-fluid px-0"}>
                {" "}
                <div
                  className={
                    "row align-items-center full-screen2 md-h-auto g-0"
                  }
                >
                  {" "}
                  <div
                    className={
                      "col-lg-6 video-column-2 position-relative overflow-hidden"
                    }
                  >
                    {" "}
                    <br />
                    <br />
                    <br />
                    <br />{" "}
                    <video
                      id={"autoPlayVideo2"}
                      className={"video-element-2"}
                      muted
                      loop
                      playsInline
                      preload={"metadata"}
                    >
                      {" "}
                      <source
                        src={"images/arjunimages/46.mp4"}
                        type={"video/mp4"}
                      />{" "}
                    </video>{" "}
                    <div
                      className={"position-absolute right-0px bottom-minus-1px"}
                    >
                      {" "}
                      <div className={"vertical-title-center"}>
                        {" "}
                        <div
                          className={
                            "title fw-700 fs-15 alt-font text-uppercase text-dark-gray bg-linen pt-30px pb-30px ps-10px pe-10px"
                          }
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div
                    className={
                      "col-lg-6 content-column-2 ps-12 pe-14 xxl-ps-10 xxl-pe-10 xl-pe-8 lg-ps-6 lg-pe-4 md-p-50px sm-ps-30px sm-pe-30px position-relative align-self-center text-md-start text-center"
                    }
                  >
                    {" "}
                    <div className={"mb-15px"}>
                      {" "}
                      <span
                        className={
                          "w-25px h-1px d-inline-block bg-base-color me-5px align-middle"
                        }
                      ></span>{" "}
                      <span
                        className={
                          "text-gradient-base-color fs-15 alt-font fw-700 ls-05px text-uppercase d-inline-block align-middle"
                        }
                      >
                        {" HR Operations & Employee Onboarding "}
                      </span>{" "}
                    </div>{" "}
                    <h1
                      className={
                        "text-dark-gray alt-font fw-600 ls-minus-4px mb-25px employee-heading"
                      }
                    >
                      {" Employee "}
                      <br />
                      {"Management "}
                    </h1>{" "}
                    <p className={"w-95 md-w-100 mb-35px justify"}>
                      {
                        " Supporting employee onboarding and orientation programs for new hires while assisting with HR documentation, employee record management, and administrative processes. Contributing to efficient HR operations and seamless workforce integration. "
                      }
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={
              "stack-item stack-item-03 bg-white lg-pt-8 md-pb-0 md-pt-0 desktop-only-section"
            }
          >
            {" "}
            <div className={"stack-item-wrapper"}>
              {" "}
              <div className={"container-fluid px-0"}>
                {" "}
                <div
                  className={
                    "row align-items-center md-h-auto g-0 full-screen1"
                  }
                >
                  {" "}
                  <div
                    className={
                      "col-lg-6 p-0 m-0 position-relative overflow-hidden"
                    }
                  >
                    {" "}
                    <video
                      id={"autoPlayVideo3"}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload={"auto"}
                      ref={css(
                        "\n                      width: 100%;\n                      height: 100%;\n                      object-fit: cover;\n                      display: block;\n                    ",
                      )}
                    >
                      {" "}
                      <source
                        src={"images/arjunimages/47.mp4"}
                        type={"video/mp4"}
                      />{" "}
                    </video>{" "}
                    <div
                      className={"position-absolute right-0px bottom-minus-1px"}
                    >
                      {" "}
                      <div className={"vertical-title-center"}>
                        {" "}
                        <div
                          className={
                            "title fw-700 fs-15 alt-font text-uppercase text-dark-gray bg-white pt-30px pb-30px ps-10px pe-10px"
                          }
                        ></div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div
                    className={
                      "col-lg-6 ps-12 pe-14 xxl-ps-10 xxl-pe-10 xl-pe-8 lg-ps-6 lg-pe-4 md-p-50px sm-ps-30px sm-pe-30px sm-pb-0 position-relative align-self-center text-md-start text-center"
                    }
                  >
                    {" "}
                    <div className={"mb-15px"}>
                      {" "}
                      <span
                        className={
                          "w-25px h-1px d-inline-block bg-base-color me-5px align-middle"
                        }
                      ></span>{" "}
                      <span
                        className={
                          "text-gradient-base-color fs-15 alt-font fw-700 ls-05px text-uppercase d-inline-block align-middle"
                        }
                      >
                        {" Training & Employee Engagement "}
                      </span>{" "}
                    </div>{" "}
                    <h1
                      className={
                        "text-dark-gray alt-font fw-600 ls-minus-4px mb-25px"
                      }
                    >
                      {" Learning & Organizational Development "}
                    </h1>{" "}
                    <p className={"w-95 md-w-100 mb-35px justify"}>
                      {
                        " Contributing to training and development initiatives, employee engagement activities, and performance management processes. Supporting AI-driven learning programs and collaborating with teams on business development and human resource management activities. "
                      }
                    </p>{" "}
                    <a
                      href={"#"}
                      className={
                        "btn btn-large btn-dark-gray btn-switch-text btn-box-shadow fw-400"
                      }
                    >
                      {" "}
                    </a>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className={"pt-0 overflow-hidden"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row mb-5"}>
            {" "}
            <div
              className={
                "col-12 col-lg-6 text-center text-lg-start align-self-end"
              }
              data-anime={
                '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
              }
            >
              {" "}
              <h1
                className={
                  "text-dark-gray fw-600 mb-25px w-90 md-w-100 ls-minus-3px"
                }
              >
                {" Why Choose Me? "}
              </h1>{" "}
            </div>{" "}
            <div className={"col-12 col-lg-6 text-uppercase"}>
              {" "}
              <div className={"outside-box-right-20 position-relative"}>
                {" "}
                <div
                  className={
                    "position-absolute top-30px left-minus-150px z-index-9 md-left-0px d-lg-block d-none"
                  }
                  data-bottom-top={"transform: rotate(0deg) translateY(0)"}
                  data-top-bottom={"transform:rotate(50deg) translateY(0)"}
                >
                  {" "}
                  <img
                    src={"images/arjunimages/demo-design-agency-02.webp"}
                    className={"w-230px"}
                    alt={""}
                  />{" "}
                </div>{" "}
                <div
                  className={
                    "fs-350 xl-fs-300 lg-fs-250 xs-fs-170 lh-300 word-break-normal alt-font text-sliding-line bg-base-color ls-minus-5px why-me-heading"
                  }
                  data-bottom-top={
                    "transform:scale(1, 1) translate3d(-74.193px, -37px, 0px);"
                  }
                  data-top-bottom={
                    "transform:scale(1, 1) translate3d(-74.193px, -37px, 0px);"
                  }
                  ref={css("font-size: 100px !important")}
                >
                  {" Why Me? "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"row mb-8"}>
            {" "}
            <div
              className={"col-12"}
              data-anime={
                '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
              }
            >
              {" "}
              <div
                className={
                  "row g-0 align-items-center text-center text-sm-start"
                }
              >
                {" "}
                <div className={"col-12"}>
                  {" "}
                  <div
                    className={
                      "separator-line-5px w-100 bg-medium-gray opacity-3 bg-sliding-line"
                    }
                  ></div>{" "}
                </div>{" "}
                <div className={"col-sm-1 text-center xs-mt-20px"}>
                  {" "}
                  <img
                    src={"images/arjunimages/business.gif"}
                    className={"animated-gif-icon"}
                    alt={""}
                  />{" "}
                </div>{" "}
                <div className={"col-sm-3 offset-sm-1"}>
                  {" "}
                  <span className={"fw-600 text-dark-gray fs-22 ls-minus-05px"}>
                    {" Business & Technology "}
                  </span>{" "}
                </div>{" "}
                <div
                  className={
                    "col-sm-7 p-35px sm-p-25px xs-p-20px xs-pt-10px last-paragraph-no-margin"
                  }
                >
                  {" "}
                  <p className={"w-95 sm-w-100"}>
                    {
                      " Combining MBA knowledge in HR & Marketing with technical expertise to create smart and innovative digital solutions. "
                    }
                  </p>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={
                  "row g-0 align-items-center text-center text-sm-start"
                }
              >
                {" "}
                <div className={"col-12"}>
                  {" "}
                  <div
                    className={
                      "separator-line-5px w-100 bg-medium-gray opacity-3 bg-sliding-line"
                    }
                  ></div>{" "}
                </div>{" "}
                <div className={"col-sm-1 text-center xs-mt-20px"}>
                  {" "}
                  <img
                    src={"images/arjunimages/hr.gif"}
                    className={"animated-gif-icon"}
                    alt={""}
                  />{" "}
                </div>{" "}
                <div className={"col-sm-3 offset-sm-1"}>
                  {" "}
                  <span className={"fw-600 text-dark-gray fs-22 ls-minus-05px"}>
                    {" HR & Analytics "}
                  </span>{" "}
                </div>{" "}
                <div
                  className={
                    "col-sm-7 p-35px sm-p-25px xs-p-20px xs-pt-10px last-paragraph-no-margin"
                  }
                >
                  {" "}
                  <p className={"w-95 sm-w-100"}>
                    {
                      " Passionate about HR analytics, employee engagement, workplace communication, and AI-driven business strategies. "
                    }
                  </p>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={
                  "row g-0 align-items-center text-center text-sm-start"
                }
              >
                {" "}
                <div className={"col-12"}>
                  {" "}
                  <div
                    className={
                      "separator-line-5px w-100 bg-medium-gray opacity-3 bg-sliding-line"
                    }
                  ></div>{" "}
                </div>{" "}
                <div className={"col-sm-1 text-center xs-mt-20px"}>
                  {" "}
                  <img
                    src={"images/arjunimages/programmer.gif"}
                    className={"animated-gif-icon"}
                    alt={""}
                  />{" "}
                </div>{" "}
                <div className={"col-sm-3 offset-sm-1"}>
                  {" "}
                  <span className={"fw-600 text-dark-gray fs-22 ls-minus-05px"}>
                    {" Web Development "}
                  </span>{" "}
                </div>{" "}
                <div
                  className={
                    "col-sm-7 p-35px sm-p-25px xs-p-20px xs-pt-10px last-paragraph-no-margin"
                  }
                >
                  {" "}
                  <p className={"w-95 sm-w-100"}>
                    {
                      " Experienced in developing responsive and user-friendly web applications using modern technologies and frameworks. "
                    }
                  </p>{" "}
                </div>{" "}
                <div className={"col-12"}>
                  {" "}
                  <div
                    className={
                      "separator-line-5px w-100 bg-medium-gray opacity-3 bg-sliding-line"
                    }
                  ></div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"row justify-content-center"}
            data-anime={
              '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
            }
          >
            {" "}
            <div className={"col-12 col-xl-12 col-lg-10 text-center"}>
              {" "}
              <br />
              <br />{" "}
              <h3
                className={
                  "alt-font text-dark-gray d-inline-block align-middle text-uppercase mb-0 boldme"
                }
              >
                {" Empowering Businesses Through HR, AI & Digital Solutions. "}
                <a
                  href={
                    "https://wa.me/918848613225?text=Hello%2C%20I%27m%20interested%20in%20your%20profile%20"
                  }
                  className={"text-dark-gray text-decoration-line-bottom-thick"}
                  target={"_blank"}
                >
                  {" "}
                  <img
                    src={"images/arjunimages/click-here.gif"}
                    className={"whatsapp-gif"}
                    alt={"WhatsApp"}
                  />{" "}
                </a>{" "}
              </h3>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"best-paper-text"}>{"Awards & Honors"}</div>{" "}
      <section className={"stack-box py-0 z-index-99 desktop-awards-section"}>
        {" "}
        <div className={"stack-box-contain"}>
          {" "}
          <div
            className={
              "stack-item stack-item-01 bg-white lg-pt-8 lg-pb-8 md-pb-0"
            }
          >
            {" "}
            <div className={"stack-item-wrapper"}>
              {" "}
              <div
                className={"best-paper-award-wrapper d-none d-md-block md-mb-6"}
              ></div>{" "}
              <div className={"container-fluid px-0"}>
                {" "}
                <div
                  className={"row align-items-center full-screen md-h-auto g-0"}
                >
                  {" "}
                  <div
                    className={
                      "col-lg-6 position-relative overflow-hidden video-column"
                    }
                  >
                    {" "}
                    <img
                      id={"profileImage"}
                      className={"w-100 h-100 object-fit-cover"}
                      src={"images/arjunimages/52.jpg"}
                      alt={"Arjun Portfolio"}
                    />{" "}
                    <div
                      className={"position-absolute right-0px bottom-minus-1px"}
                    >
                      {" "}
                      <div className={"vertical-title-center"}></div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div
                    className={
                      "col-lg-6 ps-12 pe-14 xxl-ps-8848 xxl-pe-10 xl-pe-8 lg-ps-6 lg-pe-4 md-p-50px sm-ps-30px sm-pe-30px position-relative align-self-center text-md-start text-center content-column"
                    }
                  >
                    {" "}
                    <div className={"mb-15px"}>
                      {" "}
                      <span
                        className={
                          "w-25px h-1px d-inline-block bg-base-color me-5px align-middle"
                        }
                      ></span>{" "}
                      <span
                        className={
                          "text-gradient-base-color fs-15 alt-font fw-700 ls-05px text-uppercase d-inline-block align-middle"
                        }
                      >
                        {
                          " Best Paper Award – International Conference | 2026 | MBA "
                        }
                      </span>{" "}
                    </div>{" "}
                    <h1
                      className={
                        "text-dark-gray alt-font fw-600 ls-minus-400px mb-25px"
                      }
                    >
                      {" Best Paper Award – International Conference "}
                    </h1>{" "}
                    <p className={"w-95 md-w-100 mb-35px justify"}>
                      {
                        ' Awarded the Best Paper Award at the International Conference on "Tech-Driven Business Management: Navigating Challenges and Seizing Opportunities," organized by the Institute of Management in Kerala, University of Kerala. Presented the research paper titled "AI-Driven Early Detection of Quiet Cracking Through Work Behaviour and Communication Patterns for Enhancing Employee Performance." '
                      }
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"stack-item stack-item-02 bg-linen md-pt-0 md-pb-0"}>
            {" "}
            <div className={"stack-item-wrapper"}>
              {" "}
              <div className={"container-fluid px-0"}>
                {" "}
                <div
                  className={
                    "row align-items-center full-screen2 md-h-auto g-0"
                  }
                >
                  {" "}
                  <div
                    className={
                      "col-lg-6 video-column-2 position-relative overflow-hidden"
                    }
                  >
                    {" "}
                    <br />
                    <br />
                    <br />
                    <br />{" "}
                    <img
                      id={"profileImage"}
                      className={"w-100 h-100 object-fit-cover"}
                      src={"images/arjunimages/57.jpg"}
                      alt={"Arjun Portfolio"}
                    />{" "}
                    <div
                      className={"position-absolute right-0px bottom-minus-1px"}
                    >
                      {" "}
                      <div className={"vertical-title-center"}></div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div
                    className={
                      "col-lg-6 content-column-2 ps-12 pe-14 xxl-ps-10 xxl-pe-10 xl-pe-8 lg-ps-6 lg-pe-4 md-p-50px sm-ps-30px sm-pe-30px position-relative align-self-center text-md-start text-center"
                    }
                  >
                    {" "}
                    <div className={"mb-15px"}>
                      {" "}
                      <span
                        className={
                          "w-25px h-1px d-inline-block bg-base-color me-5px align-middle"
                        }
                      ></span>{" "}
                      <span
                        className={
                          "text-gradient-base-color fs-15 alt-font fw-700 ls-05px text-uppercase d-inline-block align-middle"
                        }
                        ref={css("white-space: nowrap")}
                      >
                        {" Best Paper Award | National Conference | MBA "}
                      </span>{" "}
                    </div>{" "}
                    <h1
                      className={
                        "text-dark-gray alt-font fw-600 ls-minus-400px mb-25px employee-heading"
                      }
                    >
                      {" Best Paper "}
                      <br />
                      {"Award National "}
                      <br />
                      {"Conference "}
                      <br />
                      {" 2026 "}
                    </h1>{" "}
                    <p className={"w-95 md-w-100 mb-35px justify"}>
                      {
                        ' Honoured to receive the Best Paper Award at the National Conference on "Embracing the Future by Integrating Innovation and Sustainability in Business Strategies,"organized by Asian School of Business (ASB), Trivandrum, on 24 July 2026, for presenting my research on an Explainable AI-driven workforce intelligence framework for the early detection of silent skill decay. '
                      }
                    </p>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"stack-box-contain mobile-only-awards"}>
        {" "}
        <div
          className={
            "stack-item stack-item-01 bg-white lg-pt-8 lg-pb-8 md-pb-0"
          }
        >
          {" "}
          <div className={"stack-item-wrapper"}>
            {" "}
            <div
              className={"best-paper-award-wrapper d-none d-md-block md-mb-6"}
            ></div>{" "}
            <div className={"container-fluid px-0"}>
              {" "}
              <div
                className={"row align-items-center full-screen md-h-auto g-0"}
              >
                {" "}
                <div
                  className={
                    "col-lg-6 position-relative overflow-hidden video-column"
                  }
                >
                  {" "}
                  <img
                    id={"profileImage"}
                    className={"w-100 h-100 object-fit-cover"}
                    src={"images/arjunimages/52.jpg"}
                    alt={"Arjun Portfolio"}
                  />{" "}
                </div>{" "}
                <div
                  className={
                    "col-lg-6 ps-12 pe-14 xxl-ps-8848 xxl-pe-10 xl-pe-8 lg-ps-6 lg-pe-4 md-p-50px sm-ps-30px sm-pe-30px position-relative align-self-center text-md-start text-center content-column"
                  }
                >
                  {" "}
                  <div className={"mb-15px"}>
                    {" "}
                    <span
                      className={
                        "w-25px h-1px d-inline-block bg-base-color me-5px align-middle"
                      }
                    ></span>{" "}
                    <span
                      className={
                        "text-gradient-base-color fs-15 alt-font fw-700 ls-05px text-uppercase d-inline-block align-middle"
                      }
                    >
                      {
                        " Best Paper Award – International Conference | 2026 | MBA "
                      }
                    </span>{" "}
                  </div>{" "}
                  <h1
                    className={
                      "text-dark-gray alt-font fw-600 ls-minus-400px mb-25px"
                    }
                  >
                    {" Best Paper Award – International Conference "}
                  </h1>{" "}
                  <p className={"w-95 md-w-100 mb-35px justify"}>
                    {
                      ' Awarded the Best Paper Award at the International Conference on "Tech-Driven Business Management: Navigating Challenges and Seizing Opportunities," organized by the Institute of Management in Kerala, University of Kerala. Presented the research paper titled "AI-Driven Early Detection of Quiet Cracking Through Work Behaviour and Communication Patterns for Enhancing Employee Performance." '
                    }
                  </p>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"stack-item stack-item-02 bg-linen md-pt-0 md-pb-0"}>
          {" "}
          <div className={"stack-item-wrapper"}>
            {" "}
            <div className={"container-fluid px-0"}>
              {" "}
              <div
                className={"row align-items-center full-screen2 md-h-auto g-0"}
              >
                {" "}
                <div
                  className={
                    "col-lg-6 video-column-2 position-relative overflow-hidden"
                  }
                >
                  {" "}
                  <br />
                  <br />
                  <br />
                  <br />{" "}
                  <img
                    id={"profileImage"}
                    className={"w-100 h-100 object-fit-cover"}
                    src={"images/arjunimages/57.jpg"}
                    alt={"Arjun Portfolio"}
                  />{" "}
                  <div
                    className={"position-absolute right-0px bottom-minus-1px"}
                  >
                    {" "}
                    <div className={"vertical-title-center"}></div>{" "}
                  </div>{" "}
                </div>{" "}
                <div
                  className={
                    "col-lg-6 content-column-2 ps-12 pe-14 xxl-ps-10 xxl-pe-10 xl-pe-8 lg-ps-6 lg-pe-4 md-p-50px sm-ps-30px sm-pe-30px position-relative align-self-center text-md-start text-center"
                  }
                >
                  {" "}
                  <div className={"mb-15px"}>
                    {" "}
                    <span
                      className={
                        "w-25px h-1px d-inline-block bg-base-color me-5px align-middle"
                      }
                    ></span>{" "}
                    <span
                      className={
                        "text-gradient-base-color fs-15 alt-font fw-700 ls-05px text-uppercase d-inline-block align-middle"
                      }
                    >
                      {" Best Paper Award | National Conference | MBA "}
                    </span>{" "}
                  </div>{" "}
                  <h1
                    className={
                      "text-dark-gray alt-font fw-600 ls-minus-400px mb-25px employee-heading"
                    }
                  >
                    {" Best Paper "}
                    <br />
                    {"Award National "}
                    <br />
                    {"Conference "}
                    <br />
                    {" 2026 "}
                  </h1>{" "}
                  <p className={"w-95 md-w-100 mb-35px justify"}>
                    {
                      ' Honoured to receive the Best Paper Award at the National Conference on "Embracing the Future by Integrating Innovation and Sustainability in Business Strategies,"organized by Asian School of Business (ASB), Trivandrum, on 24 July 2026, for presenting my research on an Explainable AI-driven workforce intelligence framework for the early detection of silent skill decay. '
                    }
                  </p>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"desktop-break"}>
        <br />
        <br />
        <br />
      </div>{" "}
      <section
        className={
          "p-0 full-screen ipad-top-space-margin position-relative overflow-hidden md-h-auto"
        }
      >
        {" "}
        <div className={"container-fluid p-0 h-100 position-relative"}>
          {" "}
          <div className={"row h-100 g-0"}>
            {" "}
            <div
              className={
                "col-xl-5 col-lg-6 d-flex justify-content-center flex-column ps-10 xxl-ps-5 xl-ps-2 md-ps-0 position-relative order-2 order-lg-1"
              }
            >
              {" "}
              <div
                className={
                  "vertical-title-center align-items-center w-75px justify-content-center position-absolute h-auto d-none d-md-flex"
                }
              >
                {" "}
                <div
                  className={
                    "title fs-16 alt-font text-dark-gray fw-700 text-uppercase ls-05px text-uppercase"
                  }
                  data-fancy-text={
                    '{ "opacity": [0, 1], "translateY": [50, 0], "filter": ["blur(20px)", "blur(0px)"], "string": [""], "duration": 400, "delay": 0, "speed": 50, "easing": "easeOutQuad" }'
                  }
                ></div>{" "}
              </div>{" "}
              <div
                className={
                  "border-start border-color-extra-medium-gray ps-60px ms-100px lg-ps-30px lg-ms-70px position-relative z-index-9 sm-ps-30px sm-pe-30px sm-ms-0 border-0"
                }
                data-anime={
                  '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
                }
              >
                {" "}
                <div
                  className={
                    "outside-box-left-35 md-outside-box-left-0 d-block md-mb-6 best-paper-mobile"
                  }
                >
                  {" "}
                  <div
                    className={
                      "fs-350arjun xl-fs-300 lg-fs-250 text-base-color fw-6004 ls1-minus-208848px word-break-normal"
                    }
                    data-bottom-top={
                      "transform:scale(1, 1) translate3d(414.577px, -13px, 5px)"
                    }
                    data-top-bottom={
                      "transform:scale(1, 1) translate3d(414.577px, -13px, 5px)"
                    }
                  >
                    {" Paper "}
                    <br />
                    {" Publication "}
                  </div>{" "}
                </div>{" "}
                <p className={"w-75 mb-35px lg-w-90 sm-w-100 justify"}>
                  {
                    " The smart medical dispenser uses digital image processing to identify and organize medications. It captures images of pills and deciphers them to ensure accurate dosage and timing, improving medication management, especially for patients with chronic diseases requiring multiple medications. "
                  }
                </p>{" "}
                <p className={"w-75 mb-35px lg-w-90 sm-w-100 justify"}>
                  {
                    " Research publications (03/2023 - 04/2023) Smart Medical Dispenser using Digital Image Processing - Arjun. IJFMR Volume 5, Issue 2, March-April 2023DOI:10.36948/ijfmr.2023.v05102.2755 "
                  }
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col-xl-7 col-lg-6 position-relative swiper-number-pagination-progress md-h-500px order-1 order-lg-2 md-mb-50px"
              }
            >
              {" "}
              <div
                className={
                  "swiper h-100 banner-slider magic-cursor drag-cursor"
                }
                data-slider-options={
                  '{ "slidesPerView": 1, "loop": true, "pagination": { "el": ".swiper-number-line-pagination", "clickable": true }, "navigation": { "nextEl": ".slider-one-slide-next-1", "prevEl": ".slider-one-slide-prev-1" }, "autoplay": { "delay": 4000, "stopOnLastSlide": true, "disableOnInteraction": false },"keyboard": { "enabled": true, "onlyInViewport": true }, "effect": "fade" }'
                }
                data-swiper-number-pagination-progress={"true"}
              >
                {" "}
                <div className={"swiper-wrapper"}>
                  {" "}
                  <div className={"swiper-slide"}>
                    {" "}
                    <div
                      className={
                        "position-absolute left-0px top-0px w-100 h-100 cover-background background-position-center-top custom-image-size"
                      }
                      ref={css(
                        '\n                      background-image: url("images/arjunimages/16.png");\n                    ',
                      )}
                    ></div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"desktop-break"}>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </div>{" "}
      <section className={"pb-0 pt-0 ps-2 pe-2 lg-pt-3 md-pt-7 sm-p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row align-items-end mb-6"}>
            {" "}
            <div className={"col-lg-9 col-md-8 d-flex"}>
              {" "}
              <div className={"outside-box-left-25 md-outside-box-left-50"}>
                {" "}
                <div
                  className={
                    "text-gradient-base-color fs-350arjun xl-fs-300 lg-fs-250 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-break-normal"
                  }
                  data-bottom-top={
                    "transform:scale(1, 1) translate3d(205.964px, -62px, 0px);"
                  }
                  data-top-bottom={
                    "transform:scale(1, 1) translate3d(205.964px, -62px, 0px);"
                  }
                >
                  {" MBA projects "}
                  <div
                    className={
                      "position-absolute right-minus-100px-arjun top-minus-120px-arjun z-index-9 md-w-200px d-none d-md-block"
                    }
                    data-anime={
                      '{ "translateY": [0, 0], "scale": [0.7, 1], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
                    }
                  >
                    {" "}
                    <img src={"images/arjunimages/36.png"} alt={""} />{" "}
                    <div
                      className={"absolute-middle-center w-100 z-index-minus-1"}
                    >
                      {" "}
                      <img src={"images/arjunimages/36.png"} alt={""} />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-lg-3 col-md-4 text-start text-md-end"}>
              {" "}
              <a
                href={"project.html#research-paper"}
                className={
                  "btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700 mb-50px sm-mb-0"
                }
              >
                {" "}
                <span className={"bg-base-color"}></span>
                {"Explore projects "}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"container-fluid"}>
          {" "}
          <div className={"row justify-content-center m-md-0"}>
            {" "}
            <div className={"col-12 filter-content"}>
              {" "}
              <ul
                className={
                  "portfolio-simple portfolio-wrapper grid-loading grid grid-4col xxl-grid-4col xl-grid-4col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col gutter-extra-large text-center"
                }
              >
                {" "}
                <li className={"grid-sizer"}></li>{" "}
                <li
                  className={"grid-item selected digital transition-inner-all"}
                >
                  {" "}
                  <div
                    className={"portfolio-box"}
                    data-bottom-top={"transform: translateY(40px)"}
                    data-top-bottom={"transform: translateY(-40px)"}
                  >
                    {" "}
                    <div
                      className={
                        "portfolio-image bg-medium-gray border-radius-6px"
                      }
                    >
                      {" "}
                      <a target={"_blank"}>
                        <img src={"images/arjunimages/stress.jpg"} alt={""} />
                      </a>{" "}
                    </div>{" "}
                    <div
                      className={
                        "portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px"
                      }
                    >
                      {" "}
                      <a
                        target={"_blank"}
                        className={"text-dark-gray text-dark-gray-hover fw-600"}
                      >
                        {
                          "AI-Driven Early Detection of Quiet Cracking through Work Behaviour and Communication Patterns for Enhancing Employee Performance "
                        }
                      </a>{" "}
                    </div>{" "}
                  </div>{" "}
                </li>{" "}
                <li
                  className={
                    "grid-item web selected branding transition-inner-all"
                  }
                >
                  {" "}
                  <div
                    className={"portfolio-box"}
                    data-bottom-top={"transform: translateY(-40px)"}
                    data-top-bottom={"transform: translateY(40px)"}
                  >
                    {" "}
                    <div
                      className={
                        "portfolio-image bg-medium-gray border-radius-6px"
                      }
                    >
                      {" "}
                      <a target={"_blank"}>
                        <img src={"images/arjunimages/loan.jpg"} alt={""} />
                      </a>{" "}
                    </div>{" "}
                    <div
                      className={
                        "portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px"
                      }
                    >
                      {" "}
                      <a
                        target={"_blank"}
                        className={"text-dark-gray text-dark-gray-hover fw-600"}
                      >
                        {
                          "Bridging the Gender Gap in FinTech: An Agentic AI Framework for Fair Loan Approval for Women. "
                        }
                      </a>{" "}
                    </div>{" "}
                  </div>{" "}
                </li>{" "}
                <li
                  className={
                    "grid-item web selected branding transition-inner-all"
                  }
                >
                  {" "}
                  <div
                    className={"portfolio-box"}
                    data-bottom-top={"transform: translateY(-40px)"}
                    data-top-bottom={"transform: translateY(40px)"}
                  >
                    {" "}
                    <div
                      className={
                        "portfolio-image bg-medium-gray border-radius-6px"
                      }
                    >
                      {" "}
                      <a target={"_blank"}>
                        <img src={"images/arjunimages/61.jpg"} alt={""} />
                      </a>{" "}
                    </div>{" "}
                    <div
                      className={
                        "portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px"
                      }
                    >
                      {" "}
                      <a
                        target={"_blank"}
                        className={"text-dark-gray text-dark-gray-hover fw-600"}
                      >
                        {
                          "An Explainable AI-Driven Workforce Intelligence Framework Integrating Reverse Psychology for Early Detection of Silent Skill Decay "
                        }
                      </a>{" "}
                    </div>{" "}
                  </div>{" "}
                </li>{" "}
                <li
                  className={
                    "grid-item web selected branding transition-inner-all"
                  }
                >
                  {" "}
                  <div
                    className={"portfolio-box"}
                    data-bottom-top={"transform: translateY(-40px)"}
                    data-top-bottom={"transform: translateY(40px)"}
                  >
                    {" "}
                    <div
                      className={
                        "portfolio-image bg-medium-gray border-radius-6px"
                      }
                    >
                      {" "}
                      <a target={"_blank"}>
                        <img src={"images/arjunimages/68.jpg"} alt={""} />
                      </a>{" "}
                    </div>{" "}
                    <div
                      className={
                        "portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px"
                      }
                    >
                      {" "}
                      <a
                        target={"_blank"}
                        className={"text-dark-gray text-dark-gray-hover fw-600"}
                      >
                        {
                          "An Explainable AI-Based Workforce Genome Engineering Framework Integrating Employee Digital DNA, Payroll DNA, Organizational DNA, and Workforce Digital Twins for Autonomous HR Decision Intelligence and Predicting Industry 5.0 Workforce Sustainability "
                        }
                      </a>{" "}
                    </div>{" "}
                  </div>{" "}
                </li>{" "}
              </ul>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"desktop-break"}>
        {" "}
        <br />
        <br /> <br /> <br />{" "}
      </div>{" "}
      <section className={"pb-0 pt-0 ps-2 pe-2 lg-pt-3 md-pt-7 sm-p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row align-items-end mb-6"}>
            {" "}
            <div className={"col-lg-9 col-md-8 d-flex"}>
              {" "}
              <div className={"outside-box-left-25 md-outside-box-left-50"}>
                {" "}
                <div
                  className={
                    "text-gradient-base-color fs-350arjun xl-fs-300 lg-fs-250 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-break-normal"
                  }
                  data-bottom-top={
                    "transform:scale(1, 1) translate3d(205.964px, -62px, 0px);"
                  }
                  data-top-bottom={
                    "transform:scale(1, 1) translate3d(205.964px, -62px, 0px);"
                  }
                >
                  {" Excel Analytics Projects "}
                  <div
                    className={
                      "position-absolute right-minus-100px-arjun top-minus-120px-arjun z-index-9 md-w-200px d-none d-md-block"
                    }
                    data-anime={
                      '{ "translateY": [0, 0], "scale": [0.7, 1], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
                    }
                  >
                    {" "}
                    <div
                      className={"absolute-middle-center w-100 z-index-minus-1"}
                    >
                      {" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-lg-3 col-md-4 text-start text-md-end"}>
              {" "}
              <a
                href={"project.html#excel"}
                className={
                  "btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700 mb-50px sm-mb-0"
                }
              >
                <span className={"bg-base-color"}></span>
                {"Explore projects"}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"container-fluid"}>
          {" "}
          <div className={"row justify-content-center m-md-0"}>
            {" "}
            <div className={"col-12 filter-content"}>
              {" "}
              <ul className="portfolio-simple portfolio-wrapper grid-loading grid grid-4col xxl-grid-4col xl-grid-4col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col gutter-extra-large text-center">
                <li className="grid-sizer"></li>

                <li className="grid-item selected digital transition-inner-all">
                  <div
                    className="portfolio-box"
                    data-bottom-top="transform: translateY(40px)"
                    data-top-bottom="transform: translateY(-40px)"
                  >
                    <div className="portfolio-image bg-medium-gray border-radius-6px">
                      <a target="_blank">
                        <img src="images/arjunimages/65.jpg" alt="" />
                      </a>
                    </div>
                    <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                      <a
                        target="_blank"
                        className="text-dark-gray text-dark-gray-hover fw-600"
                      >
                        Expenses Dashboard | FY 2025
                      </a>
                      <div>
                        <a
                          href="https://docs.google.com/spreadsheets/d/1Bs5yPYApgh8m-IVFawCGLI63_RUZI8So/edit?usp=sharing&ouid=112706619263358889657&rtpof=true&sd=true"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="excel-view-btn"
                        >
                          View Excel File
                        </a>
                      </div>
                    </div>
                  </div>
                </li>

                <li className="grid-item web selected branding transition-inner-all">
                  <div
                    className="portfolio-box"
                    data-bottom-top="transform: translateY(-40px)"
                    data-top-bottom="transform: translateY(40px)"
                  >
                    <div className="portfolio-image bg-medium-gray border-radius-6px">
                      <a target="_blank">
                        <img src="images/arjunimages/67.png" alt="" />
                      </a>
                    </div>
                    <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                      <a
                        target="_blank"
                        className="text-dark-gray text-dark-gray-hover fw-600"
                      >
                        HR Analytics Dashboard
                      </a>
                      <div>
                        <a
                          href="https://docs.google.com/spreadsheets/d/1wNPjG6RBTN8-lmEOdHTUBfXmVxwo3xxT/edit?usp=sharing&ouid=112706619263358889657&rtpof=true&sd=true"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="excel-view-btn"
                        >
                          View Excel File
                        </a>
                      </div>
                    </div>
                  </div>
                </li>

                <li className="grid-item web selected branding transition-inner-all">
                  <div
                    className="portfolio-box"
                    data-bottom-top="transform: translateY(-40px)"
                    data-top-bottom="transform: translateY(40px)"
                  >
                    <div className="portfolio-image bg-medium-gray border-radius-6px">
                      <a target="_blank">
                        <img src="images/arjunimages/69.png" alt="" />
                      </a>
                    </div>
                    <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                      <a
                        target="_blank"
                        className="text-dark-gray text-dark-gray-hover fw-600"
                      >
                        Customer Analytics Dashboard Using Google Gemini
                      </a>
                      <div>
                        <a
                          href="https://docs.google.com/spreadsheets/d/13hjXuVSliNxdq-RkFM0wWRB1Vhpx-nG4/edit?usp=sharing&ouid=112706619263358889657&rtpof=true&sd=true"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="excel-view-btn"
                        >
                          View Excel File
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"desktop-break"}>
        {" "}
        <br />
        <br /> <br /> <br />{" "}
      </div>{" "}
      <section className={"pb-0 pt-0 ps-2 pe-2 lg-pt-3 md-pt-7 sm-p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row align-items-end mb-6"}>
            {" "}
            <div className={"col-lg-9 col-md-8 d-flex"}>
              {" "}
              <div className={"outside-box-left-25 md-outside-box-left-50"}>
                {" "}
                <div
                  className={
                    "text-gradient-base-color fs-350arjun xl-fs-300 lg-fs-250 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-break-normal"
                  }
                  ref={css("white-space: nowrap")}
                  data-bottom-top={
                    "transform:scale(1, 1) translate3d(205.964px, -62px, 0px);"
                  }
                  data-top-bottom={
                    "transform:scale(1, 1) translate3d(205.964px, -62px, 0px);"
                  }
                >
                  {" Power BI Analytics "}
                  <br />
                  {"Projects "}
                  <div
                    className={
                      "position-absolute right-minus-100px-arjun top-minus-120px-arjun z-index-9 md-w-200px d-none d-md-block"
                    }
                    data-anime={
                      '{ "translateY": [0, 0], "scale": [0.7, 1], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
                    }
                  >
                    {" "}
                    <div
                      className={"absolute-middle-center w-100 z-index-minus-1"}
                    >
                      {" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-lg-3 col-md-4 text-start text-md-end"}>
              {" "}
              <a
                href={"project.html#powerbi"}
                className={
                  "btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700 mb-50px sm-mb-0"
                }
              >
                <span className={"bg-base-color"}></span>
                {"Explore projects"}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"container-fluid"}>
          {" "}
          <div className={"row justify-content-center m-md-0"}>
            {" "}
            <div className={"col-12 filter-content"}>
              {" "}
              <ul className="portfolio-simple portfolio-wrapper grid-loading grid grid-4col xxl-grid-4col xl-grid-4col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col gutter-extra-large text-center">
                <li className="grid-sizer"></li>

                <li className="grid-item selected digital transition-inner-all">
                  <div
                    className="portfolio-box"
                    data-bottom-top="transform: translateY(40px)"
                    data-top-bottom="transform: translateY(-40px)"
                  >
                    <div className="portfolio-image bg-medium-gray border-radius-6px">
                      <a target="_blank">
                        <img src="images/arjunimages/71.png" alt="" />
                      </a>
                    </div>
                    <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                      <a
                        target="_blank"
                        className="text-dark-gray text-dark-gray-hover fw-600"
                      >
                        Revenue & Sales Analytics Dashboard
                      </a>
                      <div>
                        <a
                          href="https://drive.google.com/file/d/1zU9PnYbjIC9NFqbAMCWXy1E2zrK7t-8F/view?usp=sharing"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="excel-view-btn powerbi-view-btn"
                        >
                          View Power BI Report
                        </a>
                      </div>
                    </div>
                  </div>
                </li>

                <li className="grid-item selected digital transition-inner-all">
                  <div
                    className="portfolio-box"
                    data-bottom-top="transform: translateY(40px)"
                    data-top-bottom="transform: translateY(-40px)"
                  >
                    <div className="portfolio-image bg-medium-gray border-radius-6px">
                      <a target="_blank">
                        <img src="images/arjunimages/70.png" alt="" />
                      </a>
                    </div>
                    <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                      <a
                        target="_blank"
                        className="text-dark-gray text-dark-gray-hover fw-600"
                      >
                        Sales Performance & Revenue Analytics Dashboard
                      </a>
                      <div>
                        <a
                          href="https://drive.google.com/file/d/1PGuCjPT_jRPO5mggkWfYoR344axCAtv7/view?usp=sharing"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="excel-view-btn powerbi-view-btn"
                        >
                          View Power BI Report
                        </a>
                      </div>
                    </div>
                  </div>
                </li>

                <li className="grid-item selected digital transition-inner-all">
                  <div
                    className="portfolio-box"
                    data-bottom-top="transform: translateY(40px)"
                    data-top-bottom="transform: translateY(-40px)"
                  >
                    <div className="portfolio-image bg-medium-gray border-radius-6px">
                      <a target="_blank">
                        <img src="images/arjunimages/77.jpg" alt="" />
                      </a>
                    </div>
                    <div className="portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px">
                      <a
                        target="_blank"
                        className="text-dark-gray text-dark-gray-hover fw-600"
                      >
                        HR Analytics Dashboard
                      </a>
                      <div>
                        <a
                          href="https://drive.google.com/file/d/1osEeSoyLhU2Qn3pZ8t5q6jKU-U2U3k7n/view?usp=sharing"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="excel-view-btn powerbi-view-btn"
                        >
                          View Power BI Report
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"desktop-break"}>
        {" "}
        <br />
        <br /> <br /> <br />{" "}
      </div>{" "}
      <section className={"pb-0 pt-0 ps-2 pe-2 lg-pt-3 md-pt-7 sm-p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row align-items-end mb-6"}>
            {" "}
            <div className={"col-lg-9 col-md-8 d-flex"}>
              {" "}
              <div className={"outside-box-left-25 md-outside-box-left-50"}>
                {" "}
                <div
                  className={
                    "text-gradient-base-color fs-350arjun xl-fs-300 lg-fs-250 text-base-color fw-600 ls-minus-20px-arjun1 position-relative d-inline-block word-break-normal"
                  }
                  data-bottom-top={
                    "transform:scale(1, 1) translate3d(205.964px, -62px, 0px);"
                  }
                  data-top-bottom={
                    "transform:scale(1, 1) translate3d(205.964px, -62px, 0px);"
                  }
                >
                  {" Code & Create "}
                  <div
                    className={
                      "position-absolute right-minus-100px-arjun top-minus-120px-arjun z-index-9 md-w-200px d-none d-md-block"
                    }
                    data-anime={
                      '{ "translateY": [0, 0], "scale": [0.7, 1], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
                    }
                  >
                    {" "}
                    <div
                      className={"absolute-middle-center w-100 z-index-minus-1"}
                    >
                      {" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-lg-3 col-md-4 text-start text-md-end"}>
              {" "}
              <a
                href={"project.html"}
                className={
                  "btn btn-large btn-expand-ltr text-dark-gray btn-rounded fw-700 mb-50px sm-mb-0"
                }
              >
                <span className={"bg-base-color"}></span>
                {"Explore projects"}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"container-fluid"}>
          {" "}
          <div className={"row justify-content-center m-md-0"}>
            {" "}
            <div className={"col-12 filter-content"}>
              {" "}
              <ul
                className={
                  "portfolio-simple portfolio-wrapper grid-loading grid grid-4col xxl-grid-4col xl-grid-4col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col gutter-extra-large text-center"
                }
              >
                {" "}
                <li className={"grid-sizer"}></li>{" "}
                <li
                  className={
                    "grid-item web selected branding transition-inner-all"
                  }
                >
                  {" "}
                  <div
                    className={"portfolio-box"}
                    data-bottom-top={"transform: translateY(-40px)"}
                    data-top-bottom={"transform: translateY(40px)"}
                  >
                    {" "}
                    <div
                      className={
                        "portfolio-image bg-medium-gray border-radius-6px"
                      }
                    >
                      {" "}
                      <a
                        href={
                          "https://github.com/ARJUN-8848/django_student_study_portal"
                        }
                        target={"_blank"}
                      >
                        <img src={"images/arjunimages/7.jpg"} alt={""} />
                      </a>{" "}
                    </div>{" "}
                    <div
                      className={
                        "portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px"
                      }
                    >
                      {" "}
                      <a
                        href={
                          "https://github.com/ARJUN-8848/django_student_study_portal"
                        }
                        target={"_blank"}
                        className={"text-dark-gray text-dark-gray-hover fw-600"}
                      >
                        {"Student Study Portal"}
                      </a>{" "}
                      <span
                        className={
                          "d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"
                        }
                      ></span>{" "}
                      <div className={"d-inline-block"}>
                        {"Python & Django"}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </li>{" "}
                <li
                  className={
                    "grid-item web digital selected branding transition-inner-all"
                  }
                >
                  {" "}
                  <div
                    className={"portfolio-box"}
                    data-bottom-top={"transform: translateY(40px)"}
                    data-top-bottom={"transform: translateY(-40px)"}
                  >
                    {" "}
                    <div
                      className={
                        "portfolio-image bg-medium-gray border-radius-6px"
                      }
                    >
                      {" "}
                      <a
                        href={
                          "https://github.com/ARJUN-8848/Django-Ecommerce-Project"
                        }
                        target={"_blank"}
                      >
                        <img src={"images/arjunimages/8.jpg"} alt={""} />
                      </a>{" "}
                    </div>{" "}
                    <div
                      className={
                        "portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px"
                      }
                    >
                      {" "}
                      <a
                        href={
                          "https://github.com/ARJUN-8848/Django-Ecommerce-Project"
                        }
                        target={"_blank"}
                        className={"text-dark-gray text-dark-gray-hover fw-600"}
                      >
                        {"Django Ecommerce Project"}
                      </a>{" "}
                      <span
                        className={
                          "d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"
                        }
                      ></span>{" "}
                      <div className={"d-inline-block"}>
                        {" HTML5, CSS, Bootstrap, Django, Python "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </li>{" "}
                <li
                  className={"grid-item selected digital transition-inner-all"}
                >
                  {" "}
                  <div
                    className={"portfolio-box"}
                    data-bottom-top={"transform: translateY(-20px)"}
                    data-top-bottom={"transform: translateY(-80px)"}
                  >
                    {" "}
                    <div
                      className={
                        "portfolio-image bg-medium-gray border-radius-6px"
                      }
                    >
                      {" "}
                      <a
                        href={
                          "https://github.com/ARJUN-8848/chat_app_using_react_django.git"
                        }
                        target={"_blank"}
                      >
                        <img src={"images/arjunimages/29.png"} alt={""} />
                      </a>{" "}
                    </div>{" "}
                    <div
                      className={
                        "portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px"
                      }
                    >
                      {" "}
                      <a
                        href={
                          "https://github.com/ARJUN-8848/chat_app_using_react_django.git"
                        }
                        target={"_blank"}
                        className={"text-dark-gray text-dark-gray-hover fw-600"}
                      >
                        {"Django-React Real Time Chat App "}
                      </a>{" "}
                      <span
                        className={
                          "d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"
                        }
                      ></span>{" "}
                      <div className={"d-inline-block"}>
                        {"Django-React"}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </li>{" "}
                <li className={"grid-item web branding transition-inner-all"}>
                  {" "}
                  <div
                    className={"portfolio-box"}
                    data-bottom-top={"transform: translateY(-40px)"}
                    data-top-bottom={"transform: translateY(40px)"}
                  >
                    {" "}
                    <div
                      className={
                        "portfolio-image bg-medium-gray border-radius-6px"
                      }
                    >
                      {" "}
                      <a
                        href={"https://github.com/ARJUN-8848/blogwebsite"}
                        target={"_blank"}
                      >
                        <img src={"images/arjunimages/26.jpg"} alt={""} />
                      </a>{" "}
                    </div>{" "}
                    <div
                      className={
                        "portfolio-caption pt-35px pb-35px md-pt-25px md-pb-25px"
                      }
                    >
                      {" "}
                      <a
                        href={"https://github.com/ARJUN-8848/blogwebsite"}
                        target={"_blank"}
                        className={"text-dark-gray text-dark-gray-hover fw-600"}
                      >
                        {" Django blog with admin customization"}
                      </a>{" "}
                      <span
                        className={
                          "d-inline-block align-middle w-10px separator-line-1px bg-light-gray ms-10px me-10px"
                        }
                      ></span>{" "}
                      <div className={"d-inline-block"}>{"Design"}</div>{" "}
                    </div>{" "}
                  </div>{" "}
                </li>{" "}
              </ul>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section>
        {" "}
        <div className={"container"}>
          {" "}
          <div
            className={"row"}
            data-anime={
              '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
            }
          >
            {" "}
            <div className={"col-lg-5 text-center text-lg-start"}>
              {" "}
              <h2
                className={
                  "text-dark-gray fw-600 mb-25px w-90 md-w-100 ls-minus-3px"
                }
              >
                {" B.Tech Project "}
              </h2>{" "}
              <div
                className={
                  "bg-dark-gray border-radius-100px fs-12 text-white ps-25px pe-25px d-inline-block text-uppercase fw-500 mb-10 ls-05px md-mb-30px"
                }
              >
                {" SMART MEDICAL DISPENSER USING DIGITAL IMAGE "}
                <br />
                {"PROCESSING "}
              </div>{" "}
              <div
                className={
                  "outside-box-left-35 md-outside-box-left-0 d-none d-md-block md-mb-6"
                }
              >
                {" "}
                <div
                  className={
                    "fs-350 xl-fs-300 lg-fs-250 text-base-color fw-600 ls-minus-20px word-break-normal"
                  }
                  data-bottom-top={
                    "transform:scale(1, 1) translate3d(317.5768px, 0px, 0px);"
                  }
                  data-top-bottom={
                    "transform:scale(1, 1) translate3d(317.5768px, 0px, 0px);"
                  }
                >
                  {" Btech "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-lg-6 offset-lg-1 text-center text-lg-start"}>
              {" "}
              <p
                className={
                  "w-85 lg-w-100 mb-40px mt-10 md-mt-0 md-mb-25px justify"
                }
              >
                {
                  " A Python-based Smart Dispenser employs OpenCV and the Python Imaging Library for precise pill organization, ensuring accurate dispensing by cross-referencing images with prescriptions. This system enhances image recognition, promoting patient safety through advanced medication organization. Tools Used: Python, OpenCV, Python Imaging Library "
                }
              </p>{" "}
              <div className={"text-center"}>
                {" "}
                <h3>{"Tools Used"}</h3>{" "}
              </div>{" "}
              <div className={"row border-top border-color-dark-gray g-0"}>
                {" "}
                <div className={"col-2 text-center align-self-center"}>
                  {" "}
                  <span className={"text-dark-gray fs-14 fw-600"}>
                    {"1"}
                  </span>{" "}
                </div>{" "}
                <div
                  className={
                    "col-8 last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px border-start border-color-dark-gray"
                  }
                >
                  {" "}
                  <p className={"ls-minus-05px"}>
                    {" "}
                    <span className={"fw-600 text-dark-gray"}>
                      {"Python"}
                    </span>{" "}
                  </p>{" "}
                </div>{" "}
                <div className={"col-2 align-self-center text-center"}>
                  {" "}
                  <span className={"text-dark-gray fs-14 fw-600"}></span>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"row border-top border-color-dark-gray g-0"}>
                {" "}
                <div className={"col-2 text-center align-self-center"}>
                  {" "}
                  <span className={"text-dark-gray fs-14 fw-600"}>
                    {"2"}
                  </span>{" "}
                </div>{" "}
                <div
                  className={
                    "col-8 last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px border-start border-color-dark-gray"
                  }
                >
                  {" "}
                  <p className={"ls-minus-05px"}>
                    {" "}
                    <span className={"fw-600 text-dark-gray"}>
                      {"Open CV"}
                    </span>{" "}
                  </p>{" "}
                </div>{" "}
                <div className={"col-2 align-self-center text-center"}>
                  {" "}
                  <span className={"text-dark-gray fs-14 fw-600"}></span>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"row border-top border-color-dark-gray g-0"}>
                {" "}
                <div className={"col-2 text-center align-self-center"}>
                  {" "}
                  <span className={"text-dark-gray fs-14 fw-600"}>
                    {"3"}
                  </span>{" "}
                </div>{" "}
                <div
                  className={
                    "col-8 last-paragraph-no-margin ps-30px pe-30px pt-15px pb-15px border-start border-color-dark-gray"
                  }
                >
                  {" "}
                  <p className={"ls-minus-05px"}>
                    {" "}
                    <span className={"fw-600 text-dark-gray"}>
                      {"Python Imaging Library"}
                    </span>{" "}
                  </p>{" "}
                </div>{" "}
                <div className={"col-2 align-self-center text-center"}>
                  {" "}
                  <span className={"text-dark-gray fs-14 fw-600"}></span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <br />{" "}
      <div className={"container-fluid overlap-section"}>
        {" "}
        <div
          className={"row position-relative mb-4"}
          data-anime={
            '{ "translateY": [0, 0], "opacity": [0,1], "duration": 1200, "delay": 0, "staggervalue": 150, "easing": "easeOutQuad" }'
          }
        >
          {" "}
          <div
            className={"col swiper swiper-width-auto text-center"}
            data-slider-options={
              '{ "slidesPerView": "auto", "spaceBetween":50, "speed": 10000, "loop": true, "pagination": { "el": ".slider-four-slide-pagination-2", "clickable": false }, "allowTouchMove": false, "autoplay": { "delay":0, "disableOnInteraction": false }, "navigation": { "nextEl": ".slider-four-slide-next-2", "prevEl": ".slider-four-slide-prev-2" }, "keyboard": { "enabled": true, "onlyInViewport": true }, "effect": "slide" }'
            }
          >
            {" "}
            <div className={"swiper-wrapper marquee-slide"}>
              {" "}
              <div className={"swiper-slide"}>
                {" "}
                <div
                  className={
                    "fs-150 ls-minus-2px alt-font text-outline text-outline-color-base-color"
                  }
                >
                  {" Expertise "}
                </div>{" "}
              </div>{" "}
              <div className={"swiper-slide"}>
                {" "}
                <div className={"fs-150 ls-minus-2px alt-font text-dark-gray"}>
                  {" Specialization "}
                </div>{" "}
              </div>{" "}
              <div className={"swiper-slide"}>
                {" "}
                <div
                  className={
                    "fs-150 ls-minus-2px alt-font text-outline text-outline-color-base-color"
                  }
                >
                  {" Proficiency "}
                </div>{" "}
              </div>{" "}
              <div className={"swiper-slide"}>
                {" "}
                <div className={"fs-150 ls-minus-2px alt-font text-dark-gray"}>
                  {" Creativity "}
                </div>{" "}
              </div>{" "}
              <div className={"swiper-slide"}>
                {" "}
                <div
                  className={
                    "fs-150 ls-minus-2px alt-font text-outline text-outline-color-base-color"
                  }
                >
                  {" Versatility "}
                </div>{" "}
              </div>{" "}
              <div className={"swiper-slide"}>
                {" "}
                <div className={"fs-150 ls-minus-2px alt-font text-dark-gray"}>
                  {" Innovation "}
                </div>{" "}
              </div>{" "}
              <div className={"swiper-slide"}>
                {" "}
                <div
                  className={
                    "fs-150 ls-minus-2px alt-font text-outline text-outline-color-base-color"
                  }
                >
                  {" Experience "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <section
        className={
          "pb-4 sm-pt-30px sm-pb-40px overflow-hidden position-relative"
        }
      >
        {" "}
        <div className={"container"}>
          {" "}
          <div
            className={"row"}
            data-anime={
              '{ "el": "childs", "translateY": [0, 0], "opacity": [0,1], "duration": 500, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
            }
          >
            {" "}
            <div className={"col-sm-5 text-center text-sm-start"}>
              {" "}
              <div
                className={
                  "outside-box-left-25arjun xl-outside-box-left-10 sm-outside-box-left-0"
                }
              >
                {" "}
                <div
                  className={
                    "fs-350arjun1 xl-fs-250 lg-fs-200 md-fs-170 sm-fs-100 text-dark-gray fw-600 ls-minus-20px word-break-normal d-none d-sm-block"
                  }
                >
                  {" Professionally "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-sm-7 text-center text-sm-end"}>
              {" "}
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />{" "}
              <div className={"outside-box-right-5 sm-outside-box-right-0"}>
                {" "}
                <div
                  className={
                    "text-gradient-base-color fs-350arjun1 xl-fs-250 lg-fs-200 md-fs-170 sm-fs-100 text-base-color fw-600 ls-minus-20px position-relative d-inline-block word-break-normal d-none d-sm-block"
                  }
                >
                  {" Ready "}
                  <div
                    className={
                      "position-absolute left-minus-140px top-minus-140px z-index-9 xl-left-minus-110px top-minus-140px xl-top-minus-100px md-top-minus-90px z-index-9 xl-w-230px md-w-200px d-none d-md-block"
                    }
                    data-anime={
                      '{ "translateY": [-15, 0], "scale": [0.5, 1], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
                    }
                  >
                    {" "}
                    <img
                      src={"images/arjunimages/demo-design-agency-03.webp"}
                      alt={""}
                    />{" "}
                    <div
                      className={"absolute-middle-center w-100 z-index-minus-1"}
                    >
                      {" "}
                      <img
                        src={"images/arjunimages/demo-design-agency-03.webp"}
                        alt={""}
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <div id={"footer"}>
        <Footer />
      </div>{" "}
      <div
        className={"sticky-wrap z-index-1 d-none d-xl-inline-block"}
        data-animation-delay={"100"}
        data-shadow-animation={"true"}
      >
        {" "}
        <div className={"elements-social social-icon-style-10"}>
          {" "}
          <ul className={"small-icon dark fw-600"}>
            {" "}
            <li className={"fs-18"}>
              {" Follow us "}
              <span
                className={
                  "separator-line-1px w-30px bg-dark-gray d-inline-block align-middle ms-15px"
                }
              ></span>{" "}
            </li>{" "}
            <li>
              {" "}
              <a
                className={"whatsapp"}
                href={
                  "https://wa.me/918848613225?text=Hello%20Arjun,%20I%20would%20like%20to%20get%20in%20touch%20with%20you"
                }
                target={"_blank"}
                aria-label={"WhatsApp"}
              >
                {" "}
                <img src={"images/arjunimages/62.png"} alt={"WhatsApp"} />{" "}
              </a>{" "}
            </li>{" "}
            <li>
              {" "}
              <a
                className={"gmail"}
                href={"mailto:arju8848613225@gmail.com"}
                aria-label={"Email"}
              >
                {" "}
                <img src={"images/arjunimages/63.png"} alt={"Gmail"} />{" "}
              </a>{" "}
            </li>{" "}
            <li>
              {" "}
              <a
                className={"linkedin"}
                href={"https://www.linkedin.com/in/arjun-s-9112062a4/"}
                target={"_blank"}
                aria-label={"LinkedIn"}
              >
                {" "}
                <img src={"images/arjunimages/64.png"} alt={"LinkedIn"} />{" "}
              </a>{" "}
            </li>{" "}
          </ul>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"scroll-progress d-none d-xxl-block"}>
        {" "}
        <a href={"#"} className={"scroll-top"} aria-label={"scroll"}>
          {" "}
          <span className={"scroll-text"}>{"Scroll to top"}</span>
          <span className={"scroll-line"}>
            <span className={"scroll-point"}></span>
          </span>{" "}
        </a>{" "}
      </div>{" "}
    </>
  );
}
