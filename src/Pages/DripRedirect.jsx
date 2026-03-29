import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDripDetailModal } from "../Context/DripDetailModalContext";

/**
 * Opens the drip detail modal and replaces the URL with `/` so the experience stays on the home view.
 */
export default function DripRedirect() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { openDrip } = useDripDetailModal();

  useEffect(() => {
    const n = parseInt(id, 10);
    if (!Number.isNaN(n)) {
      openDrip(n);
    }
    navigate("/", { replace: true });
  }, [id, navigate, openDrip]);

  return null;
}
