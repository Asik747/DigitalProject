import { useParams } from "react-router-dom";
import "../styles/project.css";

const projects = [
  {
    id: 1,
    name: "Smart City",
    description: "Цифровая платформа управления городской инфраструктурой.",
    customer: "Акимат г. Алматы",
    supplier: "KazTech",
    budget: "2 500 000 000 ₸",
    status: "В работе",
    users: "450 000",
    funding: "Местный бюджет",
    start: "01.01.2026",
    problems: "Нет",
    notes: "Реализация согласно графику",
  },
  {
    id: 2,
    name: "Безопасный город",
    description: "Система интеллектуального видеонаблюдения.",
    customer: "МВД РК",
    supplier: "Sergek Group",
    budget: "6 800 000 000 ₸",
    status: "Завершен",
    users: "1 200 000",
    funding: "Республиканский бюджет",
    start: "15.03.2025",
    problems: "Нет",
    notes: "Проект успешно завершён",
  },
  {
    id: 3,
    name: "eGov Алматы",
    description: "Цифровые государственные услуги.",
    customer: "НИТ",
    supplier: "НИТ",
    budget: "950 000 000 ₸",
    status: "В работе",
    users: "800 000",
    funding: "Республиканский бюджет",
    start: "10.02.2026",
    problems: "Нет",
    notes: "Разработка новых сервисов",
  },
  {
    id: 4,
    name: "ЦОД Алматы",
    description: "Современный центр обработки данных.",
    customer: "QazCloud",
    supplier: "QazCloud",
    budget: "4 300 000 000 ₸",
    status: "Планируется",
    users: "-",
    funding: "Частные инвестиции",
    start: "01.09.2026",
    problems: "Ожидается финансирование",
    notes: "-",
  },
];

function Project() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return <h2>Проект не найден</h2>;
  }

  return (
    <div className="project-page">

      <h1>{project.name}</h1>

      <div className="project-grid">

        <div className="card">
          <h3>Описание</h3>
          <p>{project.description}</p>
        </div>

        <div className="card">
          <h3>Заказчик</h3>
          <p>{project.customer}</p>
        </div>

        <div className="card">
          <h3>Поставщик</h3>
          <p>{project.supplier}</p>
        </div>

        <div className="card">
          <h3>Стоимость</h3>
          <p>{project.budget}</p>
        </div>

        <div className="card">
          <h3>Статус</h3>
          <p>{project.status}</p>
        </div>

        <div className="card">
          <h3>Источник финансирования</h3>
          <p>{project.funding}</p>
        </div>

        <div className="card">
          <h3>Количество пользователей</h3>
          <p>{project.users}</p>
        </div>

        <div className="card">
          <h3>Дата начала</h3>
          <p>{project.start}</p>
        </div>

        <div className="card">
          <h3>Проблемные вопросы</h3>
          <p>{project.problems}</p>
        </div>

        <div className="card">
          <h3>Примечание</h3>
          <p>{project.notes}</p>
        </div>

      </div>

    </div>
  );
}

export default Project;