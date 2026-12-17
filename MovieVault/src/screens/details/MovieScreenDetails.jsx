import { useEffect, useState } from "react";
import { getBackdropUrl, getMovieDetails, getPosterUrl } from "../../api/tmdb";
import { ActivityIndicator, ScrollView, StatusBar, TouchableOpacity, View, StyleSheet, Image, Text } from "react-native";


export default function MovieDetailsScreen({ route, navigation }) {
    const { movie } = route.params;

    const [details, setDetails] = useState(movie);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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
});