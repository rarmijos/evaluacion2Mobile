import { CommonActions, useNavigation } from '@react-navigation/native';
import React from 'react'
import { Image, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './components/theme/appTheme';
import { PRIMARY_COLOR } from '../commons/constants';
import { ButtonComponent } from './components/ButtonComponent';

export const Screen2 = () => {

    //hook de navegacion
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <Image
                style={styles.image}
                source={{ uri: 'https://www.xtrafondos.com/thumbs/vertical/webp/1_12349.webp' }}
            />
            <ButtonComponent texto='Principal' onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Home' }))} />
        </View>
    )
}
