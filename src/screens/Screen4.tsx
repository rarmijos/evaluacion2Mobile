import { CommonActions, useNavigation } from '@react-navigation/native';
import React from 'react'
import { styles } from './components/theme/appTheme';
import { StatusBar, Text, View } from 'react-native';
import { PRIMARY_COLOR } from '../commons/constants';
import { ImputComponent } from './components/InputComponent';
import { ButtonComponent } from './components/ButtonComponent';

export const Screen4 = () => {
    //hook de navegacion
    const navigation = useNavigation();
    //
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <Text style={styles.title}>Bienvenido</Text>
            <ImputComponent placeholder='Nombre' keyboardType='default' />
            <ButtonComponent texto='Principal' onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Home' }))} />
        </View>
    )
}
