import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
// import EditProfileSvg from '../../../../assets/icons/svg/profileEdit.svg';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../styles';
import MainLayout from '../../components/MainLayout';
import PrimaryBtn from '../../components/PrimaryBtn';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParams } from '../../navigation/types';
import { SheetManager } from 'react-native-actions-sheet';
import { SHEETS } from '../../sheets/sheets';
import { launchCamera, launchImageLibrary } from "react-native-image-picker";



const DUMMY_IMAGE =
  'https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg';

const EditProfileScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();
  const [loading, setLoading] = useState(false);
  const [profilePhotoUri, setProfilePhotoUri] = React.useState(null);


  const openCamera = async () => {
    await launchCamera(
      {
        mediaType: "photo",
      },
      (response: any) => {

        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.error) {
          console.log('Image picker error: ', response.error);
        } else {
          console.log({ response }, "sdfsdfds");
          setProfilePhotoUri(response.assets[0].uri);
        }
      }
    );
    SheetManager.hide(SHEETS.CameraAndGalleryOption);
  };

  const openGallery = async () => {
    await launchImageLibrary(
      {
        mediaType: "photo",
      },
      (response: any) => {

        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.error) {
          console.log('Image picker error: ', response.error);
        } else {
          console.log({ response }, "sdfsdfds");
          setProfilePhotoUri(response.assets[0].uri);
        }
      }
    );
    SheetManager.hide(SHEETS.CameraAndGalleryOption);
  };

  const closeSheet = async () => {
    SheetManager.hide(SHEETS.CameraAndGalleryOption);
  };


  return (
    <MainLayout onBack={navigation.goBack} title="Profile Edit">
      <ScrollView contentContainerStyle={{ marginHorizontal: 10 }}>
        <View
          style={{
            alignItems: 'center',
            width: 100,
            height: 100,
            borderRadius: 100,
            alignSelf: 'center',
            marginBottom: 50,
            marginTop: 10,
          }}>
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 100,
              margin: 20,
            }}>

            {profilePhotoUri ? (
              <Image style={styles.img} source={{ uri: profilePhotoUri }} />
            ) : (
              <Image
                style={styles.img}
                source={{ uri: DUMMY_IMAGE }}
              />
            )}
          </View>

          <TouchableOpacity
            onPress={() => {
              SheetManager.show(SHEETS.CameraAndGalleryOption, {
                //@ts-ignore
                payload: { openCamera, openGallery, closeSheet },
              });
            }}
            style={{
              borderRadius: 40,
              height: 35,
              width: 35,
              borderWidth: 2,
              borderColor: 'black',
              backgroundColor: COLORS.primary,
              position: 'absolute',
              top: 95,
              left: 80,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Feather
              name="camera"
              size={20}
              color={COLORS.black}
            />
          </TouchableOpacity>
        </View>

        <View
          style={styles.input}>
          <AntDesign
            style={{ marginRight: 5 }}
            name="user"
            size={20}
            color={COLORS.black}
          />
          <TextInput placeholder="Name" />
        </View>

        <View
          style={styles.input}>
          <Feather
            name="mail"
            style={{ marginRight: 10 }}
            size={20}
            color={COLORS.black}
          />
          <TextInput placeholder="Name" />
        </View>

        <View
          style={styles.input}>
          <Feather
            name="phone-call"
            style={{ marginRight: 10 }}
            size={20}
            color={COLORS.black}
          />
          <TextInput placeholder="Name" />
        </View>

        <PrimaryBtn
          loading={loading}
          onPress={() => navigation.goBack()}
          // onPress={handleSubmit}
          text="Update Changes"
          containerStyle={{ marginVertical: 50 }}
        />
      </ScrollView>
    </MainLayout>
  );
};

export default EditProfileScreen;
const styles = StyleSheet.create(
  {
    input: {
      flexDirection: 'row',
      height: 50,
      borderWidth: 2,
      borderColor: 'black',
      borderRadius: 50,
      alignItems: 'center',
      paddingLeft: 15, marginTop: 15
    },
    img: {
      width: 120,
      height: 120,
      borderRadius: 100,
    }
  }
)