
import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator, StatusBar, RefreshControl, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { getWatchlist, removeFromWatchlist } from '../../api/watchlist';
import { getPosterUrl } from '../../api/tmdb';

export default function WatchlistScreen({ navigation }) {
    const { user } = useAuth();

    const [watchlist, setWatchlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');

    const loadWatchlist = useCallback(async () => {
        try {
            setError('');

            const data = await getWatchlist(user.userId);
            setWatchlist(data);
        } catch (error) {
            console.error('Watchlist error:', error);
            setError('Could not load your watchlist. Please try again.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [user.userId]);

    useFocusEffect(
        useCallback(() => {
            loadWatchlist();
        }, [loadWatchlist])
    );

    const handleRefresh = () => {
        setRefreshing(true);
        loadWatchlist();
    };

    const handleRemove = (item) => {
        Alert.alert(
            'Remove movie',
            `Remove "${item.title}" from your watchlist?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Remove',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await removeFromWatchlist(item.id);

                            setWatchlist(previous =>
                                previous.filter(movie => movie.id !== item.id)
                            );
                        } catch (error) {
                            Alert.alert(
                                'Error',
                                'Could not remove this movie from your watchlist.'
                            );
                        }
                    },
                },
            ]
        );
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
                            <Text style={styles.noPosterText}>No Image</Text>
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
                    onPress={() => handleRemove(item)}
                    activeOpacity={0.7}
                >
                    <Text style={styles.removeButtonText}>
                        − REMOVE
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
                <Text style={styles.heading}>My Watchlist</Text>
                <Text style={styles.subtitle}>
                    Movies you want to watch later.
                </Text>
            </View>

            {error ? (
                <View style={styles.centerContainer}>
                    <Text style={styles.error}>{error}</Text>

                    <TouchableOpacity
                        style={styles.retryButton}
                        onPress={() => {
                            setLoading(true);
                            loadWatchlist();
                        }}
                    >
                        <Text style={styles.retryText}>TRY AGAIN</Text>
                    </TouchableOpacity>
                </View>
            ) : watchlist.length === 0 ? (
                <View style={styles.centerContainer}>
                    <Text style={styles.emptyIcon}>🎬</Text>

                    <Text style={styles.emptyTitle}>
                        Your watchlist is empty
                    </Text>

                    <Text style={styles.emptyText}>
                        Add movies from their Details screen and they will
                        appear here.
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={watchlist}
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
        paddingBottom: 20,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#888888',
        fontSize: 14,
        marginTop: 7,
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
        backgroundColor: '#1B1B22',
        borderRadius: 12,
        padding: 10,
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
        marginTop: 7,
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
        backgroundColor: '#302027',
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 12,
    },
    removeButtonText: {
        color: '#FF7777',
        fontSize: 11,
        fontWeight: 'bold',
    },
    centerContainer: {
        flex: 1,
        backgroundColor: '#101014',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
    },
    emptyIcon: {
        fontSize: 45,
        marginBottom: 15,
    },
    emptyTitle: {
        color: '#FFFFFF',
        fontSize: 19,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    emptyText: {
        color: '#888888',
        fontSize: 14,
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 21,
    },
    error: {
        color: '#FF7777',
        textAlign: 'center',
        fontSize: 14,
    },
    retryButton: {
        backgroundColor: '#F5A623',
        paddingHorizontal: 25,
        paddingVertical: 12,
        borderRadius: 8,
        marginTop: 20,
    },
    retryText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
});
