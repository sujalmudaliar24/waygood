<TouchableOpacity
    style={styles.card}
    onPress={() =>
        navigation.navigate('Details', {
            university: item,
        })
    }>

    <Image
        source={{ uri: item.image }}
        style={styles.image}
    />

    <View style={styles.info}>
        <Text style={styles.name}>
            {item.university}
        </Text>

        <Text style={styles.country}>
            {item.country}
        </Text>

        <Text
            numberOfLines={2}
            style={styles.description}>
            {item.description}
        </Text>

        <Text style={styles.viewDetails}>
            View Details →
        </Text>
    </View>

</TouchableOpacity>