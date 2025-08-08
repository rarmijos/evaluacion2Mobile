import React, { useState } from 'react';
import { StatusBar, Text, View } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { styles } from './components/theme/appTheme';
import { PRIMARY_COLOR } from '../commons/constants';
import { ImputComponent } from './components/InputComponent';
import { ButtonComponent } from './components/ButtonComponent';

export const Screen3 = () => {

    // hook de navegacion
    const navigation = useNavigation();

    const [numero1, num1] = useState('');
    const [numero2, num2] = useState('');
    const [resultado, Resultado] = useState('');

    const comparar = () => {
        const a = (numero1);
        const b = (numero2);

        if (a > b) {
            Resultado('El numero 1 es mayor');
        } else if (b > a) {
            Resultado('El numero 2 es mayor');
        } else {
            Resultado('Ambos numeros son iguales');
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <Text style={styles.title}>Bienvenido</Text>

            <ImputComponent placeholder='Numero 1' keyboardType='numeric' onChangeText={num1}value={numero1}/>
            <ImputComponent placeholder='Numero 2' keyboardType='numeric' onChangeText={num2}value={numero2}/>

            <ButtonComponent texto='Resultado' onPress={comparar} />
            <Text style={styles.text}>{resultado}</Text>

            <ButtonComponent
                texto='Principal'
                onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Home' }))}
            />
        </View>
    );
};
