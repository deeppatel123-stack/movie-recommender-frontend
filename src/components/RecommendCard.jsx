import React from 'react'

export default function RecommendCard({ movie }) {
    return (
        <div className="card">
            <h3>{movie.title}</h3>
            {movie.genres && <p><strong>Genres:</strong> {movie.genres}</p>}
            {movie.overview && <p className="overview">{movie.overview}</p>}
        </div>
    )
}