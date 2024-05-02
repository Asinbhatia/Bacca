import React, {useEffect} from 'react';
import {Image, ScrollView, TouchableOpacity, View} from 'react-native';

// COMPONENTS

// ICONS
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {COLORS} from '../../styles';
import {RegularText, SmallText} from '../../components/MyText';
import Line from '../../components/Line';
import {RootStackParams} from '../../navigation/types';
import TabBarHeader from '../../components/TabBarHeader';

const DUMMY_IMAGE =
  'https://cdn.pixabay.com/photo/2015/05/01/19/40/girl-748932_640.jpg';

type RowProps = {
  text: string;

  icon: () => React.ReactNode;
  onPress?: () => void;
};

const Row = ({text, icon, onPress}: RowProps) => {
  return (
    <React.Fragment>
      <TouchableOpacity
        onPress={onPress}
        style={{
          width: '90%',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 15,
        }}>
        <View
          style={{
            width: 55,
            height: 55,
            backgroundColor: COLORS.white,
            borderRadius: 60,
            justifyContent: 'center',
            alignItems: 'center',
            borderColor: COLORS.black,
            borderWidth: 2,
          }}>
          {icon && icon()}
        </View>
        <RegularText style={{flex: 1}}>{text}</RegularText>
        <AntDesign name="right" color={COLORS.black} size={15} />
      </TouchableOpacity>
      <Line />
    </React.Fragment>
  );
};

const ProfileScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const isFocused = useIsFocused();

  return (
    <TabBarHeader
      onBack={navigation.goBack}
      title="Account"
      onPress={() => navigation.navigate('Setting')}>
      {/* <FullScreenLoader
        loading={loadings[combineThunkType['users/fetchUserById']]}
      /> */}
      <ScrollView
        contentContainerStyle={{
          alignItems: 'center',
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            marginTop: 20,
            marginHorizontal: 20,
          }}>
          <View
            style={{
              width: 85,
              height: 85,
              backgroundColor: 'grey',
              borderRadius: 85,
            }}>
            <Image
              source={{uri: DUMMY_IMAGE}}
              style={{
                width: 85,
                height: 85,
                borderRadius: 85,
              }}
            />
          </View>
          <View style={{flex: 1, marginTop: 15}}>
            <RegularText>{'Jessica Smith'}</RegularText>
            <SmallText style={{opacity: 0.6}}>{'+1-234-567-8899'}</SmallText>
          </View>
          <View style={{marginTop: 15}}>
            <TouchableOpacity
              onPress={() => navigation.navigate('EditProfile')}
              style={{
                backgroundColor: COLORS.primary,
                width: 40,
                height: 40,
                borderColor: COLORS.black,
                borderWidth: 2,
                borderRadius: 30,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Feather name="edit-2" size={20} color={COLORS.black} />
            </TouchableOpacity>
          </View>
        </View>

        <Line style={{marginTop: 50}} />

        <Row
          onPress={() => navigation.navigate('MyWallet')}
          icon={() => (
            <MaterialCommunityIcons
              name="wallet-outline"
              color="#333"
              size={24}
            />
          )}
          text="My Wallet"
        />
        <Row
          onPress={() => navigation.navigate('MyOrders')}
          icon={() => (
            <MaterialCommunityIcons
              name="shopping-outline"
              color="#333"
              size={24}
            />
          )}
          text="My Orders"
        />
        <Row
          onPress={() => navigation.navigate('PaymentMethod')}
          icon={() => <AntDesign name="creditcard" color="#333" size={24} />}
          text="Payments Methods"
        />
        <Row
          onPress={() => navigation.navigate('MyAddress')}
          icon={() => <Octicons name="location" color="#333" size={24} />}
          // onPress={() => navigation.navigate('Help')}
          text="Delivery Address"
        />
        <Row
          icon={() => <Feather name="gift" color="#333" size={24} />}
          text="Promocodes $ Gift Cards"
        />
        <Row
          onPress={() => navigation.navigate('Logout')}
          icon={() => (
            <MaterialCommunityIcons name="logout" color="#333" size={24} />
          )}
          text="Logout"
        />
        <View style={{height: 40}}></View>
      </ScrollView>
    </TabBarHeader>
  );
};

export default ProfileScreen;
