import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import MainLayout from '../../../components/MainLayout';
import {BigText, SmallText} from '../../../components/MyText';
import {ScrollView} from 'react-native';
import PrimaryBtn from '../../../components/PrimaryBtn';
import ThankYouForOrderSvg from '../../../../assets/icon/svg/ThankYouForOrder.svg';
import {COLORS} from '../../../styles';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {CartStackParams, RootStackParams} from '../../../navigation/types';

const ThankYouScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();

  return (
    <MainLayout onBack={navigation.goBack} title="Confirmation">
      <ScrollView
        contentContainerStyle={{alignItems: 'center', paddingBottom: 100}}>
        <View style={{marginVertical: 20}}>
          <ThankYouForOrderSvg />
        </View>
        <BigText style={{textAlign: 'center', width: '90%'}}>
          Thank You For Your Order!
        </BigText>

        <SmallText
          style={{
            marginVertical: 20,
          }}>
          Your Order will be delivered on time
        </SmallText>
        <PrimaryBtn
          onPress={() => navigation.navigate('TrackOrder')}
          text="Track My Order "
          containerStyle={{
            width: '80%',
            marginVertical: 20,
            backgroundColor: COLORS.white,
          }}
          textStyle={{
            color: COLORS.black,
          }}
        />
        {/* <PrimaryBtn
          onPress={() => navigation.navigate('CancelOrder')}
          text="Cancel Order"
          containerStyle={{
            width: '80%',
            marginBottom: 20,
            backgroundColor: COLORS.white,
          }}
          textStyle={{
            color: COLORS.black,
          }}
        /> */}
        <PrimaryBtn
          //@ts-ignore
          onPress={() => navigation.navigate('HomeTab')}
          text="Go To Home"
          containerStyle={{width: '80%'}}
        />
      </ScrollView>
    </MainLayout>
  );
};

export default ThankYouScreen;

const styles = StyleSheet.create({});
