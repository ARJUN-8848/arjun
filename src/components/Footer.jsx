import { css } from "../css.js";
export default function Footer() {
  return (
    <>
      <footer className={"p-0"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row align-items-center mb-4 sm-mb-6"}>
            {" "}
            <div
              className={
                "col-md-10 col-sm-8 text-center text-sm-start xs-mb-25px"
              }
            >
              {" "}
              <h5 className={"mb-0 text-dark-gray fw-400 ls-minus-1px"}>
                {" Let's make something great "}
                <a
                  href={
                    "https://wa.me/918848613225?text=Hello%2C%20I%27m%20interested%20in%20working%20together"
                  }
                  className={
                    "text-decoration-line-bottom-medium fw-600 text-dark-gray text-dark-gray-hover"
                  }
                  target={"_blank"}
                >
                  {" work together? "}
                </a>{" "}
              </h5>{" "}
            </div>{" "}
            <div className={"col-md-2 col-sm-4 text-center text-sm-end"}>
              {" "}
              <a href={"#"} className={"footer-logo d-inline-block"}>
                <img src={"images/arjunimages/1.png"} alt={""} />
              </a>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"row align-items-end mb-6 sm-mb-40px"}>
            {" "}
            <div
              className={
                "col-lg-3 col-sm-4 text-center text-sm-start xs-mb-25px last-paragraph-no-margin"
              }
            >
              {" "}
              <span
                className={"d-block text-dark-gray ls-minus-05px mb-5px fw-600"}
              >
                {"Location"}
              </span>{" "}
              <p className={"w-80 lg-w-100 text-medium-gray fs-15 lh-28"}>
                {" "}
                <a
                  href={"https://maps.app.goo.gl/nCtDNciV6XyrS4HCA"}
                  target={"_blank"}
                >
                  {" Trivandrum-695006, Kerala "}
                </a>{" "}
              </p>{" "}
            </div>{" "}
            <div
              className={
                "col-lg-3 col-sm-4 text-center text-sm-start xs-mb-25px last-paragraph-no-margin"
              }
            >
              {" "}
              <span
                className={"d-block text-dark-gray ls-minus-05px mb-5px fw-600"}
              >
                {"Resume"}
              </span>{" "}
              <a
                href={"images/arjunimages/resume.pdf"}
                download={"Arjun_S_Resume.pdf"}
                target={"_blank"}
                className={
                  "btn btn-rounded btn-dark-gray btn-medium btn-switch-text btn-box-shadow text-transform-none"
                }
              >
                {" "}
                <span>
                  {" "}
                  <span className={"btn-double-text"} data-text={"View Resume"}>
                    {"Click To View"}
                  </span>{" "}
                  <span>
                    <i className={"fa-solid fa-arrow-right"}></i>
                  </span>{" "}
                </span>{" "}
              </a>{" "}
              <br />
              <br />{" "}
            </div>{" "}
            <div
              className={
                "col-lg-3 col-sm-4 text-center text-sm-start xs-mb-25px last-paragraph-no-margin"
              }
            >
              {" "}
              <span
                className={"d-block text-dark-gray ls-minus-05px mb-5px fw-600"}
              >
                {"Social Media "}
              </span>{" "}
              <ul
                className={"small-icon dark fw-600"}
                ref={css("padding-left: 0; list-style: none")}
              >
                {" "}
                <li className={"d-inline-block"}>
                  {" "}
                  <a
                    className={"whatsapp"}
                    href={
                      "https://wa.me/918848613225?text=Hello%20Arjun,%20I%20would%20like%20to%20get%20in%20touch%20with%20you."
                    }
                    target={"_blank"}
                  >
                    {"Wa."}
                  </a>{" "}
                </li>{" "}
                <li className={"d-inline-block"}>
                  {" "}
                  <a
                    className={"github"}
                    href={"https://github.com/ARJUN-8848"}
                    target={"_blank"}
                  >
                    {"Git."}
                  </a>{" "}
                </li>{" "}
                <li className={"d-inline-block"}>
                  {" "}
                  <a
                    className={"linkedin"}
                    href={"https://www.linkedin.com/in/arjun-s-9112062a4/"}
                    target={"_blank"}
                  >
                    {"Li."}
                  </a>{" "}
                </li>{" "}
              </ul>{" "}
              <br />
              <br />{" "}
            </div>{" "}
            <div
              className={
                "col-md-3 col-sm-4 last-paragraph-no-margin ms-auto text-center text-sm-end"
              }
            >
              {" "}
              <a
                href={"tel:1235678901"}
                className={"text-dark-gray d-block lh-18 text-dark-gray-hover"}
              >
                {""}
              </a>{" "}
              <a
                href={"mailto:arju8848613225@gmail.com"}
                className={
                  "text-dark-gray text-dark-gray-hover fw-600 text-decoration-line-bottom"
                }
              >
                {"arju8848613225@gmail.com"}
              </a>{" "}
              <br />
              <br />
              <br />{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div
          className={
            "footer-bottom pt-25px pb-25px border-top border-color-charcoal-grey"
          }
        >
          {" "}
          <div className={"container"}>
            {" "}
            <div className={"row align-items-center"}>
              {" "}
              <div className={"col-lg-7 text-center text-lg-start md-mb-10px"}>
                {" "}
                <ul className={"footer-navbar fw-600 fs-16"}>
                  {" "}
                  <li className={"nav-item active"}>
                    {" "}
                    <a href={"index.html"} className={"nav-link"}>
                      {"Home"}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a href={"about.html"} className={"nav-link"}>
                      {"About Me"}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a href={"project.html"} className={"nav-link"}>
                      {"Projects"}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a href={"awardshonors.html"} className={"nav-link"}>
                      {"Awards"}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a href={"certificate.html"} className={"nav-link"}>
                      {"Certificate"}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a
                      href={"images/arjunimages/resume.pdf"}
                      className={"nav-link"}
                      download={"Arjun_S_Resume.pdf"}
                    >
                      {"Resume"}
                    </a>{" "}
                  </li>{" "}
                  <li className={"nav-item"}>
                    {" "}
                    <a href={"contact.html"} className={"nav-link"}>
                      {"Contact Me"}
                    </a>{" "}
                  </li>{" "}
                </ul>{" "}
              </div>{" "}
              <div className={"col-lg-5 text-center text-lg-end"}>
                {" "}
                <span className={"fs-15"}>
                  {"© "}
                  <span id={"current-year"}></span>
                  {" portfolio Powered by "}
                  <a
                    className={
                      "text-decoration-line-bottom text-dark-gray text-dark-gray-hover fw-500"
                    }
                    target={"_blank"}
                  >
                    {"Arjun"}
                  </a>
                </span>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </footer>{" "}
    </>
  );
}
