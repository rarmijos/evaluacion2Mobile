import { CommonActions, useNavigation } from '@react-navigation/native';
import React from 'react'
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { PRIMARY_COLOR } from '../commons/constants';
import { styles } from './components/theme/appTheme';
import { ButtonComponent } from './components/ButtonComponent';
import { Screen2 } from './Screen2';

export const ScreenPrincipal = () => {

    //hook de navegacion
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <Text style={styles.title}>Bienvenido</Text>
            <ButtonComponent texto='Imagen 1' onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Screen1' }))} />
            <ButtonComponent texto='Imagen 2' onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Screen2' }))} />
            <ButtonComponent texto='Numero Mayor' onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Screen3' }))} />
            <ButtonComponent texto='Numero Menor' onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Screen4' }))} />
        </View>
    )
}
