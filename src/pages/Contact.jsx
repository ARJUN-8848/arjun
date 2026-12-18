import { css } from "../css.js";
import Header from "../components/Header.jsx";
import FooterSecond from "../components/FooterSecond.jsx";
export default function Contact() {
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
                  {" contact "}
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
                    " I'm here to answer any questions you may have. Let me help you get your project started. "
                  }
                </h2>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"pt-0"}>
          {" "}
          <div className={"container"}>
            {" "}
            <div
              className={
                "row row-cols-1 row-cols-md-3 row-cols-sm-2 justify-content-center"
              }
              data-anime={
                '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 600, "delay":0, "staggervalue": 300, "easing": "easeOutQuad" }'
              }
            >
              {" "}
              <div className={"col md-mb-30px text-center text-sm-start"}>
                {" "}
                <span className={"fs-15 text-uppercase fw-500 d-block"}>
                  {"Have questions?"}
                </span>{" "}
                <a
                  href={"mailto:arju8848613225@gmail.com"}
                  className={
                    "fs-22 ls-minus-05px text-dark-gray fw-500 btn btn-link-gradient expand text-transform-none"
                  }
                >
                  {"arju8848613225@gmail.com"}
                  <span className={"bg-dark-gray"}></span>
                </a>{" "}
              </div>{" "}
              <div className={"col md-mb-30px text-center text-sm-start"}>
                {" "}
                <span className={"fs-15 text-uppercase fw-500 d-block"}>
                  {"Call Me"}
                </span>{" "}
                <a
                  href={"tel:+918848613225"}
                  className={
                    "fs-22 ls-minus-05px text-dark-gray fw-500 btn btn-link-gradient expand text-transform-none"
                  }
                >
                  {"+91 88486 13225"}
                  <span className={"bg-dark-gray"}></span>
                </a>{" "}
              </div>{" "}
              <div className={"col text-center text-sm-start"}>
                {" "}
                <span className={"fs-15 text-uppercase fw-500 d-block"}>
                  {"Location"}
                </span>{" "}
                <a
                  href={"https://maps.app.goo.gl/n7VMD7jjQdh8pgtd7"}
                  target={"_blank"}
                  className={
                    "fs-22 ls-minus-05px text-dark-gray fw-500 btn btn-link-gradient expand text-transform-none"
                  }
                >
                  {"Trivandrum, Kerala"}
                  <span className={"bg-dark-gray"}></span>
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"position-relative py-0"}>
          {" "}
          <div className={"container-fluid"}>
            {" "}
            <div className={"row justify-content-center"}>
              {" "}
              <div className={"col-12"}>
                {" "}
                <div
                  className={"one-half-screen h-600px sm-small-screen"}
                  data-parallax-background-ratio={"0.5"}
                  ref={css("background-image: url(images/arjunimages/25.jpg)")}
                ></div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          className={"background-repeat position-relative py-0"}
          data-anime={
            '{ "el": "childs", "translateY": [30, 0], "opacity": [0,1], "duration": 800, "delay": 200, "staggervalue": 300, "easing": "easeOutQuad" }'
          }
        >
          {" "}
          <div
            className={
              "container-fluid overlap-section overlap-section-three-fourth"
            }
          >
            {" "}
            <div
              className={"row justify-content-center overflow-hidden sm-mx-0"}
            >
              {" "}
              <div
                className={
                  "col-xxl-7 col-md-10 col-sm-12 tab-style-04 bg-base-color p-6 pt-4 sm-pt-6 position-relative overflow-hidden"
                }
              >
                {" "}
                <ul
                  className={
                    "nav nav-tabs border-0 justify-content-center text-uppercase fw-600 mb-7 sm-mb-5 fs-26"
                  }
                >
                  {" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a
                      className={"nav-link"}
                      href={"https://github.com/ARJUN-8848"}
                      target={"_blank"}
                    >
                      {" "}
                      <i className={"fab fa-github"}></i>
                      <span className={"tab-border bg-dark-gray"}></span>{" "}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a
                      className={"nav-link"}
                      href={"https://www.linkedin.com/in/arjun-s-9112062a4/"}
                      target={"_blank"}
                    >
                      {" "}
                      <i className={"fab fa-linkedin"}></i>
                      <span className={"tab-border bg-dark-gray"}></span>{" "}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a
                      className={"nav-link"}
                      href={"https://wa.me/918848613225"}
                      target={"_blank"}
                    >
                      {" "}
                      <i className={"fab fa-whatsapp"}></i>
                      <span className={"tab-border bg-dark-gray"}></span>{" "}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a
                      className={"nav-link"}
                      href={"mailto:arju8848613225@gmail.com"}
                      target={"_blank"}
                    >
                      {" "}
                      <i className={"fas fa-envelope"}></i>
                      <span className={"tab-border bg-dark-gray"}></span>{" "}
                    </a>{" "}
                  </li>{" "}
                </ul>{" "}
                <div className={"tab-content"}>
                  {" "}
                  <div
                    className={"tab-pane fade in active show"}
                    id={"tab_five1"}
                  >
                    {" "}
                    <div
                      className={
                        "row align-items-center justify-content-center"
                      }
                    >
                      {" "}
                      <div className={"col-lg-7 col-md-6 sm-mb-30px"}>
                        {" "}
                        <iframe
                          src={
                            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7891.900932509691!2d76.9934421!3d8.5041907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05ba6b3cfe5147%3A0xd56366883b6f0fc3!2sThirumala%2C%20Thiruvananthapuram%2C%20Kerala%20695006!5e0!3m2!1sen!2sin!4v1725810106584!5m2!1sen!2sin"
                          }
                          width={"100%"}
                          height={"450"}
                          ref={css("border: 0; border-radius: 15px")}
                          allowFullScreen
                          loading={"lazy"}
                          referrerPolicy={"no-referrer-when-downgrade"}
                        >
                          {" "}
                        </iframe>{" "}
                      </div>{" "}
                      <div className={"col-lg-5 col-md-6"}>
                        {" "}
                        <div
                          className={
                            "ps-50px sm-ps-0 text-center text-md-start text-dark-gray"
                          }
                        >
                          {" "}
                          <span className={"fs-19 fw-600 mb-5px d-block"}>
                            {"Location"}
                          </span>{" "}
                          <p className={"mb-15px w-90 md-w-100"}>
                            {" Trivandrum-695006, Kerala "}
                          </p>{" "}
                          <div className={"text-left"}>
                            {" "}
                            <a
                              href={"https://maps.app.goo.gl/wWMyWMJrGoxpfPGT8"}
                              target={"_blank"}
                              className={
                                "fw-600 text-dark-gray text-dark-gray-hover"
                              }
                            >
                              {" "}
                              <span>
                                <i
                                  className={
                                    "feather icon-feather-map-pin me-5px"
                                  }
                                ></i>
                                {"View on google map"}
                              </span>{" "}
                            </a>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className={"tab-pane fade in"} id={"tab_five2"}>
                    {" "}
                    <div
                      className={
                        "row align-items-center justify-content-center"
                      }
                    >
                      {" "}
                      <div className={"col-lg-7 col-md-6 sm-mb-30px"}>
                        {" "}
                        <img
                          src={"https://via.placeholder.com/600x410"}
                          alt={""}
                          className={"w-100"}
                        />{" "}
                      </div>{" "}
                      <div className={"col-lg-5 col-md-6"}>
                        {" "}
                        <div
                          className={
                            "ps-50px sm-ps-0 text-center text-md-start text-dark-gray"
                          }
                        >
                          {" "}
                          <span className={"fs-19 fw-600 mb-5px d-block"}>
                            {"Crafto - New York"}
                          </span>{" "}
                          <p className={"mb-15px w-90 md-w-100"}>
                            {
                              " 27 Eden walk eden centre, Orchard view, New York, USA "
                            }
                          </p>{" "}
                          <div className={"w-100"}>
                            {" "}
                            <span className={"fw-600"}>{"E:"}</span>{" "}
                            <a
                              href={"mailto:arju8848613225@gmail.com"}
                              className={
                                "text-dark-gray text-dark-gray-hover d-inline-block"
                              }
                            >
                              {"arju8848613225@gmail.com"}
                            </a>{" "}
                          </div>{" "}
                          <div
                            className={"w-100 mb-15px last-paragraph-no-margin"}
                          >
                            {" "}
                            <span className={"fw-600"}>{"T:"}</span>{" "}
                            <a href={"tel:1234567890"}>{"123 456 7890"}</a>{" "}
                          </div>{" "}
                          <div className={"text-left"}>
                            {" "}
                            <a
                              href={
                                "https://maps.google.com/maps?ll=-37.805688,144.962312&z=17&t=m&hl=en-US&gl=IN&mapclient=embed&cid=13153204942596594449"
                              }
                              target={"_blank"}
                              className={
                                "fw-600 text-dark-gray text-dark-gray-hover"
                              }
                            >
                              {" "}
                              <span>
                                <i
                                  className={
                                    "feather icon-feather-map-pin me-5px"
                                  }
                                ></i>
                                {"View on google map"}
                              </span>{" "}
                            </a>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className={"tab-pane fade in"} id={"tab_five3"}>
                    {" "}
                    <div
                      className={
                        "row align-items-center justify-content-center"
                      }
                    >
                      {" "}
                      <div className={"col-lg-7 col-md-6 sm-mb-30px"}>
                        {" "}
                        <img
                          src={"https://via.placeholder.com/600x410"}
                          alt={""}
                          className={"w-100"}
                        />{" "}
                      </div>{" "}
                      <div className={"col-lg-5 col-md-6"}>
                        {" "}
                        <div
                          className={
                            "ps-50px sm-ps-0 text-center text-md-start text-dark-gray"
                          }
                        >
                          {" "}
                          <div className={"w-100"}>
                            {" "}
                            <span className={"fw-600"}>{"E:"}</span>{" "}
                            <a
                              href={"mailto:arju8848613225@gmail.com"}
                              className={
                                "text-dark-gray text-dark-gray-hover d-inline-block"
                              }
                            >
                              {"arju8848613225@gmail.com"}
                            </a>{" "}
                          </div>{" "}
                          <div
                            className={"w-100 mb-15px last-paragraph-no-margin"}
                          >
                            {" "}
                            <span className={"fw-600"}>{"T:"}</span>{" "}
                            <a href={"tel:1234567890"}>{"123 456 7890"}</a>{" "}
                          </div>{" "}
                          <div className={"text-left"}>
                            {" "}
                            <a
                              href={
                                "https://maps.google.com/maps?ll=-37.805688,144.962312&z=17&t=m&hl=en-US&gl=IN&mapclient=embed&cid=13153204942596594449"
                              }
                              target={"_blank"}
                              className={
                                "fw-600 text-dark-gray text-dark-gray-hover"
                              }
                            >
                              {" "}
                              <span>
                                <i
                                  className={
                                    "feather icon-feather-map-pin me-5px"
                                  }
                                ></i>
                                {"View on google map"}
                              </span>{" "}
                            </a>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className={"tab-pane fade in"} id={"tab_five4"}>
                    {" "}
                    <div
                      className={
                        "row align-items-center justify-content-center"
                      }
                    >
                      {" "}
                      <div className={"col-lg-7 col-md-6 sm-mb-30px"}>
                        {" "}
                        <img
                          src={"https://via.placeholder.com/600x410"}
                          alt={""}
                          className={"w-100"}
                        />{" "}
                      </div>{" "}
                      <div className={"col-lg-5 col-md-6"}>
                        {" "}
                        <div
                          className={
                            "ps-50px sm-ps-0 text-center text-md-start text-dark-gray"
                          }
                        >
                          {" "}
                          <span className={"fs-19 fw-600 mb-5px d-block"}>
                            {"Crafto - Dubai"}
                          </span>{" "}
                          <p className={"mb-15px w-90 md-w-100"}>
                            {" 701 Sondanella, 24th Floor, Dubai, Emirates "}
                          </p>{" "}
                          <div className={"w-100"}>
                            {" "}
                            <span className={"fw-600"}>{"E:"}</span>{" "}
                            <a
                              href={"mailto:info@yourdomain.com"}
                              className={
                                "text-dark-gray text-dark-gray-hover d-inline-block"
                              }
                            >
                              {"info@yourdomain.com"}
                            </a>{" "}
                          </div>{" "}
                          <div
                            className={"w-100 mb-15px last-paragraph-no-margin"}
                          >
                            {" "}
                            <span className={"fw-600"}>{"T:"}</span>{" "}
                            <a href={"tel:1234567890"}>{"123 456 7890"}</a>{" "}
                          </div>{" "}
                          <div className={"text-left"}>
                            {" "}
                            <a
                              href={
                                "https://maps.google.com/maps?ll=-37.805688,144.962312&z=17&t=m&hl=en-US&gl=IN&mapclient=embed&cid=13153204942596594449"
                              }
                              target={"_blank"}
                              className={
                                "fw-600 text-dark-gray text-dark-gray-hover"
                              }
                            >
                              {" "}
                              <span>
                                <i
                                  className={
                                    "feather icon-feather-map-pin me-5px"
                                  }
                                ></i>
                                {"View on google map"}
                              </span>{" "}
                            </a>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"pb-0"} id={"quote"}>
          {" "}
          <div className={"container"}>
            {" "}
            <div className={"row justify-content-center mb-3"}>
              {" "}
              <div className={"col-12 text-center"}>
                {" "}
                <h2
                  className={"ls-minus-2px fw-600 text-dark-gray ls-minus-1px"}
                >
                  {" How we can help you? "}
                </h2>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "row row-cols-md-1 justify-content-center mb-5 sm-mb-0"
              }
            >
              {" "}
              <div className={"col-xl-9 col-lg-10 col-md-12"}>
                {" "}
                <form id={"contactForm"} className={"contact-form-style-03"}>
                  {" "}
                  <div className={"row"}>
                    {" "}
                    <div className={"col-md-6"}>
                      {" "}
                      <label
                        htmlFor={"name"}
                        className={
                          "form-label fs-13 text-uppercase text-dark-gray fw-600 mb-0"
                        }
                      >
                        {"Your good name*"}
                      </label>{" "}
                      <div className={"position-relative form-group mb-25px"}>
                        {" "}
                        <span className={"form-icon"}>
                          <i className={"bi bi-emoji-smile text-dark-gray"}></i>
                        </span>{" "}
                        <input
                          className={
                            "fs-16 ps-0 border-radius-0px border-color-dark-gray bg-transparent form-control required"
                          }
                          id={"name"}
                          type={"text"}
                          name={"name"}
                          placeholder={"What's your good name?"}
                          required
                        />{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className={"col-md-6"}>
                      {" "}
                      <label
                        htmlFor={"email"}
                        className={
                          "form-label fs-13 text-uppercase text-dark-gray fw-600 mb-0"
                        }
                      >
                        {"Your email address*"}
                      </label>{" "}
                      <div className={"position-relative form-group mb-25px"}>
                        {" "}
                        <span className={"form-icon"}>
                          <i className={"bi bi-envelope text-dark-gray"}></i>
                        </span>{" "}
                        <input
                          className={
                            "fs-16 ps-0 border-radius-0px border-color-dark-gray bg-transparent form-control required"
                          }
                          id={"email"}
                          type={"email"}
                          name={"email"}
                          placeholder={"Enter your email address"}
                          required
                        />{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className={"col-md-6"}>
                      {" "}
                      <label
                        htmlFor={"phone"}
                        className={
                          "form-label fs-13 text-uppercase text-dark-gray fw-600 mb-0"
                        }
                      >
                        {"Your phone number*"}
                      </label>{" "}
                      <div className={"position-relative form-group mb-25px"}>
                        {" "}
                        <span className={"form-icon"}>
                          <i className={"bi bi-telephone text-dark-gray"}></i>
                        </span>{" "}
                        <input
                          className={
                            "fs-16 ps-0 border-radius-0px border-color-dark-gray bg-transparent form-control required"
                          }
                          id={"phone"}
                          type={"tel"}
                          name={"phone"}
                          placeholder={"Enter your phone number"}
                          required
                        />{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className={"col-md-6"}>
                      {" "}
                      <label
                        htmlFor={"subject"}
                        className={
                          "form-label fs-13 text-uppercase text-dark-gray fw-600 mb-0"
                        }
                      >
                        {"Your subject"}
                      </label>{" "}
                      <div className={"position-relative form-group mb-25px"}>
                        {" "}
                        <span className={"form-icon"}>
                          <i className={"bi bi-journals text-dark-gray"}></i>
                        </span>{" "}
                        <input
                          className={
                            "fs-16 ps-0 border-radius-0px border-color-dark-gray bg-transparent form-control"
                          }
                          id={"subject"}
                          type={"text"}
                          name={"subject"}
                          placeholder={"How can we help you?"}
                        />{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className={"col-12 mb-35px"}>
                      {" "}
                      <label
                        htmlFor={"message"}
                        className={
                          "form-label fs-13 text-uppercase text-dark-gray fw-600 mb-0"
                        }
                      >
                        {"Your message"}
                      </label>{" "}
                      <div
                        className={
                          "position-relative form-group form-textarea mb-0"
                        }
                      >
                        {" "}
                        <textarea
                          className={
                            "fs-16 ps-0 border-radius-0px border-color-dark-gray bg-transparent form-control"
                          }
                          id={"message"}
                          name={"message"}
                          placeholder={"Describe about your message"}
                          rows={"4"}
                          required
                        ></textarea>{" "}
                        <span className={"form-icon"}>
                          <i
                            className={"bi bi-chat-square-dots text-dark-gray"}
                          ></i>
                        </span>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div
                      className={
                        "col-md-8 sm-mb-30px text-center text-md-start"
                      }
                    >
                      {" "}
                      <p className={"mb-0 fs-15 lh-26 w-80 md-w-85 sm-w-100"}>
                        {
                          " We are committed to protecting your privacy. We will never collect information about you without your explicit consent. "
                        }
                      </p>{" "}
                    </div>{" "}
                    <div className={"col-md-4 text-center text-md-end mt-5px"}>
                      {" "}
                      <button
                        className={
                          "btn btn-medium btn-dark-gray btn-box-shadow btn-switch-text left-icon"
                        }
                        type={"submit"}
                      >
                        {" "}
                        <span>
                          {" "}
                          <span>
                            <i className={"fa-regular fa-paper-plane"}></i>
                          </span>{" "}
                          <span
                            className={"btn-double-text"}
                            data-text={"Send message"}
                          >
                            {"Send message"}
                          </span>{" "}
                        </span>{" "}
                      </button>{" "}
                    </div>{" "}
                    <div className={"col-12 text-center"}>
                      {" "}
                      <div className={"form-results mt-20px d-none"}></div>{" "}
                    </div>{" "}
                  </div>{" "}
                </form>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"position-relative overflow-hidden hide-on-mobile"}>
          {" "}
          <div
            className={
              "fs-300 xl-fs-250 md-fs-200 sm-fs-140 word-break-normal alt-font text-end text-sliding-line bg-base-color ls-minus-1px position-absolute right-minus-250px sm-right-minus-150px bottom-minus-130px sm-bottom-minus-50px"
            }
            data-fs-250bottom-top={
              "transform:scale(1, 1) translate3d(-355px, -55px, 0px);"
            }
            data-top-bottom={
              "transform:scale(1, 1) translate3d(-355px, -55px, 0px);"
            }
          >
            {" Call Me "}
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
    </>
  );
}
