import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="home__content">
        <h1 className="home__title">
          Proyecto React + API
        </h1>

        <p className="home__description">
          Este proyecto tiene como objetivo aprender React
          consumiendo datos desde una API externa y renderizarlos
          de forma dinámica en la interfaz.
        </p>

        <ul className="home__list">
          <li>✔ Consumo de API</li>
          <li>✔ Renderizado dinámico</li>
          <li>✔ Componentización</li>
          <li>✔ Manejo de estado y eventos</li>
        </ul>

        <p className="home__hint">
          Usá la navegación para explorar los personajes.
        </p>
      </div>
    </section>
  );
}

export default Home;

