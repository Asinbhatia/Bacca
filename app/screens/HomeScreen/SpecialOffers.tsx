import {View, FlatList, Image,} from 'react-native';
import React from 'react';


const offers = [
  {
    img: require('../../../assets/images/SpecialOffers/img1.png'),
  },
  {
    img: require('../../../assets/images/SpecialOffers/img2.png'),
  },
  {
    img: require('../../../assets/images/SpecialOffers/img2.png'),
  },
  {
    img: require('../../../assets/images/SpecialOffers/img4.png'),
  },
];

const SpecialOffers = () => {
  return (
    <View>
      <FlatList
        horizontal
        contentContainerStyle={{marginLeft: 10, marginRight: 10}}
        showsHorizontalScrollIndicator={false}
        data={offers}
        renderItem={({item}) => {
          return (
            <View
              style={{
                height: 180,
                margin: 5,
                width: 350,
              }}>
              <Image
                style={{
                  height: '100%',
                  width: '100%',
                  borderRadius: 20,
                  resizeMode: 'cover',
                }}
                source={item.img}
              />
            </View>
          );
        }}
      />
    </View>
  );
};

export default SpecialOffers;
