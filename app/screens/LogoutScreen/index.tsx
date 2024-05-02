import React, {useEffect} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';

// ICONS
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useDispatch, useSelector} from 'react-redux';
import {COLORS} from '../../styles';
import {BigText, RegularText, SmallText} from '../../components/MyText';
import Line from '../../components/Line';
import {RootStackParams} from '../../navigation/types';
import MainLayout from '../../components/MainLayout';
import SvgImage from '../../../assets/images/svg/Logout.svg';
import PrimaryBtn from '../../components/PrimaryBtn';

const LogoutScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();
  return (
    <MainLayout title="Log Out" onBack={navigation.goBack}>
      <ScrollView style={{flex: 1}}>
        <View
          style={{
            width: '100%',
            height: 350,
            // backgroundColor: 'gray',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 10,
          }}>
          <SvgImage />
        </View>
        <BigText style={{textAlign: 'center'}}>Are you sure you want</BigText>
        <BigText style={{textAlign: 'center'}}>to log out?</BigText>

        <View style={{gap: 15, marginTop: 60}}>
          <PrimaryBtn
            onPress={() => navigation.navigate('Login')}
            containerStyle={{backgroundColor: 'white'}}
            text="Sure"
          />
          <PrimaryBtn onPress={() => navigation.goBack()} text="Cancel" />
        </View>
      </ScrollView>
    </MainLayout>
  );
};

export default LogoutScreen;
