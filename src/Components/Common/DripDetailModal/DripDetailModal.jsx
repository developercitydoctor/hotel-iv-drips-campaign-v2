import { useEffect } from "react";
import DripDetail from "../../DripDetail/DripDetail";
import "./DripDetailModal.scss";

const DripDetailModal = ({ dripId, onClose }) => {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div className="drip-detail-modal" role="dialog" aria-modal="true" aria-labelledby="drip-detail-title">
      <button type="button" className="drip-detail-modal__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <div className="drip-detail-modal__inner">
        <DripDetail dripId={dripId} isModal />
      </div>
    </div>
  );
};

export default DripDetailModal;
