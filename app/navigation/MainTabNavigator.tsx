import React from 'react';
import { Dimensions, Image, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AntDesign from 'react-native-vector-icons/AntDesign';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import HomeStack from './HomeStack';
import ProfileStack from './ProfileStack';
import { COLORS } from '../styles';
import Feather from 'react-native-vector-icons/Feather';
import { TabNavigatorParams } from './types';
import WishlistStack from './WishlistStack';
import CartStack from './CartStack';
import TabBarShape from '../../assets/icon/svg/TabBg.svg';
import DineOff from '../../assets/icon/svg/DineOffSvg.svg';
import DineOn from '../../assets/icon/svg/DineOnSvg.svg';
import NotificationStack from './NotificationStack';
const Tab = createBottomTabNavigator<TabNavigatorParams>();
const { width } = Dimensions.get('screen');

const Dot = () => (
  <View
    style={{
      width: 5,
      height: 5,
      borderRadius: 5,
      backgroundColor: COLORS.primary,
      marginVertical: 5,
    }}
  />
);
// @ts-ignore
export const HideTabContext = React.createContext();
const MainTabNavigator = () => {
  const [hideTab, setHideTab] = React.useState(false);
  return (
    <HideTabContext.Provider value={{ hideTab, setHideTab }}>
      <Tab.Navigator
        initialRouteName="HomeTab"
        screenOptions={{
          tabBarHideOnKeyboard: true,
          headerShown: false,
          tabBarStyle: {
            height: 80,
            backgroundColor: 'black',
            borderColor: COLORS.transparent,
            borderWidth: 0,
            elevation: 0,
            opacity: hideTab ? 0 : 1,
            borderTopRightRadius: 20,
            borderTopLeftRadius: 20,
          },
          tabBarShowLabel: false,
          tabBarBackground: () => {
            return (
              <View
                style={{
                  position: 'absolute',
                  zIndex: 1,
                  bottom: -10,
                  backgroundColor: 'transparent',
                }}>
                {/* <TabBarShape width={width} /> */}
                {/* <Image style={{width:'100%', height:100}} source={require('../../assets/icon/Subtract.png')}/> */}
              </View>
            );
          },
        }}>
        <Tab.Screen
          options={{
            tabBarLabel: '',
            tabBarActiveTintColor: COLORS.primary,
            tabBarIcon: ({ focused }) => {
              return (
                <React.Fragment>
                  <AntDesign
                    style={{ marginTop: 10 }}
                    color={focused ? COLORS.primary : COLORS.white}
                    size={focused ? 25 : 24}
                    name="home"
                  />
                  {focused && <Dot />}
                </React.Fragment>
              );
            },
          }}
          name="HomeTab"
          component={HomeStack}
        />
        <Tab.Screen
          options={{
            tabBarLabel: '',
            tabBarActiveTintColor: COLORS.primary,
            tabBarIcon: ({ focused }) => {
              return (
                <React.Fragment>
                  <AntDesign
                    style={{ marginTop: 10 }}
                    color={focused ? COLORS.primary : COLORS.white}
                    size={focused ? 25 : 24}
                    name="hearto"
                  />
                  {focused && <Dot />}
                </React.Fragment>
              );
            },
          }}
          name="WishlistTab"
          component={WishlistStack}
        />

        <Tab.Screen
          options={{
            tabBarLabel: '',
            tabBarActiveTintColor: COLORS.primary,
            tabBarIcon: ({ focused }) => {
              return (
                <View
                  style={{
                    position: 'absolute',
                    backgroundColor: '#111',
                    top: -30,
                    width: 55,
                    height: 55,
                    borderRadius: 55,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <SimpleLineIcons
                    color={focused ? COLORS.primary : COLORS.white}
                    size={focused ? 25 : 24}
                    name="handbag"
                  />
                </View>
              );
            },
          }}
          name="CartTab"
          component={CartStack}
        />

        <Tab.Screen
          options={{
            tabBarLabel: '',
            tabBarActiveTintColor: COLORS.primary,
            tabBarIcon: ({ focused }) => {
              return (
                <React.Fragment>
                  <Feather
                  style={{ marginTop: 10 }}
                    name="bell"
                    size={focused ? 25 : 24}
                    color={focused ? COLORS.primary : COLORS.white}
                  />
                  {focused && <Dot />}
                </React.Fragment>
              );
            },
          }}
          name="NotificationTab"
          component={NotificationStack}
        />
        <Tab.Screen
          options={{
            tabBarLabel: '',
            tabBarActiveTintColor: COLORS.primary,
            tabBarIcon: ({ focused }) => {
              return (
                <React.Fragment>
                  <Feather
                    style={{ marginTop: 10 }}
                    color={focused ? COLORS.primary : COLORS.white}
                    size={focused ? 25 : 24}
                    name="user"
                  />
                  {focused && <Dot />}
                </React.Fragment>
              );
            },
          }}
          name="ProfileTab"
          component={ProfileStack}
        />
      </Tab.Navigator>
    </HideTabContext.Provider>
  );
};

export default MainTabNavigator;
