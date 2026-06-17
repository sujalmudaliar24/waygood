import React from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

const InfoCard = ({ title, value }) => {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>
                {title}
            </Text>

            <Text style={styles.value}>
                {value}
            </Text>
        </View>
    );
};

export default InfoCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 15,
        width: '48%',
        marginBottom: 12,
        elevation: 2,
    },

    title: {
        fontSize: 13,
        color: '#64748B',
        marginBottom: 5,
    },

    value: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
});