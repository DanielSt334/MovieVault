import { useEffect, useState } from "react";
import { getBackdropUrl, getMovieDetails, getPosterUrl } from "../../api/tmdb";
import { ActivityIndicator, ScrollView, StatusBar, TouchableOpacity, View, StyleSheet, Image, Text } from "react-native";
import { Alert } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { addFavorite, getFavorites, removeFavorite } from "../../api/favorites";
import { addToWatchlist, getWatchlist, removeFromWatchlist } from "../../api/watchlist";


export default function MovieDetailsScreen({ route, navigation }) {
    const { movie } = route.params;

    const { user } = useAuth();

    const [isFavorite, setIsFavorite] = useState(false);
    const [favoriteId, setFavoriteId] = useState(null);
    const [favoriteLoading, setFavoriteLoading] = useState(false);

    const [details, setDetails] = useState(movie);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [isInWatchlist, setIsInWatchlist] = useState(false);
    const [watchlistId, setWatchlistId] = useState(null);
    const [watchlistLoading, setWatchlistLoading] = useState(false);

    const checkWatchlist = async () => {
        try {
            const watchlist = await getWatchlist(user.userId);

            const existingMovie = watchlist.find(
                item => String(item.movieId) === String(movie.id)
            );

            setIsInWatchlist(!!existingMovie);
            setWatchlistId(existingMovie ? existingMovie.id : null);
        } catch (error) {
            console.error('Could not check watchlist:', error);
        }
    };

    const handleWatchlistToggle = async () => {
        try {
            setWatchlistLoading(true);

            if (isInWatchlist && watchlistId) {
                await removeFromWatchlist(watchlistId);

                setIsInWatchlist(false);
                setWatchlistId(null);

                Alert.alert('Watchlist', 'Movie removed from your watchlist.');
            } else {
                const savedMovie = await addToWatchlist(user.userId, details);

                if (savedMovie) {
                    setIsInWatchlist(true);
                    setWatchlistId(savedMovie.id);

                    Alert.alert('Watchlist', 'Movie added to your watchlist!');
                } else {
                    await checkWatchlist();
                    Alert.alert('Watchlist', 'This movie is already in your watchlist.');
                }
            }
        } catch (error) {
            console.error('Watchlist action failed:', error);
            Alert.alert('Error', 'Could not update your watchlist. Please try again.');
        } finally {
            setWatchlistLoading(false);
        }
    };

    useEffect(() => {
        checkWatchlist();
    }, [movie.id, user.userId]);

    const checkFavorite = async () => {
        try {
            const favorites = await getFavorites(user.userId);

            const existingFavorite = favorites.find(
                item => String(item.movieId) === String(movie.id)
            );

            setIsFavorite(!!existingFavorite);
            setFavoriteId(existingFavorite ? existingFavorite.id : null);
        } catch (error) {
            console.error('Could not check favorite status:', error);
        }
    };

    const handleFavoriteToggle = async () => {
        try {
            setFavoriteLoading(true);

            if (isFavorite && favoriteId) {
                await removeFavorite(favoriteId);

                setIsFavorite(false);
                setFavoriteId(null);

                Alert.alert('Favorites', 'Movie removed from your favorites.');
            } else {
                const savedFavorite = await addFavorite(user.userId, details);

                if (savedFavorite) {
                    setIsFavorite(true);
                    setFavoriteId(savedFavorite.id);

                    Alert.alert('Favorites', 'Movie added to your favorites!');
                } else {
                    await checkFavorite();
                    Alert.alert('Favorites', 'This movie is already in your favorites.');
                }
            }
        } catch (error) {
            console.error('Favorite action failed:', error);
            Alert.alert('Error', 'Could not update your favorites. Please try again.');
        } finally {
            setFavoriteLoading(false);
        }
    };

    useEffect(() => {
        checkFavorite();
    }, [movie.id, user.userId]);

    useEffect(() => {
        loadMovieDetails();
    }, [movie.id]);

    const loadMovieDetails = async () => {
        try {
            setLoading(true);
            setError('');
            
            const data = await getMovieDetails(movie.id);
            setDetails(data);
        } catch (err) {
            console.error('Failed to load movie details:', err);
            setError('Could not load additional movie information.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.backdrop}>
                    {details.backdrop_path ? (
                        <Image
                            source={{ uri: getBackdropUrl(details.backdrop_path) }}
                            style={styles.backdropImage}
                            resizeMode="cover"
                            onError={(error) =>
                                console.log('Backdrop image error:', error.nativeEvent)
                            }
                        />
                    ) : (
                        <View style={styles.backdropFallback} />
                    )}

                    <View style={styles.backdropOverlay} />

                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backButtonText}>‹</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.movieHeader}>
                        {details.poster_path ? (
                            <Image
                                source={{ uri: getPosterUrl(details.poster_path) }}
                                style={styles.poster}
                            />
                        ) : (
                            <View style={styles.posterPlaceholder}>
                                <Text style={styles.placeholderText}>
                                    No poster
                                </Text>
                            </View>
                        )}

                        <View style={styles.movieInfo}>
                            <Text style={styles.title}>
                                {details.title || movie.title}
                            </Text>

                            <Text style={styles.year}>
                                {details.release_date
                                    ? details.release_date.substring(0, 4)
                                    : 'Release date unavailable'}
                            </Text>

                            <Text style={styles.rating}>
                                ★ {details.vote_average
                                    ? details.vote_average.toFixed(1)
                                    : 'N/A'} / 10
                            </Text>

                            {details.runtime ? (
                                <Text style={styles.runtime}>
                                    {details.runtime} minutes
                                </Text>
                            ) : null}
                        </View>
                    </View>

                    <TouchableOpacity
                        style={[
                            styles.favoriteButton,
                            isFavorite && styles.favoriteButtonActive,
                        ]}
                        onPress={handleFavoriteToggle}
                        disabled={favoriteLoading}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.favoriteButtonText}>
                            {favoriteLoading
                                ? 'PLEASE WAIT...'
                                : isFavorite
                                    ? '♥ ADDED TO FAVORITES'
                                    : '♡ ADD TO FAVORITES'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.watchlistButton,
                            isInWatchlist && styles.watchlistButtonActive,
                        ]}
                        onPress={handleWatchlistToggle}
                        disabled={watchlistLoading}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.watchlistButtonText}>
                            {watchlistLoading
                                ? 'PLEASE WAIT...'
                                : isInWatchlist
                                    ? '✓ ADDED TO WATCHLIST'
                                    : '＋ ADD TO WATCHLIST'}
                        </Text>
                    </TouchableOpacity>

                    {loading && (
                        <ActivityIndicator
                            size="large"
                            color="#F5A623"
                            style={styles.loader}
                        />
                    )}

                    {error ? (
                        <Text style={styles.error}>{error}</Text>
                    ) : null}

                    <Text style={styles.sectionTitle}>Overview</Text>
                    <Text style={styles.overview}>
                        {details.overview || 'No overview available.'}
                    </Text>

                    {details.genres?.length > 0 && (
                        <>
                            <Text style={styles.sectionTitle}>Genres</Text>

                            <View style={styles.genres}>
                                {details.genres.map((genre) => (
                                    <View key={genre.id} style={styles.genreTag}>
                                        <Text style={styles.genreText}>
                                            {genre.name}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </>
                    )}
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101014',
    },
    backdrop: {
        height: 260,
        backgroundColor: '#25252B',
        position: 'relative',
    },
    backdropImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    backdropFallback: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#25252B',
    },
    backdropOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(16, 16, 20, 0.35)',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    backButtonText: {
        color: '#FFFFFF',
        fontSize: 32,
        lineHeight: 36,
    },
    content: {
        padding: 20,
        marginTop: -35,
    },
    movieHeader: {
        flexDirection: 'row',
        marginBottom: 25,
    },
    poster: {
        width: 115,
        height: 170,
        borderRadius: 12,
        backgroundColor: '#25252B',
    },
    posterPlaceholder: {
        width: 115,
        height: 170,
        borderRadius: 12,
        backgroundColor: '#25252B',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        color: '#888888',
    },
    movieInfo: {
        flex: 1,
        marginLeft: 16,
        justifyContent: 'center',
    },
    title: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    year: {
        color: '#AAAAAA',
        fontSize: 14,
        marginBottom: 8,
    },
    rating: {
        color: '#F5A623',
        fontSize: 15,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    runtime: {
        color: '#AAAAAA',
        fontSize: 13,
    },
    loader: {
        marginVertical: 15,
    },
    error: {
        color: '#FF7777',
        marginBottom: 15,
    },
    sectionTitle: {
        color: '#FFFFFF',
        fontSize: 19,
        fontWeight: 'bold',
        marginBottom: 10,
        marginTop: 10,
    },
    overview: {
        color: '#BBBBBB',
        fontSize: 14,
        lineHeight: 22,
    },
    genres: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 2,
    },
    genreTag: {
        backgroundColor: '#25252B',
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 20,
    },
    genreText: {
        color: '#F5A623',
        fontSize: 12,
        fontWeight: '600',
    },
    favoriteButton: {
        backgroundColor: '#F5A623',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 25,
    },
    favoriteButtonActive: {
        backgroundColor: '#29232A',
        borderWidth: 1,
        borderColor: '#F5A623',
    },
    favoriteButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    watchlistButton: {
        backgroundColor: '#25252B',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#555555',
    },
    watchlistButtonActive: {
        backgroundColor: '#29232A',
        borderColor: '#F5A623',
    },
    watchlistButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
});