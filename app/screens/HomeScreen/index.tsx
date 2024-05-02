import React from 'react';
import {View,TouchableOpacity, ScrollView} from 'react-native';
import SearchBar from '../../components/SearchBar';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import { RootStackParams} from '../../navigation/types';
import {
  MediumText,
  RegularText,
} from '../../components/MyText';
import AntDesign from 'react-native-vector-icons/AntDesign';
import TodayGreatDeal from './TodayGreatDeal';
import FoodItems from './FoodItems';
import SpecialOffers from './SpecialOffers';
import NearByYou from './NearByYou';
import useKeyboardTabHide from '../../hooks/useKeyboardTabHide';
import PremiumSvg from '../../../assets/icon/svg/PremiumLogo.svg';
import TrendingMeals from './TrendingMeals';
import PopularStore from './PopularStore';


const HomeScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();

  useKeyboardTabHide();
  return (
    <View style={{flex: 1, paddingTop: 10}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 0,
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(0,0,0,0.1)',
          height: 50,
          justifyContent: 'space-between',
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <RegularText style={{color: 'gray', marginLeft: 15}}>
            Deliver to:
          </RegularText>
          <MediumText> Home</MediumText>
          <AntDesign
            style={{marginTop: 5, marginLeft: 5}}
            name="down"
            size={18}
            color={'black'}
          />
        </View>
        <View style={{flexDirection: 'row', marginRight:20}}>
          <TouchableOpacity
            onPress={() => navigation.navigate('PremiumMembership')}>
            <PremiumSvg />
          </TouchableOpacity>
         
        </View>
      </View>

      <ScrollView>
        <View style={{height: 30}}></View>
        <SearchBar onPress={() => navigation.navigate('Search')} />
        <MediumText style={{marginLeft: 15, marginTop: 25, marginBottom: 10}}>
          Hey Jessica, What's on your mind😋
        </MediumText>

        <FoodItems />

        <MediumText style={{marginLeft: 15, marginTop: 20, marginBottom: 10}}>
          Today’s Great Deal 💸
        </MediumText>

        <TodayGreatDeal />

        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: 15,
            marginTop: 20,
            marginBottom: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <MediumText>Popular Store</MediumText>
          <TouchableOpacity
            onPress={() => navigation.navigate('PopularRestaurant')}
            style={{flexDirection: 'row', alignItems: 'center'}}>
            <RegularText style={{color: 'gray'}}>View all</RegularText>
            <AntDesign
              style={{marginLeft: 5}}
              name="right"
              size={15}
              color={'gray'}
            />
          </TouchableOpacity>
        </View>

        <PopularStore />
        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: 15,
            marginTop: 20,
            marginBottom: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <MediumText style={{}}>Trending Meals 🚀</MediumText>
          <TouchableOpacity
            onPress={() => navigation.navigate('TrendingMeals')}
            style={{flexDirection: 'row', alignItems: 'center'}}>
            <RegularText style={{color: 'gray'}}>View all</RegularText>
            <AntDesign
              style={{marginLeft: 5}}
              name="right"
              size={15}
              color={'gray'}
            />
          </TouchableOpacity>
        </View>

        <TrendingMeals />
        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: 15,
            marginBottom: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <MediumText style={{}}>Special Offers 💰</MediumText>
          <TouchableOpacity
            onPress={() => navigation.navigate('SpecialOffers')}
            style={{flexDirection: 'row', alignItems: 'center'}}>
            <RegularText style={{color: 'gray'}}>View all</RegularText>
            <AntDesign
              style={{marginLeft: 5}}
              name="right"
              size={15}
              color={'gray'}
            />
          </TouchableOpacity>
        </View>

        <SpecialOffers />
        <View
          style={{
            flexDirection: 'row',
            marginHorizontal: 15,
            marginTop: 20,
            marginBottom: 10,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <MediumText style={{}}>Near By You 🚩</MediumText>
          <TouchableOpacity
            onPress={() => navigation.navigate('NearByYou')}
            style={{flexDirection: 'row', alignItems: 'center'}}>
            <RegularText style={{color: 'gray'}}>View all</RegularText>
            <AntDesign
              style={{marginLeft: 5}}
              name="right"
              size={15}
              color={'gray'}
            />
          </TouchableOpacity>
        </View>

        <NearByYou />
        <View style={{height: 30}}></View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
