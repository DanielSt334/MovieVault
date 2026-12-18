
const API_URL = 'https://6b243a7923a1e67741022753.mockapi.io/userMovies';

export const getFavorites = async (userId) => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Could not load favorites.');
    }

    const data = await response.json();

    return data.filter(
        item =>
            String(item.userId) === String(userId) &&
            item.type === 'favorite'
    );
};

export const addFavorite = async (userId, movie) => {
    const favorites = await getFavorites(userId);

    const alreadyExists = favorites.some(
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
            type: 'favorite',
            title: movie.title,
            poster_path: movie.poster_path,
            release_date: movie.release_date || '',
            vote_average: movie.vote_average || 0,
        }),
    });

    if (!response.ok) {
        throw new Error('Could not add movie to favorites.');
    }

    return await response.json();
};

export const removeFavorite = async (favoriteId) => {
    const response = await fetch(`${API_URL}/${favoriteId}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('Could not remove movie from favorites.');
    }

    return true;
};
