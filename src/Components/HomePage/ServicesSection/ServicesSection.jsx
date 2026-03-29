import "./ServicesSection.scss";
import { drips } from "../../../Datasets/dripsDataset";
import { useDripDetailModal } from "../../../Context/DripDetailModalContext";

const ServicesSection = () => {
  const { openDrip } = useDripDetailModal();

  const handleDripClick = (dripId) => {
    openDrip(dripId);
  };

  return (
    <section id="services" className="services-section">
      <div className="services-wrapper">
        <div className="section-header">
          <span className="section-badge">IV Drips at Hotel</span>
          <h1 className="section-title">Long Flight? Big Night?</h1>
          <p className="section-description">
          Exclusive IV drip treatments designed for travelers, jet lag recovery, hydration, immunity support, and energy replenishment, delivered discreetly to your hotel room.          </p>
        </div>
        
        <div className="drips-container">
          <div className="drips-grid">
            {drips.map((drip) => {
              const cardLines = (drip.nameCard || drip.name)
                .split("|")
                .map((part) => part.trim())
                .filter(Boolean);
              return (
              <div 
                key={drip.id} 
                className="drip-card"
                onClick={() => handleDripClick(drip.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="drip-image-wrapper">
                  {drip.discountLabel && (
                    <span className="drip-discount-badge">{drip.discountLabel}</span>
                  )}
                  <img src={drip.image} alt={drip.name} className="drip-image" />
                </div>
                <div className="drip-content">
                  <h3 className="drip-name">
                    {cardLines.map((line, idx) => (
                      <span key={idx} className="drip-name-line">
                        {line}
                      </span>
                    ))}
                  </h3>
                  <div className="drip-pricing">
                    <span className="drip-current-price"><span className="drip-price-currency">AED</span> {drip.currentPrice}</span>
                    <span className="drip-original-price">{drip.originalPrice}</span>
                  </div>
                  <button 
                    className="btn drip-book-btn" 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDripClick(drip.id);
                    }}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
