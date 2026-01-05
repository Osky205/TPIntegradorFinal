import React from "react";
import useGetCharacters from "../hooks/useGetCharacters";
import "./Characters.css";


// Funcion encargada de llamar a la funcion (Customer hook) useCharacters
function Characters() {
  // Por desestructuracion del objeto useGetCharacter, nos traemos (importamos) todo lo que necesitamos
  const { characters, error, loading, onNext, onPrevious, info } =
    useGetCharacters();
  console.log(characters);

  // Rederizado condicional:
  // Si hay error, mostrara error y no permite que el error caiga en el renderizado de los characters
  // Si fuese un formulario, el error lo manejariamos en el propio renderizado (es mas claro)
  if (error) {
    return (
      <>
        <h2> Error al cargar los personajes </h2>
        <p> {error?.message || String(error)} </p>
      </>
    );
  }
  // Si esta cargando, avisar que esta cargando
  if (loading) {
    return (
      <>
        <h2> Cargando personajes... </h2>
        <img src="./tenor.gif" alt="cargando" />
      </>
    );
  }

  // Esta funcion ejecuta onNext y que dicha pagina se renderice desde el inicio (No desde su fin)
  const handleNext = () => {
    onNext();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrev = () => {
    onPrevious();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  
  return (
  <section className="characters">
    <header className="characters__header">
      <h1 className="characters__title">Characters</h1>
      <p className="characters__subtitle">
        Mostrando {characters.length} resultados
      </p>
    </header>

    <div className="characters__grid">
      {characters.map((character) => (
        <article className="character-card" key={character.id}>
          <div className="character-card__imageWrap">
            <img
              className="character-card__image"
              src={character.image}
              alt={character.name}
              loading="lazy"
            />
          </div>

          <div className="character-card__body">
            <h2 className="character-card__name">{character.name}</h2>

            <div className="character-card__meta">
              <span
                className={`status status--${character.status?.toLowerCase()}`}
                title={`Status: ${character.status}`}
              >
                {character.status}
              </span>

              <span className="character-card__dot" aria-hidden="true">•</span>

              <span className="character-card__species">{character.species}</span>
            </div>
          </div>
        </article>
      ))}
    </div>

    <nav className="characters__pagination" aria-label="Paginación">
      {info.prev && (
        <button className="btn" onClick={handlePrev}>
          ← Ir atrás
        </button>
      )}

      {info.next && (
        <button className="btn btn--primary" onClick={handleNext}>
          Ir adelante →
        </button>
      )}
    </nav>
  </section>
);

}

export default Characters;

