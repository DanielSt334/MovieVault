import { StyleSheet, TouchableOpacity, View, Image, Text } from "react-native";
import { getPosterUrl } from "../api/tmdb";

export default function MovieCard({ movie, onPress }) {
    const year = movie.release_date ? movie.release_date.substring(0, 4) : 'N/A';

    return (
        <TouchableOpacity 
            style={styles.container} 
            onPress={() => onPress && onPress(movie)}
            activeOpacity={0.8}
        >
            <Image
            source={{ uri: getPosterUrl(movie.poster_path) }}
            style={styles.poster}
            />

            <Text style={styles.title} numberOfLines={2}>
                {movie.title}
            </Text>

            <View style={styles.info}>
                <Text style={styles.year}>{year}</Text>

                <Text style={styles.rating}>
                    ★ {movie.vote_average?.toFixed(1) || 'N/A'}
                </Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 135,
        marginRIght: 15,
    },

    poster: {
        width: 135,
        height: 200,
        borderRadius: 12,
        backgroundColor: '#25252B',
    },

    title: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        marginTop: 9,
        minHeight: 36,
    },

    info: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 5,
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
});