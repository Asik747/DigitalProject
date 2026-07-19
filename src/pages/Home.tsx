import { useEffect } from "react";
import RegionCard from "../components/RegionCard";
import StatCard from "../components/StatCard";
import { supabase } from "../supabase";

const regions = [
  { name: "Алматы", projects: 38 },
  { name: "Астана", projects: 27 },
  { name: "Шымкент", projects: 15 },
  { name: "Атырау", projects: 14 },
  { name: "Павлодар", projects: 20 },
  { name: "Абай", projects: 12 },
];

function Home() {

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase
        .from("regions")
        .select("*");

      console.log("SUPABASE DATA:");
      console.log(data);

      console.log("SUPABASE ERROR:");
      console.log(error);
    }

    testConnection();
  }, []);

  return (
    <div className="home">

      {/* Приветственный блок */}
      <section className="hero">
        <div>
          <h1>Добро пожаловать 👋</h1>

          <p>
            Система управления цифровыми проектами Республики Казахстан.
          </p>

          <span className="update">
            Последнее обновление: 17 июля 2026
          </span>
        </div>
      </section>

      {/* Статистика */}
      <section className="stats">

        <StatCard
          title="Всего проектов"
          value="487"
        />

        <StatCard
          title="Активных"
          value="362"
        />

        <StatCard
          title="Регионов"
          value="20"
        />

        <StatCard
          title="Архив"
          value="125"
        />

      </section>

      {/* Поиск */}
      <section className="search-box">

        <input
          type="text"
          placeholder="🔍 Поиск проекта..."
        />

      </section>

      {/* Регионы */}
      <section>

        <h2 className="section-title">
          Регионы
        </h2>

        <div className="regions">

          {regions.map((region) => (
            <RegionCard
              key={region.name}
              name={region.name}
              projects={region.projects}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;