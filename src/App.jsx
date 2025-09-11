import React, { useState } from 'react'
import RecommendCard from './components/RecommendCard'

// 👇 yaha apna backend ka URL ek constant me rakha
const API_URL = "https://movie-recommender-backend-570y.onrender.com"

export default function App() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    async function handleSearch(e) {
        e.preventDefault()
        if (!query.trim()) return
        setLoading(true)
        setError(null)
        try {
            const res = await fetch(`${API_URL}/predict`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: query, top_k: 8 })
            })
            if (!res.ok) throw new Error('Network response not OK')
            const data = await res.json()
            setResults(data.recommendations || [])
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container">
            <h1>Movie Recommender</h1>
            <form onSubmit={handleSearch} className="search-form">
                <input
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Enter a movie title (e.g. The Matrix)"
                />
                <button type="submit">Search</button>
            </form>

            {loading && <p>Loading…</p>}
            {error && <p className="error">{error}</p>}

            <div className="results">
                {results.length === 0 && !loading && <p>No recommendations yet — try a title from the dataset.</p>}
                {results.map((r, i) => (
                    <RecommendCard key={i} movie={r} />
                ))}
            </div>
        </div>
    )
}
