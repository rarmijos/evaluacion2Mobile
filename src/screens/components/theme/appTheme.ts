import { StyleSheet } from "react-native";
import { SECONDARY_COLOR } from "../../../commons/constants";


export const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: SECONDARY_COLOR,
        marginTop: 150,
        paddingHorizontal: 20,
        paddingVertical: 30,
        textAlign: 'center',
    },
    image:{
        alignSelf: 'center',
        width: 400,
        height: 700,
    },
    button:{
        position: 'absolute',
        top: -400,
        alignSelf: 'center',
        backgroundColor: SECONDARY_COLOR,
        padding: 10,
    },
    text:{
        color: SECONDARY_COLOR,
        marginTop: 20,
        fontWeight: 'bold',
        fontSize: 20,
    }
})