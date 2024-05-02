import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import MainLayout from '../../components/MainLayout';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {RootStackParams} from '../../navigation/types';
import {BigText, RegularText, SmallText} from '../../components/MyText';
import {COLORS} from '../../styles';
import OtpInputs from 'react-native-otp-inputs';
import PrimaryBtn from '../../components/PrimaryBtn';

const VerifyOtpScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();

  const [otp, setOtp] = useState('');

  return (
    <MainLayout title="Verify Email" onBack={navigation.goBack}>
      <View style={{flex: 1}}>
        <RegularText
          style={{
            paddingHorizontal: 15,
            textAlign: 'center',
            color: 'gray',
            marginTop: 50,
            marginBottom: 30,
          }}>
          Please enter the verification code we sent to your email *** ***
          *@gmail.com
        </RegularText>

        <OtpInputs
          style={{
            flexDirection: 'row',
            alignSelf: 'center',
          }}
          focusStyles={{
            backgroundColor: 'transparent',
            borderColor: COLORS.primary,
            borderWidth: 2,
            borderRadius: 50,
          }}
          autofillFromClipboard={false}
          inputContainerStyles={{
            borderColor: 'black',
            borderWidth: 2,
            borderRadius: 50,
            margin: 5,
          }}
          inputStyles={{
            backgroundColor: 'transparent',
            width: 60,
            height: 60,
            fontSize: 25,
            textAlign: 'center',
            color: 'black',
          }}
          handleChange={code => setOtp(code)}
          numberOfInputs={4}
        />

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            marginHorizontal: 15,
            marginVertical: 10,
            marginBottom: 30,
          }}>
          <RegularText style={{color: 'gray'}}>Not yet get? </RegularText>
          <TouchableOpacity>
            <RegularText style={{fontWeight: '500'}}> Resend OTP</RegularText>
          </TouchableOpacity>
        </View>

        <PrimaryBtn
          onPress={() => navigation.navigate('LanguageSelect')}
          text="Verify"
        />

        <View
          style={{
            height: 100,
            width: 100,
            borderRadius: 100,
            borderWidth: 2,
            alignSelf: 'center',
            marginTop: 80,
            alignItems: 'center',
            justifyContent: 'center',
            borderStyle: 'dashed',
          }}>
          <RegularText style={{fontSize: 20}}>50 Sec</RegularText>
          <RegularText style={{color: 'gray'}}>left</RegularText>
        </View>
      </View>
    </MainLayout>
  );
};

export default VerifyOtpScreen;
