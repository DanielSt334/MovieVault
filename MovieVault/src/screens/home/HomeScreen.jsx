import React, { useEffect, useState } from "react";
import MovieCard from '../../components/MovieCard';
import { getBackdropUrl, getPopularMovies, getTrendingMovies, searchMovies } from "../../api/tmdb";
import { View, Text, StyleSheet, ScrollView, FlatList, Image, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl, StatusBar, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function HomeScreen({ navigation }) {
    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);

    const [featured, setFeatured] = useState(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');

    const loadMovies = async () => {
        try {
            setError('');

            const [trendingMovies, popularMovies] =
                await Promise.all([
                    getTrendingMovies(),
                    getPopularMovies(),
                ]);

                setTrending(trendingMovies);
                setPopular(popularMovies);

                setFeatured(trendingMovies[0] || null);
        } catch (err) {
            setError('Unable to load movies. Please try again.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadMovies();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        loadMovies();
    };

    const handleSearch = async () => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            return;
        }

        try {
            setIsSearching(true);

            const results = await searchMovies(searchQuery.trim());

            setSearchResults(results);
        } catch (err) {
            setError('Search failed. Please try again.');
        } finally {
            setIsSearching(false);
        }
    };

    const openMovie = (movie) => {
        if (navigation) {
            navigation.navigate('MovieDetails', {
                movieId: movie.id,
                movie: movie,
            });
        }
    };

    const renderMovieSection = (title, movies) => {
        return (
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{title}</Text>

                <FlatList
                    horizontal
                    data={movies}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <MovieCard
                            movie={item}
                            onPress={(selectedMovie) =>
                                navigation.navigate('MovieDetails', {
                                    movie: selectedMovie,
                                })
                            }
                    />
                    )}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.movieList}
                />
            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size='large' color="#F5A623" />
                <Text style={styles.loadingText}>
                    Discovering movies...
                </Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#101014" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor="#F5A623"
                        colors={['#F5A623']}
                    />   
                }
            >

            <View style={styles.header}>
                <View>
                    <Text style={styles.logo}>
                        MOVIE<Text style={styles.logoAccent}>VAULT</Text>
                    </Text>

                    <Text style={styles.tagline}>
                        Discover your next favorite
                    </Text>
                </View>
            </View>

            <View style={styles.searchContainer}>
                <Text style={styles.searchIcon}>⌕</Text>

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search movies..."
                    placeholderTextColor="#777777"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    onSubmitEditing={handleSearch}
                    returnKeyType="search"
                />

                {searchQuery.length > 0 && (
                    <TouchableOpacity
                        onPress={() => {
                            setSearchQuery('');
                            setSearchResults([]);
                        }}
                    >
                        <Text style={styles.clearButton}>✕</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
                    <Text style={styles.searchButtonText}>Search</Text>
                </TouchableOpacity> 
            </View>

            {error ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                    <TouchableOpacity onPress={loadMovies}>
                        <Text style={styles.retryText}>Try again</Text>
                    </TouchableOpacity>
                </View>    
            ) : null}

            {searchQuery.trim().length > 0 && (
                <>
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            Search Results
                        </Text>

                        {isSearching ? (
                            <ActivityIndicator color="#F5A623" />
                        ) : searchResults.length > 0 ? (
                            <FlatList
                                horizontal
                                data={searchResults}
                                keyExtractor={(item) => item.id.toString()}
                                renderItem={({ item }) => (
                                    <MovieCard movie={item} onPress={openMovie} />
                                )}
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.movieList}
                            />
                        ) : (
                            <Text style={styles.emptyText}>
                                Press Search to find movies.
                            </Text>
                        )}
                    </View>
                </>
            )}

            {featured && (
                <View style={styles.featuredSection}>
                    <Text style={styles.sectionLabel}>
                        FEATURED THIS WEEK
                    </Text>

                    <TouchableOpacity activeOpacity={0.9} onPress={() => openMovie(featured)}>
                        <Image source={{ uri: getBackdropUrl(featured.backdrop_path) }} style={styles.featuredImage}/>

                        <View style={styles.featuredOverlay}>
                            <Text style={styles.featuredTitle}>
                                {featured.title}
                            </Text>

                            <Text style={styles.featuredRating}>
                                ★ {featured.vote_average?.toFixed(1)} / 10
                            </Text>

                            <Text style={styles.featuredDescription} numberOfLines={3}>
                                {featured.overview}
                            </Text>

                            <View style={styles.detailsButton}>
                                <Text style={styles.detailsButtonText}>
                                    View Details →
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
            )}

            {renderMovieSection('🔥 Trending Movies', trending)}

            {renderMovieSection('⭐ Popular Movies', popular)}

            <View style={{ height: 30 }} />
        </ScrollView>    
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101014',
  },

  center: {
    flex: 1,
    backgroundColor: '#101014',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: '#AAAAAA',
    marginTop: 15,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 15,
    marginBottom: 22,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 1,
  },

  logoAccent: {
    color: '#F5A623',
  },

  tagline: {
    color: '#888888',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 4,
  },

  profileButton: {
    backgroundColor: '#25252B',
    width: 43,
    height: 43,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileIcon: {
    fontSize: 20,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#25252B',
    marginHorizontal: 20,
    paddingHorizontal: 12,
    borderRadius: 12,
    height: 52,
  },

  searchIcon: {
    color: '#AAAAAA',
    fontSize: 25,
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },

  clearButton: {
    color: '#AAAAAA',
    padding: 8,
  },

  searchButton: {
    backgroundColor: '#F5A623',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 8,
  },

  searchButtonText: {
    color: '#101014',
    fontWeight: 'bold',
    fontSize: 12,
  },

  featuredSection: {
    marginHorizontal: 20,
    marginTop: 30,
  },

  sectionLabel: {
    color: '#F5A623',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 12,
  },

  featuredImage: {
    width: '100%',
    height: 230,
    borderRadius: 15,
    backgroundColor: '#25252B',
  },

  featuredOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 17,
    backgroundColor: 'rgba(0,0,0,0.68)',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },

  featuredTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  featuredRating: {
    color: '#F5A623',
    fontWeight: 'bold',
    marginTop: 5,
  },

  featuredDescription: {
    color: '#DDDDDD',
    fontSize: 12,
    marginTop: 7,
    lineHeight: 18,
  },

  detailsButton: {
    backgroundColor: '#F5A623',
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 7,
    marginTop: 12,
  },

  detailsButtonText: {
    color: '#101014',
    fontWeight: 'bold',
    fontSize: 12,
  },

  section: {
    marginTop: 30,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginBottom: 15,
  },

  movieList: {
    paddingLeft: 20,
    paddingRight: 5,
    gap: 15,
  },

  errorContainer: {
    margin: 20,
    padding: 15,
    backgroundColor: '#352020',
    borderRadius: 10,
  },

  errorText: {
    color: '#FF7777',
  },

  retryText: {
    color: '#F5A623',
    marginTop: 8,
    fontWeight: 'bold',
  },

  emptyText: {
    color: '#888888',
    marginHorizontal: 20,
  },
});