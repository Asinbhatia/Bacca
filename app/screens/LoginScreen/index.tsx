import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import React from 'react';
import MainLayout from '../../components/MainLayout';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {RootStackParams} from '../../navigation/types';
import Logo from '../../../assets/images/svg/Logo.svg';
import {BigText, RegularText, SmallText} from '../../components/MyText';
import Feather from 'react-native-vector-icons/Feather';
import {COLORS} from '../../styles';

const LoginScreen = () => {
  const [active, setActive] = React.useState(1);
  const [termsAccepted, setTermsAccepted] = React.useState(false);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();
  return (
    <MainLayout onBack={navigation.goBack}>
      <View style={{flex: 1}}>
        <View style={{alignItems: 'center', marginVertical: 20}}>
          <Logo />
        </View>
        <BigText style={{textAlign: 'center', marginBottom: 15}}>
          Lets You In
        </BigText>

        <TextInput
          placeholder="Enter User Name"
          style={{
            height: 50,
            borderWidth: 2,
            borderColor: 'black',
            borderRadius: 50,
            marginHorizontal: 15,
            paddingLeft: 15,
            marginVertical: 15,
          }}
        />
        <TextInput
          placeholder="Enter Your Number/Email"
          style={{
            height: 50,
            borderWidth: 2,
            borderColor: 'black',
            borderRadius: 50,
            marginHorizontal: 15,
            paddingLeft: 15,
          }}
        />

        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: 15,
            justifyContent: 'space-around',
            marginTop: 25,
          }}>
          <TouchableOpacity
            onPress={() => {
              setActive(1), navigation.navigate('VerifyOtp');
            }}
            style={{
              height: 50,
              borderWidth: 2,
              borderColor: 'black',
              borderRadius: 50,
              marginHorizontal: 15,
              width: '48%',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: active === 1 ? COLORS.primary : 'white',
            }}>
            <RegularText style={{fontSize: 15}}>Get OTP On Number</RegularText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActive(2), navigation.navigate('VerifyOtp');
            }}
            style={{
              height: 50,
              borderWidth: 2,
              borderColor: 'black',
              borderRadius: 50,
              marginHorizontal: 15,
              width: '48%',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: active === 2 ? COLORS.primary : 'white',
            }}>
            <RegularText style={{fontSize: 15}}>Get OTP On Email</RegularText>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 25,
            gap: 5,
          }}>
          <TouchableOpacity
            style={{
              backgroundColor: COLORS.primary,
              height: 20,
              width: 20,
              borderRadius: 5,
            }}
            onPress={() => setTermsAccepted(!termsAccepted)}>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {termsAccepted && (
                <Feather name={'check'} color={'black'} size={18} />
              )}
            </View>
          </TouchableOpacity>
          <RegularText style={{color: 'gray'}}>
            By continuing, you agree to our
          </RegularText>
        </View>
        <TouchableOpacity onPress={()=>navigation.navigate('TermsAndCondition')}>
        <RegularText style={{textAlign: 'center'}}>
          Terms of Services
        </RegularText>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('MainTab')}
          style={{marginTop: 30}}>
          <SmallText style={{color: COLORS.lightBlue, textAlign: 'center'}}>
            MainTabs
          </SmallText>
        </TouchableOpacity>
      </View>
    </MainLayout>
  );
};

export default LoginScreen;
