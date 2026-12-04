
import { useState, useEffect } from "react";
import { Play, Info, Volume2, VolumeX } from "lucide-react";
import "./hero.css";

function Hero({ filme }) {
  const [mostrarTrailer, setMostrarTrailer] = useState(false);
  const [falhaVideo, setFalhaVideo] = useState(false);
  const [semSom, setSemSom] = useState(true);

  // Reinicia o ciclo quando outro filme é selecionado
  useEffect(() => {
    setMostrarTrailer(false);
    setFalhaVideo(false);
    setSemSom(true);

    const inicioTrailer = setTimeout(() => {
      setMostrarTrailer(true);
    }, 5000);

    return () => clearTimeout(inicioTrailer);
  }, [filme.id, filme.video]);

  // Encerra o trailer após 1 minuto
  useEffect(() => {
    if (!mostrarTrailer) return;

    const fimTrailer = setTimeout(() => {
      setMostrarTrailer(false);
    }, 60000);

    return () => clearTimeout(fimTrailer);
  }, [mostrarTrailer]);

  const videoDisponivel =
    filme.video && mostrarTrailer && !falhaVideo;

  function encerrarTrailer() {
    setMostrarTrailer(false);
  }

  return (
    <section className="hero">
      {videoDisponivel ? (
        <video
          key={`${filme.id}-${filme.video}`}
          className="hero-backdrop"
          src={filme.video}
          poster={filme.imagem}
          autoPlay
          muted={semSom}
          playsInline
          preload="metadata"
          onEnded={encerrarTrailer}
          onError={() => setFalhaVideo(true)}
          aria-hidden="true"
        />
      ) : (
        <img
          className="hero-backdrop"
          src={filme.imagem}
          alt=""
          aria-hidden="true"
        />
      )}

      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <div className="netflix-series">
          <span className="netflix-n">N</span>
          <span className="netflix-s">FILME</span>
        </div>

        <h1 id="movie-title" className="hero-title">
          {filme.titulo}
          <span className="play-triangle">▶</span>
        </h1>

        <div className="hero-metadata">
          <span id="movie-match" className="match">97% Match</span>
          <span id="movie-year">{filme.ano}</span>
          <span className="tvma">{filme.classificacao}</span>
          <span id="movie-duration">{filme.duração}</span>
          <span id="movie-genre">{filme.genero}</span>
          <span className="hd">HD</span>
          <span className="hd">5.1</span>
        </div>

        <h2 id="movie-subtitle" className="hero-subtitle">
          {filme.destaque}
        </h2>

        <p id="movie-description" className="hero-description">
          {filme.descrição}
        </p>

        <div className="hero-actions">
          <button className="play-button">
            <Play size={19} fill="currentColor" />
            Reproduzir
          </button>

          <button className="more-button">
            <Info size={20} />
            Mais informações
          </button>

          {videoDisponivel && (
            <button
              className="more-button"
              onClick={() => setSemSom(!semSom)}
              aria-label={semSom ? "Ativar som" : "Desativar som"}
            >
              {semSom ? (
                <VolumeX size={20} />
              ) : (
                <Volume2 size={20} />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;
