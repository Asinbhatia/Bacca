import {View, Text, FlatList, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {SmallText} from '../../components/MyText';

const Foods = [
  {
    name: 'Dairy',
    img: require('../../../assets/images/FoodItems/img1.png'),
  },
  {
    name: 'Fruits',
    img: require('../../../assets/images/FoodItems/img2.png'),
  },
  {
    name: 'Staples',
    img: require('../../../assets/images/FoodItems/img3.png'),
  },
  {
    name: 'Snacks',
    img: require('../../../assets/images/FoodItems/img4.png'),
  },
  {
    name: 'Baby Care',
    img: require('../../../assets/images/FoodItems/img5.png'),
  },
  {
    name: 'Beverages',
    img: require('../../../assets/images/FoodItems/img6.png'),
  },
  {
    name: 'Home Care',
    img: require('../../../assets/images/FoodItems/img7.png'),
  },
  {
    name: 'Bakery',
    img: require('../../../assets/images/FoodItems/img8.png'),
  },
];

const FoodItems = () => {
  return (
    <View style={{marginHorizontal: 15}}>
      <FlatList
        data={Foods}
        numColumns={4}
        renderItem={({item}) => {
          return (
            <View
              style={{
                flex: 1 / 4,
                height: 90,
                // backgroundColor: 'red',
                margin: 5,alignItems:'center',marginBottom:15
              }}>
              <TouchableOpacity
                style={{
                  height: 75,
                  width: 75,
                  borderRadius: 60,
                  backgroundColor: 'black',
                  alignItems:'center',
                  justifyContent:'center'
                }}>
                <Image
                  style={{
                    height: 70,
                    width: 70,
                    resizeMode: 'cover',
                  }}
                  source={item?.img}
                />
              </TouchableOpacity>
              <SmallText style={{textAlign: 'center', color: 'black'}}>
                {item?.name}
              </SmallText>
            </View>
          );
        }}
      />
    </View>
  );
};

export default FoodItems;
