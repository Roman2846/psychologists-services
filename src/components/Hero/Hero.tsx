import { Link } from "react-router-dom";

import heroImage from "../../assets/images/hero.webp";
import arrowIcon from "../../assets/icons/arrow-up-right.svg";
import checkIcon from "../../assets/icons/check.svg";
import questionIcon from "../../assets/icons/question.svg";
import usersIcon from "../../assets/icons/users.svg";

import css from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={css.hero}>
      <div className={css.container}>
        <div className={css.content}>
          <h1 className={css.title}>
            The road to the <span>depths</span> of the human soul
          </h1>

          <p className={css.description}>
            We help you to reveal your potential, overcome challenges and find a
            guide in your own life with the help of our experienced
            psychologists.
          </p>

          <Link to="/psychologists" className={css.link}>
            Get started
            <img src={arrowIcon} alt="" />
          </Link>
        </div>

        <div className={css.imageWrapper}>
          <img
            className={css.heroImage}
            src={heroImage}
            alt="Psychologist during a consultation"
            width={464}
            height={526}
          />

          <div className={css.question}>
            <img src={questionIcon} alt="" />
          </div>

          <div className={css.users}>
            <img src={usersIcon} alt="" />
          </div>

          <div className={css.experience}>
            <div className={css.check}>
              <img src={checkIcon} alt="" />
            </div>

            <div className={css.experienceText}>
              <p className={css.experienceLabel}>Experienced psychologists</p>

              <p className={css.experienceNumber}>15,000</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
