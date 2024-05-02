import {
  View,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {RegularText, SmallText} from '../../components/MyText';
import {HomeStackParams, RootStackParams} from '../../navigation/types';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {COLORS} from '../../styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {WishListItems} from '../../constants/dummy';
import MainLayout from '../../components/MainLayout';


const FoodItem = ({item}: any) => {
  const [isLike, setIsLike] = React.useState(true);
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParams>>();
  return (
    <View
      style={{
        flexDirection: 'row',
        overflow: 'hidden',
        marginTop: 10,alignItems:'center'
      }}>
      <TouchableOpacity
        style={{
          flex: 0.4,
          height: 120,
          borderRadius: 10,
          overflow: 'hidden',
          backgroundColor: 'grey',borderWidth:2
        }}>
        <Image
          source={item?.img}
          style={{width: '100%', resizeMode: 'cover', height: '100%'}}
        />
      </TouchableOpacity>
      <View
        style={{
          flex: 0.6,
          padding: 5,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <RegularText style={{fontSize: 18}}>{item?.title}</RegularText>

          <AntDesign
            onPress={() => {
              setIsLike(!isLike);
            }}
            name={isLike ? 'heart' : 'hearto'}
            size={20}
            color={'red'}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginVertical: 8,
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <AntDesign
              name="star"
              size={15}
              style={{marginHorizontal: 2}}
              color={COLORS.primary}
            />
            <SmallText style={{color: 'grey'}}>{item?.rating}</SmallText>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <AntDesign
              name="clockcircleo"
              size={15}
              style={{marginHorizontal: 2}}
              color={COLORS.grey}
            />
            <SmallText style={{color: 'grey'}}> {item?.away}</SmallText>
          </View>
        </View>
        <SmallText style={{color: 'black'}}>$ {item?.price}</SmallText>
        <SmallText style={{marginTop: 5}}>{item?.shop}</SmallText>
      </View>
    </View>
  );
};

const WishlistScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();
  return (
    <MainLayout
      title="Wishlist"
      onBack={navigation.goBack}
      >
      <View style={{flex: 1}}>
        <FlatList
          contentContainerStyle={{
            marginHorizontal: 20,
            paddingBottom: 25,
          }}
          data={WishListItems}
          renderItem={({item}) => {
            return <FoodItem item={item} />;
          }}
        />
      </View>
    </MainLayout>
  );
};

export default WishlistScreen;
