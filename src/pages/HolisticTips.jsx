import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import jesusLovesYouImg from "../assets/jesus_loves_you.jpg";
import "./HolisticTips.css";

function HolisticTips() {
    return (
      <section className="page-content holistic-page">
        <PageMeta
          title="Holistic World"
          description="Simple Holistic World for a balanced, mindful lifestyle: mindful eating, staying hydrated and eating more whole foods."
        />

        <h1>Holistic World</h1>
  
        <p className="page-intro">
          Simple ideas to support a balanced and mindful lifestyle.
        </p>
  
        <div className="tips-grid">
          <Link
            to="/holistic-tips/religion-and-spirituality"
            className="tip-card tip-card--link"
          >
            <img
              src={jesusLovesYouImg}
              alt=""
              className="tip-card__image"
              width="1408"
              height="768"
            />
            <div className="tip-card__body">
              <h2>Religion is my Foundation. Spirituality is my Destination</h2>
              <p className="tip-card__excerpt">
                I grew up Catholic. I have followed all the sacraments of
                Christianity....
              </p>
            </div>
          </Link>
        </div>
      </section>
    );
  }
  
  export default HolisticTips;