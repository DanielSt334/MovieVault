
const API_URL = 'https://6b243a7923a1e67741022753.mockapi.io/userMovies';

export const getWatchlist = async (userId) => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Could not load watchlist.');
    }

    const data = await response.json();

    return data.filter(
        item =>
            String(item.userId) === String(userId) &&
            item.type === 'watchlist'
    );
};

export const addToWatchlist = async (userId, movie) => {
    const watchlist = await getWatchlist(userId);

    const alreadyExists = watchlist.some(
        item => String(item.movieId) === String(movie.id)
    );

    if (alreadyExists) {
        return null;
    }

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            userId: String(userId),
            movieId: movie.id,
            type: 'watchlist',
            title: movie.title,
            poster_path: movie.poster_path,
            release_date: movie.release_date || '',
            vote_average: movie.vote_average || 0,
        }),
    });

    if (!response.ok) {
        throw new Error('Could not add movie to watchlist.');
    }

    return await response.json();
};

export const removeFromWatchlist = async (watchlistId) => {
    const response = await fetch(`${API_URL}/${watchlistId}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('Could not remove movie from watchlist.');
    }

    return true;
};
