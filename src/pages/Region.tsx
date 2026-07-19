import { useParams, useNavigate } from "react-router-dom";
import "../styles/region.css";

const demoProjects = {
  Алматы: [
    {
      id: 1,
      name: "Smart City",
      status: "В работе",
      customer: "Акимат г. Алматы",
    },
    {
      id: 2,
      name: "Безопасный город",
      status: "Завершен",
      customer: "МВД РК",
    },
    {
      id: 3,
      name: "eGov Алматы",
      status: "В работе",
      customer: "НИТ",
    },
    {
      id: 4,
      name: "ЦОД Алматы",
      status: "Планируется",
      customer: "QazCloud",
    },
  ],

  Астана: [
    {
      id: 5,
      name: "Digital Astana",
      status: "В работе",
      customer: "Акимат г. Астана",
    },
    {
      id: 6,
      name: "Smart Transport",
      status: "Планируется",
      customer: "CTS",
    },
  ],

  Шымкент: [
    {
      id: 7,
      name: "Smart School",
      status: "Завершен",
      customer: "Управление образования",
    },
  ],
};

function Region() {
  const { id } = useParams();
  const navigate = useNavigate();

  const regionName = decodeURIComponent(id || "");

  const projects =
    demoProjects[regionName as keyof typeof demoProjects] || [];

  return (
    <div className="region-page">

      <h1>{regionName}</h1>

      <p className="subtitle">
        Всего проектов: <strong>{projects.length}</strong>
      </p>

      {projects.length === 0 ? (
        <div className="empty">
          В данном регионе пока нет проектов.
        </div>
      ) : (
        <div className="project-list">

          {projects.map((project) => (
            <div
              key={project.id}
              className="project-item"
              onClick={() => navigate(`/project/${project.id}`)}
            >
              <div>

                <h3>{project.name}</h3>

                <p>{project.customer}</p>

                <span className="status">
                  {project.status}
                </span>

              </div>

              <div className="arrow">
                →
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Region;