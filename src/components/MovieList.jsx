
import { useRef } from "react";
import MovieCard from "./MovieCard";
import "./MovieList.css";

function MovieList({ filmes, onSelectMovie }) {
  const listaRef = useRef(null);

  const filmesVisiveis = [...filmes, ...filmes, ...filmes].map((filme, index) => ({
    ...filme,
    id: `${filme.id}-${index}`
  }));

  function moverLista(direcao) {
    const lista = listaRef.current;

    if (lista) {
      const larguraItem = 180 + 16;
      lista.scrollBy({
        left: direcao * larguraItem,
        behavior: "smooth"
      });
    }
  }

  return (
    <div className="movie-list">
      <h2>Em Alta</h2>

      <div className="movie-carousel">
        <button
          style={{ color: "#9b5de5", border: "2px solid #9b5de5" }}
          className="seta seta-esquerda"
          onClick={() => moverLista(-1)}
          aria-label="Filmes anteriores"
        >
          &#10094;
        </button>

        <div className="movies" ref={listaRef}>
          {filmesVisiveis.map((filme) => (
            <MovieCard
              key={filme.id}
              filme={filme}
              onSelectMovie={onSelectMovie}
            />
          ))}
        </div>

        <button
          className="seta seta-direita"
          onClick={() => moverLista(1)}
          aria-label="Próximos filmes"
        >
          &#10095;
        </button>
      </div>
    </div>
  );
}

export default MovieList;
