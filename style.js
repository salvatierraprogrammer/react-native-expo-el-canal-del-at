import { Platform, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const style = StyleSheet.create ({

    mainContainer: {
        flex:1,
        paddingTop: Platform.OS == 'android' ? 25 : 0,
    },
});

export default style;