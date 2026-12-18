
import React, { useEffect, useState, useCallback } from 'react';

import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator, StatusBar, RefreshControl, Alert } from 'react-native';

import { useAuth } from '../../context/AuthContext';
import { getFavorites, removeFavorite } from '../../api/favorites';
import { getPosterUrl } from '../../api/tmdb';

export default function FavoritesScreen({ navigation }) {
    const { user } = useAuth();

    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');

    const loadFavorites = async () => {
        try {
            setError('');

            const data = await getFavorites(user.userId);
            setFavorites(data);
        } catch (error) {
            setError('Could not load your favorites. Please try again.');
            console.error('Favorites error:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadFavorites();
    }, []);

    const handleRefresh = () => {
        setRefreshing(true);
        loadFavorites();
    };

    const handleRemove = async (favoriteId) => {
        try {
            await removeFavorite(favoriteId);

            setFavorites(previous =>
                previous.filter(item => item.id !== favoriteId)
            );
        } catch (error) {
            Alert.alert('Error', 'Could not remove this movie from favorites.');
        }
    };

    const handleMoviePress = (item) => {
        navigation.navigate('MovieDetails', {
            movie: {
                id: item.movieId,
                title: item.title,
                poster_path: item.poster_path,
                release_date: item.release_date,
                vote_average: item.vote_average,
            },
        });
    };

    const renderMovie = ({ item }) => {
        const posterUrl = getPosterUrl(item.poster_path);

        return (
            <View style={styles.movieCard}>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => handleMoviePress(item)}
                >
                    {posterUrl ? (
                        <Image
                            source={{ uri: posterUrl }}
                            style={styles.poster}
                            resizeMode="cover"
                        />
                    ) : (
                        <View style={[styles.poster, styles.noPoster]}>
                            <Text style={styles.noPosterText}>
                                No Image
                            </Text>
                        </View>
                    )}

                    <Text style={styles.movieTitle} numberOfLines={2}>
                        {item.title}
                    </Text>

                    <View style={styles.movieInfo}>
                        <Text style={styles.year}>
                            {item.release_date
                                ? item.release_date.substring(0, 4)
                                : 'N/A'}
                        </Text>

                        <Text style={styles.rating}>
                            ★ {Number(item.vote_average).toFixed(1)}
                        </Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemove(item.id)}
                    activeOpacity={0.7}
                >
                    <Text style={styles.removeButtonText}>
                        ♥ Remove
                    </Text>
                </TouchableOpacity>
            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#F5A623" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.header}>
                <Text style={styles.heading}>My Favorites</Text>
                <Text style={styles.subtitle}>
                    Your personal collection of favorite movies.
                </Text>
            </View>

            {error ? (
                <View style={styles.centerContainer}>
                    <Text style={styles.errorText}>{error}</Text>

                    <TouchableOpacity
                        style={styles.retryButton}
                        onPress={() => {
                            setLoading(true);
                            loadFavorites();
                        }}
                    >
                        <Text style={styles.retryText}>TRY AGAIN</Text>
                    </TouchableOpacity>
                </View>
            ) : favorites.length === 0 ? (
                <View style={styles.centerContainer}>
                    <Text style={styles.emptyIcon}>♡</Text>

                    <Text style={styles.emptyTitle}>
                        No Favorites Yet
                    </Text>

                    <Text style={styles.emptySubtitle}>
                        Movies you add to your favorites will appear here.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={favorites}
                    renderItem={renderMovie}
                    keyExtractor={item => String(item.id)}
                    numColumns={2}
                    columnWrapperStyle={styles.movieRow}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={handleRefresh}
                            tintColor="#F5A623"
                            colors={['#F5A623']}
                        />
                    }
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101014',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 65,
        paddingBottom: 25,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#888888',
        fontSize: 14,
        marginTop: 8,
    },
    listContent: {
        paddingHorizontal: 15,
        paddingBottom: 30,
    },
    movieRow: {
        justifyContent: 'space-between',
    },
    movieCard: {
        width: '48%',
        backgroundColor: '#1C1C23',
        borderRadius: 13,
        padding: 9,
        marginBottom: 16,
    },
    poster: {
        width: '100%',
        height: 225,
        borderRadius: 9,
        backgroundColor: '#25252B',
    },
    noPoster: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    noPosterText: {
        color: '#888888',
    },
    movieTitle: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        marginTop: 10,
        minHeight: 36,
    },
    movieInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 6,
    },
    year: {
        color: '#888888',
        fontSize: 12,
    },
    rating: {
        color: '#F5A623',
        fontSize: 12,
        fontWeight: 'bold',
    },
    removeButton: {
        backgroundColor: '#302020',
        borderRadius: 8,
        paddingVertical: 9,
        alignItems: 'center',
        marginTop: 12,
    },
    removeButtonText: {
        color: '#E05252',
        fontSize: 12,
        fontWeight: 'bold',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 35,
    },
    emptyIcon: {
        color: '#F5A623',
        fontSize: 65,
        marginBottom: 10,
    },
    emptyTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    emptySubtitle: {
        color: '#888888',
        fontSize: 14,
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 21,
    },
    errorText: {
        color: '#E05252',
        textAlign: 'center',
        fontSize: 14,
    },
    retryButton: {
        backgroundColor: '#F5A623',
        paddingHorizontal: 25,
        paddingVertical: 12,
        borderRadius: 9,
        marginTop: 18,
    },
    retryText: {
        color: '#101014',
        fontWeight: 'bold',
    },
});
