import { MapPinned } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface RegionCardProps {
  name: string;
  projects: number;
}

function RegionCard({ name, projects }: RegionCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/region/${encodeURIComponent(name)}`);
  };

  return (
    <div className="region-card" onClick={handleClick}>
      <div className="region-icon">
        <MapPinned size={30} color="#2563EB" />
      </div>

      <h3>{name}</h3>

      <p>{projects} проектов</p>
    </div>
  );
}

export default RegionCard;