import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, Platform } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import GridScreen from '../screens/GridScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

type TabIconProps = {
    focused: boolean;
    color: string;
};

function HomeIcon({ focused }: TabIconProps) {
    return <Text style={{ fontSize: 22 }}>{focused ? '🏠' : '🏡'}</Text>;
}

function GridIcon({ focused }: TabIconProps) {
    return <Text style={{ fontSize: 22 }}>{focused ? '📊' : '📋'}</Text>;
}

function SettingsIcon({ focused }: TabIconProps) {
    return <Text style={{ fontSize: 22 }}>{focused ? '⚙️' : '🔧'}</Text>;
}

export default function AppNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#0066cc',
                tabBarInactiveTintColor: '#999',
                tabBarStyle: {
                    backgroundColor: '#ffffff',
                    borderTopWidth: 1,
                    borderTopColor: '#e0e0e0',
                    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
                    paddingTop: 8,
                    height: Platform.OS === 'ios' ? 80 : 65,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: (props) => <HomeIcon {...props} />,
                }}
            />
            <Tab.Screen
                name="Grid"
                component={GridScreen}
                options={{
                    tabBarLabel: 'Grid',
                    tabBarIcon: (props) => <GridIcon {...props} />,
                }}
            />
            <Tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    tabBarLabel: 'Settings',
                    tabBarIcon: (props) => <SettingsIcon {...props} />,
                }}
            />
        </Tab.Navigator>
    );
}