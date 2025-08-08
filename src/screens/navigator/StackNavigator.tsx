import { createStackNavigator } from '@react-navigation/stack';
import { ScreenPrincipal } from '../ScreenPrincipal';
import { Screen2 } from '../Screen2';
import { PRIMARY_COLOR } from '../../commons/constants';
import { Screen1 } from '../Screen1';
import { Screen3 } from '../Screen3';
import { Screen4 } from '../Screen4';

const Stack = createStackNavigator();

export const StackNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                cardStyle: {
                    backgroundColor: PRIMARY_COLOR
                }
            }}>
            <Stack.Screen name="Home" options={{ headerShown: false }} component={ScreenPrincipal} />
            <Stack.Screen name="Screen1" options={{ headerShown: false }} component={Screen1} />
            <Stack.Screen name="Screen2" options={{ headerShown: false }} component={Screen2} />
            <Stack.Screen name="Screen3" options={{ headerShown: false }} component={Screen3} />
            <Stack.Screen name="Screen4" options={{ headerShown: false }} component={Screen4} />
        </Stack.Navigator>
    );
}