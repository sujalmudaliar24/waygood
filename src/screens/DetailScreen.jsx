import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { width, height, totalSize } from 'react-native-dimension';

const TABS = ['About', 'Ranking', 'Tuition', 'Programs', 'Location'];

const DetailScreen = ({ route, navigation }) => {
    const { university } = route.params;
    const [isFavorited, setIsFavorited] = useState(false);
    const [activeTab, setActiveTab] = useState('About');
    const scrollViewRef = useRef(null);
    const sectionPositions = useRef({});

    const handleTabPress = (tab) => {
        setActiveTab(tab);
        const y = sectionPositions.current[tab];
        if (y !== undefined && scrollViewRef.current) {
            scrollViewRef.current.scrollTo({ y: y - height(2), animated: true });
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
            <ScrollView
                ref={scrollViewRef}
                showsVerticalScrollIndicator={false}
                bounces={false}
            >
                <View style={styles.bannerContainer}>
                    <Image
                        source={{ uri: university.image }}
                        style={styles.banner}
                    />

                    <TouchableOpacity
                        style={[styles.overlayButton, styles.backButton]}
                        onPress={() => navigation.goBack()}
                        activeOpacity={0.7}
                    >
                        <Ionicons name="arrow-back" size={totalSize(2.2)} color="#0F172A" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.overlayButton, styles.heartButton]}
                        activeOpacity={0.7}
                        onPress={() => setIsFavorited(prev => !prev)}
                    >
                        <Ionicons
                            name={isFavorited ? 'heart' : 'heart-outline'}
                            size={totalSize(2.2)}
                            color={isFavorited ? '#EF4444' : '#0F172A'}
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.infoCard}>
                    <View style={styles.infoCardRow}>
                        <View style={styles.logoContainer}>
                            <Image
                                source={{ uri: university.logo }}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                        </View>
                        <View style={styles.infoCardRight}>
                            <Text style={styles.universityName}>
                                {university.university}
                            </Text>
                            <Text style={styles.countryText}>
                                {university.flag} {university.country}
                            </Text>
                            <View style={styles.badgeChip}>
                                <Ionicons
                                    name="globe-outline"
                                    size={totalSize(1.4)}
                                    color="#2563EB"
                                />
                                <Text style={styles.badgeText}>
                                    {university.badge}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={styles.tabContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                    >
                        {TABS.map((tab) => (
                            <TouchableOpacity
                                key={tab}
                                style={[
                                    styles.tabButton,
                                    activeTab === tab && styles.selectedTabButton,
                                ]}
                                activeOpacity={0.7}
                                onPress={() => handleTabPress(tab)}
                            >
                                <Text
                                    style={[
                                        styles.tabText,
                                        activeTab === tab && styles.selectedTabText,
                                    ]}
                                >
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <View
                    style={styles.sectionCard}
                    onLayout={(e) => { sectionPositions.current['About'] = e.nativeEvent.layout.y; }}
                >
                    <View style={styles.sectionRow}>
                        <View style={styles.iconCircleBlue}>
                            <Ionicons
                                name="document-text-outline"
                                size={totalSize(2.2)}
                                color="#2563EB"
                            />
                        </View>
                        <View style={styles.sectionContent}>
                            <Text style={styles.sectionTitle}>About</Text>
                            <Text style={styles.sectionDescription}>
                                {university.description}
                            </Text>
                        </View>
                    </View>
                </View>

                <View
                    style={styles.sectionCard}
                    onLayout={(e) => { sectionPositions.current['Ranking'] = e.nativeEvent.layout.y; }}
                >
                    <View style={styles.sectionRow}>
                        <View style={styles.iconCircleBlue}>
                            <Ionicons
                                name="trophy-outline"
                                size={totalSize(2.2)}
                                color="#2563EB"
                            />
                        </View>
                        <View style={styles.sectionContent}>
                            <Text style={styles.sectionLabel}>Ranking</Text>
                            <Text style={styles.sectionValue}>
                                {university.ranking}
                            </Text>
                        </View>
                    </View>
                </View>

                <View
                    style={styles.sectionCard}
                    onLayout={(e) => { sectionPositions.current['Tuition'] = e.nativeEvent.layout.y; }}
                >
                    <View style={styles.sectionRow}>
                        <View style={styles.iconCircleBlue}>
                            <Ionicons
                                name="card-outline"
                                size={totalSize(2.2)}
                                color="#2563EB"
                            />
                        </View>
                        <View style={styles.sectionContent}>
                            <Text style={styles.sectionLabel}>Tuition Fee</Text>
                            <Text style={styles.sectionValue}>{university.tuition}</Text>
                            <View style={styles.sectionDivider} />
                            <Text style={styles.sectionLabel}>Duration</Text>
                            <Text style={styles.sectionValue}>{university.duration}</Text>
                        </View>
                    </View>
                </View>

                <View
                    style={styles.sectionCard}
                    onLayout={(e) => { sectionPositions.current['Programs'] = e.nativeEvent.layout.y; }}
                >
                    <View style={styles.sectionRow}>
                        <View style={styles.iconCircleBlue}>
                            <Ionicons
                                name="school-outline"
                                size={totalSize(2.2)}
                                color="#2563EB"
                            />
                        </View>
                        <View style={styles.sectionContent}>
                            <Text style={styles.sectionLabel}>Programs</Text>
                            <Text style={styles.sectionValue}>{university.programs}</Text>
                            <View style={styles.sectionDivider} />
                            <Text style={styles.sectionLabel}>Intake</Text>
                            <Text style={styles.sectionValue}>{university.intake}</Text>
                        </View>
                    </View>
                </View>

                <View
                    style={styles.sectionCard}
                    onLayout={(e) => { sectionPositions.current['Location'] = e.nativeEvent.layout.y; }}
                >
                    <View style={styles.sectionRow}>
                        <View style={styles.iconCircleGreen}>
                            <Ionicons
                                name="location-outline"
                                size={totalSize(2.2)}
                                color="#10B981"
                            />
                        </View>
                        <View style={styles.sectionContent}>
                            <Text style={styles.sectionLabel}>Location</Text>
                            <Text style={styles.sectionValue}>{university.location}</Text>
                            <View style={styles.sectionDivider} />
                            <Text style={styles.sectionLabel}>City</Text>
                            <Text style={styles.sectionValue}>{university.city}</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.ctaButton}
                    activeOpacity={0.8}
                >
                    <Ionicons name="globe-outline" size={totalSize(2)} color="#FFFFFF" />
                    <Text style={styles.ctaText}>Explore Programs</Text>
                    <Ionicons
                        name="chevron-forward"
                        size={totalSize(2)}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

export default DetailScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FC',
    },
    bannerContainer: {
        position: 'relative',
    },
    banner: {
        width: '100%',
        height: height(37),
    },
    overlayButton: {
        position: 'absolute',
        width: totalSize(4.2),
        height: totalSize(4.2),
        borderRadius: totalSize(2.1),
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    backButton: {
        top: height(6),
        left: width(4),
    },
    heartButton: {
        top: height(6),
        right: width(4),
    },
    infoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: totalSize(2.4),
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        marginTop: -height(7.5),
        marginHorizontal: width(4),
        padding: totalSize(2),
    },
    infoCardRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    logoContainer: {
        width: totalSize(10),
        height: totalSize(10),
        borderRadius: totalSize(1.6),
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    logo: {
        width: totalSize(9),
        height: totalSize(9),
    },
    infoCardRight: {
        flex: 1,
        marginLeft: width(4),
        justifyContent: 'center',
    },
    universityName: {
        fontSize: totalSize(2.2),
        fontWeight: 'bold',
        color: '#0F172A',
    },
    countryText: {
        fontSize: totalSize(1.5),
        color: '#64748B',
        marginTop: height(0.7),
    },
    badgeChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EFF6FF',
        borderRadius: totalSize(2),
        paddingHorizontal: width(3),
        paddingVertical: height(0.7),
        alignSelf: 'flex-start',
        marginTop: height(1.2),
    },
    badgeText: {
        fontSize: totalSize(1.2),
        fontWeight: '600',
        color: '#2563EB',
        marginLeft: totalSize(0.5),
    },
    tabContainer: {
        paddingHorizontal: width(4),
        paddingVertical: height(1.5),
    },
    tabButton: {
        backgroundColor: '#fff',
        paddingHorizontal: width(4),
        paddingVertical: height(1),
        borderRadius: totalSize(2.5),
        marginRight: width(2.5),
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    selectedTabButton: {
        backgroundColor: '#2563EB',
        borderColor: '#2563EB',
    },
    tabText: {
        color: '#0F172A',
        fontWeight: '500',
        fontSize: totalSize(1.3),
    },
    selectedTabText: {
        color: '#fff',
    },
    sectionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: totalSize(1.6),
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        padding: totalSize(2),
        marginTop: height(1.7),
        marginHorizontal: width(4),
    },
    sectionRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconCircleBlue: {
        width: totalSize(4.8),
        height: totalSize(4.8),
        borderRadius: totalSize(2.4),
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconCircleGreen: {
        width: totalSize(4.8),
        height: totalSize(4.8),
        borderRadius: totalSize(2.4),
        backgroundColor: '#ECFDF5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sectionContent: {
        flex: 1,
        marginLeft: width(3.5),
    },
    sectionTitle: {
        fontSize: totalSize(1.7),
        fontWeight: 'bold',
        color: '#0F172A',
    },
    sectionDescription: {
        fontSize: totalSize(1.4),
        color: '#64748B',
        marginTop: height(0.7),
        lineHeight: totalSize(2.2),
    },
    sectionLabel: {
        fontSize: totalSize(1.3),
        color: '#94A3B8',
        fontWeight: '500',
    },
    sectionValue: {
        fontSize: totalSize(1.7),
        fontWeight: 'bold',
        color: '#0F172A',
        marginTop: height(0.4),
    },
    sectionDivider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: height(1),
    },
    ctaButton: {
        backgroundColor: '#2563EB',
        borderRadius: totalSize(1.6),
        height: height(7),
        marginHorizontal: width(4),
        marginTop: height(3),
        marginBottom: height(5),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: width(5),
    },
    ctaText: {
        color: '#FFFFFF',
        fontSize: totalSize(1.6),
        fontWeight: 'bold',
        marginLeft: width(2),
        flex: 1,
        textAlign: 'center',
    },
});