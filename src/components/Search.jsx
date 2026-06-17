import React from 'react';
import {
    View,
    TextInput,
    StyleSheet,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

const Search = ({
    value,
    onChangeText,
    placeholder = 'Search universities...',
}) => {
    return (
        <View style={styles.container}>
            <Ionicons
                name="search-outline"
                size={22}
                color="#64748B"
            />

            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor="#94A3B8"
                style={styles.input}
            />
        </View>
    );
};

export default Search;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        paddingHorizontal: 15,
        borderRadius: 15,
        height: 55,
        elevation: 2,
    },

    input: {
        flex: 1,
        marginLeft: 10,
        color: '#0F172A',
        fontSize: 16,
    },
});