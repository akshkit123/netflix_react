function MovieModal({ movie, onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="close" onClick={onClose}>
          &times;
        </span>

        <img src={movie.bannerUrl} className="banner" />

        <div className="details">
          <h1>{movie.name}</h1>

          <div className="meta">
            <span>📅 {movie.releaseYear}</span>
            <span>🎬 {movie.genre}</span>
            <span>⭐ {movie.rating}</span>
            <span>⏱ {movie.duration}</span>
          </div>

          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Cast:</strong> {movie.cast}</p>

          <div className="description">
            {movie.description}
          </div>

          <iframe
            src={movie.trailer}
            title="Trailer"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;