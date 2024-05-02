import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View, } from 'react-native';

// COMPONENTS
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {MediumText, RegularText, SmallText} from '../../components/MyText';
import {RootStackParams} from '../../navigation/types';
import MainLayout from '../../components/MainLayout';
import { COLORS } from '../../styles';

const TermsAndConditionScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();
  return (
    <MainLayout title="Terms & Condition " onBack={navigation.goBack}>
      <ScrollView
        contentContainerStyle={{
          marginHorizontal: 15,
        }}>
        <MediumText>1. User Information</MediumText>
        <SmallText style={{marginTop: 10}}>
          Egestas nunc neque sed lobortis tellus, sociis justo felis. Id amet
          orci auctor diam dolor et metus. Fringilla nulla mauris fermentum,
          nisl diam diam. Urna maecenas id non enim massa id quis magna.
          Vulputate sapien elit habitasse elementum nibh aliquam sed. Nisi
          aliquet mus commodo interdum nisi, faucibus. Aliquet lectus ipsum
          massa viverra urna egestas.
        </SmallText>
        <SmallText style={{marginVertical: 10, marginBottom: 15}}>
          Libero vulputate porta nisl tortor vitae. Proin pellentesque
          parturient ac euismod tortor malesuada pellentesque. Turpis leo
          blandit tristique eu phasellus viverra.
        </SmallText>
        <SmallText style={{marginBottom: 15}}>
          At adipiscing bibendum ultricies vitae at scelerisque dui turpis et.
          Aliquam lorem dui aliquet leo sed mauris, amet, at. At volutpat vel
          eget leo. Integer rhoncus odio massa arcu condimentum. Ac laoreet id
          malesuada vel metus egestas lacinia.
        </SmallText>

        <MediumText>2. Cookies</MediumText>
        <SmallText style={{marginTop: 10}}>
          Egestas nunc neque sed lobortis tellus, sociis justo felis. Id amet
          orci auctor diam dolor et metus. Fringilla nulla mauris fermentum,
          nisl diam diam. Urna maecenas id non enim massa id quis magna.
          Vulputate sapien elit habitasse elementum nibh aliquam sed. Nisi
          aliquet mus commodo interdum nisi, faucibus. Aliquet lectus ipsum
          massa viverra urna egestas.
        </SmallText>
        <SmallText style={{marginVertical: 10, marginBottom: 15}}>
          Libero vulputate porta nisl tortor vitae. Proin pellentesque
          parturient ac euismod tortor malesuada pellentesque. Turpis leo
          blandit tristique eu phasellus viverra.
        </SmallText>
        <SmallText style={{marginBottom: 15}}>
          At adipiscing bibendum ultricies vitae at scelerisque dui turpis et.
          Aliquam lorem dui aliquet leo sed mauris, amet, at. At volutpat vel
          eget leo. Integer rhoncus odio massa arcu condimentum. Ac laoreet id
          malesuada vel metus egestas lacinia.
        </SmallText>

        <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <TouchableOpacity
            onPress={()=>navigation.goBack()}
            style={styles.btn}>
                <RegularText>Decline</RegularText>
            </TouchableOpacity>
            <TouchableOpacity
            onPress={()=>navigation.goBack()}
            style={[styles.btn,{backgroundColor:COLORS.primary}]}>
                <RegularText>Accept</RegularText>
            </TouchableOpacity>
        </View>

      </ScrollView>
    </MainLayout>
  );
};

export default TermsAndConditionScreen;

const styles = StyleSheet.create(
    {
        btn :{
            width:'48%',height:50,
            alignItems:'center',
            justifyContent:'center',
            borderRadius:50,
            borderWidth:2,
        }
    }
)