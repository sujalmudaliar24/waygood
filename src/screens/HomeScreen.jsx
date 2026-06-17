import React, { useCallback, useMemo, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    FlatList,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Image,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { universities } from '../data/university';
import { width, height, totalSize } from 'react-native-dimension';

const countryFilters = [
    { label: 'All', flag: '🌍' },
    { label: 'USA', flag: '🇺🇸' },
    { label: 'Canada', flag: '🇨🇦' },
    { label: 'UK', flag: '🇬🇧' },
    { label: 'Australia', flag: '🇦🇺' },
    { label: 'Singapore', flag: '🇸🇬' },
    { label: 'Germany', flag: '🇩🇪' },
    { label: 'Netherlands', flag: '🇳🇱' },
    { label: 'Switzerland', flag: '🇨🇭' },
    { label: 'New Zealand', flag: '🇳🇿' },
    { label: 'Japan', flag: '🇯🇵' },
];

const UniversityCard = React.memo(({ item, isFavorited, onToggleFavorite, onPress }) => {
    return (
        <TouchableOpacity
            activeOpacity={0.9}
            style={styles.card}
            onPress={onPress}>
            <View style={styles.cardRow}>
                <Image
                    source={{ uri: item.image }}
                    style={styles.cardImage}
                />

                <View style={styles.cardContent}>
                    <View style={styles.cardTopRow}>
                        <Image
                            source={{ uri: item.logo }}
                            style={styles.universityLogo}
                        />
                        <Text
                            style={styles.universityName}
                            numberOfLines={1}>
                            {item.university}
                        </Text>
                        <TouchableOpacity onPress={onToggleFavorite}>
                            <Ionicons
                                name={isFavorited ? 'heart' : 'heart-outline'}
                                size={totalSize(2)}
                                color={isFavorited ? '#EF4444' : '#94A3B8'}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.locationRow}>
                        <Text style={styles.locationText}>
                            {item.flag} {item.country} • {item.city}
                        </Text>
                    </View>

                    <Text
                        numberOfLines={2}
                        style={styles.description}>
                        {item.description}
                    </Text>

                    <View style={styles.bottomRow}>
                        <View style={styles.programChip}>
                            <Ionicons
                                name="globe-outline"
                                size={totalSize(1.4)}
                                color="#2563EB"
                            />
                            <Text style={styles.programText}>
                                {item.programs} Programs
                            </Text>
                        </View>

                        <View style={styles.viewDetailsRow}>
                            <Text style={styles.viewDetailsText}>
                                View Details
                            </Text>
                            <Ionicons
                                name="chevron-forward"
                                size={totalSize(1.6)}
                                color="#2563EB"
                            />
                        </View>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
});

const HomeScreen = ({ navigation }) => {
    const [search, setSearch] = useState('');
    const [selectedCountry, setSelectedCountry] = useState('All');
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = useCallback((id) => {
        setFavorites(prev =>
            prev.includes(id)
                ? prev.filter(fId => fId !== id)
                : [...prev, id],
        );
    }, []);

    const filteredUniversities = useMemo(() => {
        return universities.filter(item => {
            const query = search.toLowerCase();
            const matchesSearch =
                !query ||
                item.university.toLowerCase().includes(query) ||
                item.country.toLowerCase().includes(query) ||
                item.city.toLowerCase().includes(query) ||
                item.location.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.ranking.toLowerCase().includes(query) ||
                item.badge.toLowerCase().includes(query);

            const matchesCountry =
                selectedCountry === 'All' ||
                item.country === selectedCountry;

            return matchesSearch && matchesCountry;
        });
    }, [search, selectedCountry]);

    const renderUniversityCard = useCallback(({ item }) => {
        return (
            <UniversityCard
                item={item}
                isFavorited={favorites.includes(item.id)}
                onToggleFavorite={() => toggleFavorite(item.id)}
                onPress={() => navigation.navigate('Details', { university: item })}
            />
        );
    }, [favorites, navigation, toggleFavorite]);

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={filteredUniversities}
                keyExtractor={item => item.id.toString()}
                renderItem={renderUniversityCard}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: height(3.5),
                }}
                ListHeaderComponent={
                    <>
                        <View style={styles.header}>
                            <View style={styles.headerTextContainer}>
                                <View style={styles.greetingRow}>
                                    <Ionicons
                                        name="hand-left"
                                        size={totalSize(1.5)}
                                        color="#2563EB"
                                    />
                                    <Text style={styles.greeting}>
                                        {' '}Hi there!
                                    </Text>
                                </View>
                                <Text style={styles.heading}>
                                    Explore Your Future
                                </Text>
                                <Text style={styles.subHeading}>
                                    Find the best study abroad programs around
                                    the world.
                                </Text>
                            </View>

                            <Image
                                source={require('../assets/globe.png')}
                                style={styles.globeImage}
                            />
                        </View>

                        <View style={styles.searchContainer}>
                            <Ionicons
                                name="search-outline"
                                size={totalSize(2.2)}
                                color="#94A3B8"
                            />

                            <TextInput
                                placeholder="Search universities or programs..."
                                value={search}
                                onChangeText={setSearch}
                                style={styles.input}
                                placeholderTextColor="#94A3B8"
                            />

                            <Ionicons
                                name="options-outline"
                                size={totalSize(2.2)}
                                color="#94A3B8"
                            />
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.filterContainer}>
                            {countryFilters.map(({ label, flag }) => {
                                const selected =
                                    selectedCountry === label;

                                return (
                                    <TouchableOpacity
                                        key={label}
                                        style={[
                                            styles.filterButton,
                                            selected &&
                                                styles.selectedFilterButton,
                                        ]}
                                        onPress={() =>
                                            setSelectedCountry(label)
                                        }>
                                        <Text
                                            style={[
                                                styles.filterText,
                                                selected &&
                                                    styles.selectedFilterText,
                                            ]}>
                                            {flag} {label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </>
                }
            />
        </SafeAreaView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FC',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: width(5),
        paddingTop: height(2.5),
    },

    headerTextContainer: {
        flex: 1,
        marginRight: width(2.5),
    },

    greetingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    greeting: {
        fontSize: totalSize(1.4),
        color: '#2563EB',
        fontWeight: '500',
    },

    heading: {
        fontSize: totalSize(2.6),
        fontWeight: 'bold',
        color: '#0F172A',
        marginTop: height(0.7),
    },

    subHeading: {
        fontSize: totalSize(1.4),
        color: '#64748B',
        marginTop: height(0.7),
        lineHeight: totalSize(2),
    },

    globeImage: {
        width: width(30),
        height: width(30),
        resizeMode: 'contain',
    },

    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: width(5),
        marginTop: height(2.5),
        backgroundColor: '#fff',
        borderRadius: totalSize(1.4),
        paddingHorizontal: width(4),
        height: height(6),
        elevation: 2,
    },

    input: {
        flex: 1,
        marginLeft: width(2.5),
        marginRight: width(2.5),
        color: '#0F172A',
        fontSize: totalSize(1.4),
    },

    filterContainer: {
        paddingHorizontal: width(5),
        paddingVertical: height(2.2),
    },

    filterButton: {
        backgroundColor: '#fff',
        paddingHorizontal: width(4),
        paddingVertical: height(1.2),
        borderRadius: totalSize(2.5),
        marginRight: width(2.5),
        borderWidth: 1,
        borderColor: '#E2E8F0',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },

    filterIcon: {
        marginRight: width(1.5),
    },

    selectedFilterButton: {
        backgroundColor: '#2563EB',
        borderColor: '#2563EB',
    },

    filterText: {
        color: '#0F172A',
        fontWeight: '500',
        fontSize: totalSize(1.3),
        flexShrink: 0,
    },

    selectedFilterText: {
        color: '#fff',
    },

    card: {
        backgroundColor: '#fff',
        marginHorizontal: width(5),
        marginBottom: height(1.7),
        borderRadius: totalSize(1.6),
        overflow: 'hidden',
        elevation: 2,
        height: height(22),
    },

    cardRow: {
        flexDirection: 'row',
        flex: 1,
    },

    cardImage: {
        width: width(33),
        height: '100%',
        borderTopLeftRadius: totalSize(1.6),
        borderBottomLeftRadius: totalSize(1.6),
    },

    cardContent: {
        flex: 1,
        padding: totalSize(1.2),
        justifyContent: 'space-between',
    },

    cardTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    universityLogo: {
        width: totalSize(3),
        height: totalSize(3),
        borderRadius: totalSize(1.4),
        marginRight: width(2),
    },

    universityName: {
        flex: 1,
        fontSize: totalSize(1.5),
        fontWeight: '700',
        color: '#0F172A',
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: height(0.5),
    },

    locationText: {
        color: '#64748B',
        fontSize: totalSize(1.2),
        marginLeft: width(1),
    },

    description: {
        marginTop: height(0.5),
        color: '#64748B',
        fontSize: totalSize(1.2),
        lineHeight: totalSize(1.8),
    },

    bottomRow: {
        marginTop: height(0.7),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    programChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFF6FF',
        paddingHorizontal: width(2),
        paddingVertical: height(0.5),
        borderRadius: totalSize(1.2),
    },

    programText: {
        marginLeft: width(1),
        color: '#2563EB',
        fontWeight: '600',
        fontSize: totalSize(1.1),
    },

    viewDetailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    viewDetailsText: {
        color: '#2563EB',
        fontWeight: '700',
        fontSize: totalSize(1.2),
        marginRight: totalSize(0.2),
    },
});