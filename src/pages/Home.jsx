import { Link } from "react-router-dom";
import CategoryWheel from "../components/CategoryWheel";
import PageMeta from "../components/PageMeta";
import cleoImg from "../assets/cleo.png";
import "./Home.css";

function Home() {
  return (
    <>
      <PageMeta />

      <section className="hero">
        <h1>Welcome to My Kitchen</h1>

        <p>
          Discover delicious recipes, wholesome ingredients,
          and simple tips for a healthier lifestyle.
        </p>

        <Link to="/recipes" className="hero__cta">
          Browse All Recipes
        </Link>
      </section>

      <CategoryWheel />

      <section className="about-me">
        <img src={cleoImg} alt="Cleo" className="about-me__image" />

        <div className="about-me__content">
          <h2>About Me</h2>

          <p className="about-me__lead">
            Food is my core passion, and spirituality lives in my soul.
          </p>

          <p>
            My love for food began early as a Home Science student in school,
            taking cooking classes, and eventually venturing out on my own to
            explore and master global flavors. Over the years, I’ve discovered
            an innate knack for reverse-engineering any dish I taste and a
            natural aptitude for being a spice/herb game-changer—blending,
            balancing, and elevating flavors with intuition. Having lived in
            India and Dubai before making my home in Canada, I love cooking and
            eating diverse cuisines. Working with over 50 nationalities has made
            cross-cultural connection one of my greatest strengths.
          </p>

          <p>
            My educational background in Psychology and Human Resources gave me
            a deep understanding of the mind-body-soul connection. I spent 20
            years in Corporate Human Resources, rising into leadership roles
            where I mastered communication, people insight, and resilience.
            Working closely with people at every level—from entry-level staff to
            upper management—I saw firsthand that everyone carries a different
            kind of stress, and everyone is quietly battling their own inner
            challenges. Over time, I realized there is so much more to life than
            staying trapped in that gratifying yet vicious cycle.
          </p>

          <p>
            With that strong corporate experience in the background, my food and
            holistic philosophy inspired me to reconnect with my inner self, and
            embrace the beauty of being fully present, and become that anchor
            for the next generation. Today, I channel two decades of people’s
            wisdom and psychological insight into creative guidance, blogging,
            and holistic living—transforming corporate lessons into an
            authentic, grounded life journey.
          </p>

          <p>
            My mission is simple: to remind you that life is meant to be lived
            wholeheartedly and tasted deeply.
          </p>

          <p>
            You have only one life. One opportunity to experience its beauty,
            embrace its lessons, savor its flavors, and become the most
            authentic version of yourself.
          </p>

          <p className="about-me__closing">
            So join me on this journey of food, spirituality, joy, comfort, and
            mindful living.
          </p>
        </div>
      </section>
    </>
  );
}

export default Home;
