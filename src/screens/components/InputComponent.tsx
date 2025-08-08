import React from 'react'
import { KeyboardTypeOptions, StyleSheet, TextInput } from 'react-native'
import { IMPUT_COLOR } from '../../commons/constants';

interface Props {
    placeholder: string;
    keyboardType: KeyboardTypeOptions;
    onChangeText: (text: string) => void;
    value: string;

}

export const ImputComponent = ({ placeholder, keyboardType, onChangeText, value }: Props) => {
    return (
        <TextInput
            placeholder={placeholder}
            keyboardType={keyboardType} //keyboardTypeOpcions
            style={styles.imputText}
            onChangeText={onChangeText}
            value={value}
        />
    )
}

const styles = StyleSheet.create({
    imputText: {
        backgroundColor: IMPUT_COLOR,
        paddingHorizontal: 20,
        margin: 10,
        borderRadius: 10,
        width: 150,
    }
})