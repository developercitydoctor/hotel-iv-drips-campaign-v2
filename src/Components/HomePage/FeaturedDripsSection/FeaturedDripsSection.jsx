import "./FeaturedDripsSection.scss";
import icon13 from "../../../assets/Icons/icon-13.png";
import icon14 from "../../../assets/Icons/icon-14.png";
import icon15 from "../../../assets/Icons/icon-15.png";
import icon16 from "../../../assets/Icons/icon-16.png";
import { useDripDetailModal } from "../../../Context/DripDetailModalContext";
import { BsChevronRight } from "react-icons/bs";

const featuredDrips = [
  {
    id: "recovery",
    icon: icon13,
    title: "Recovery Drip",
    dripId: 8,
  },
  {
    id: "energy",
    icon: icon14,
    title: "Energy Boost Drip",
    dripId: 6,
  },
  {
    id: "immunity",
    icon: icon15,
    title: "Immunity Defense Drip",
    dripId: 7,
  },
  {
    id: "glow",
    icon: icon16,
    title: "Glow & Hydration Drip",
    dripId: 10,
  },
];

const FeaturedDripsSection = () => {
  const { openDrip } = useDripDetailModal();

  return (
    <section id="services" className="services-section featured-drips-section">
      <div className="services-wrapper">
        <div className="section-header">
          <span className="section-badge">IV Drips at Hotel</span>
          <h1 className="section-title">Long Flight? Big Night?</h1>
          <p className="section-description">
            Exclusive IV drip treatments designed for travelers, jet lag recovery,
            hydration, immunity support, and energy replenishment, delivered
            discreetly to your hotel room.
          </p>
          <p className="featured-mobile-hero-line">
            Recharge with On-Demand IV Drips
          </p>
        </div>

        <div className="featured-drips-container">
          <div className="featured-drips-grid">
            {featuredDrips.map((item) => (
              <button
                key={item.id}
                type="button"
                className="featured-drip-card"
                onClick={() => openDrip(item.dripId)}
              >
                <div className="featured-drip-icon-wrap">
                  <img
                    src={item.icon}
                    alt=""
                    className="featured-drip-icon"
                  />
                </div>
                <div className="featured-drip-body">
                  <h3 className="featured-drip-title">{item.title}</h3>
                  <p className="featured-drip-tagline">
                    Recharge with On-Demand IV Drips
                  </p>
                </div>
                <span className="featured-drip-chevron" aria-hidden="true">
                  <BsChevronRight />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDripsSection;
