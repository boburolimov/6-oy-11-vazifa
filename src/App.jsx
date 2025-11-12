import "./index.css";
import "./i18n";
import { useTranslation } from "react-i18next";
import { useState } from "react";

function Header({ changeLanguage }) {
  const { t } = useTranslation();

  return (
    <header>
      <nav className="nav">
        <div className="text1">
          <img className="logo" src="/Shortly (1).svg" alt="Shortly Logo" />
          <p>{t("features")}</p>
          <p>{t("pricing")}</p>
          <p>{t("resources")}</p>
        </div>
        <ul className="menu">
          <li className="login">{t("login")}</li>
          <li>
            <a className="sign" href="#">{t("signup")}</a>
          </li>
          <select className="lenguage" onChange={(e) => changeLanguage(e.target.value)}>
            <option value="uz"> uz</option>
            <option value="en"> eng</option>
            <option value="ru"> ru</option>
          </select>
        </ul>
      </nav>
    </header>
  );
}

function Cta() {
  const { t } = useTranslation();
  return (
    <section className="center">
      <div className="text">
        <h1 className="more">{t("more_than")}</h1>
        <p className="build">{t("build")}</p>
        <a className="blue" href="#">{t("get_started")}</a>
      </div>
      <img className="big" src="/working_with_computer.png" alt="Working" />
    </section>
  );
}

function Hero() {
  const { t } = useTranslation();
  return (
    <div className="images">
      <h2 className="today">{t("boost_links")}</h2>
      <div className="main">
        <a className="blue" href="#">{t("get_started")}</a>
      </div>
    </div>
  );
}

function Footer() {
  const { t } = useTranslation();
  return (
    <section className="foter">
      <div className="container">
        <h2 className="logo">Shortly</h2>
        <div className="links">
          <div>
            <h3>{t("features_list")}</h3>
            <a href="#">Link Shortening</a>
            <a href="#">Branded Links</a>
            <a href="#">Analytics</a>
          </div>
          <div>
            <h3>{t("resources_list")}</h3>
            <a href="#">Blog</a>
            <a href="#">Developers</a>
            <a href="#">Support</a>
          </div>
          <div>
            <h3>{t("company")}</h3>
            <a href="#">About</a>
            <a href="#">Our Team</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
          </div>
        </div>
        <div className="icon">
          <img src="/Path.png" alt="facebook" />
          <img src="/twitter.png" alt="twitter" />
          <img src="/pinterest.png" alt="pinterest" />
          <img src="/Shape (1).png" alt="instagram" />
        </div>
      </div>
    </section>
  );
}

function App() {
  const { i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <>
      <Header changeLanguage={changeLanguage} />
      <Cta />
      <Hero />
      <Footer />
    </>
  );
}

export default App;
