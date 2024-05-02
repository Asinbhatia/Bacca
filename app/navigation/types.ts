export type RootStackParams = {
  OnBoarding: undefined;
  Welcome: undefined;
  Signup: undefined;
  PrivacyPolicy: undefined;
  Login: undefined;
  ForgotPassword: undefined;
  VerifyOtp: undefined;
  SetNewPassword: {token: string};
  DrawerNavigator: undefined;
  Pdf: undefined;
  YourActivity: undefined;
  Setting: undefined;
  CloseFriends: undefined;
  Favorite: undefined;
  Saved: undefined;
  ArchivePosts: undefined;
  FillProfile: undefined;
  AllowNotification: undefined;
  PostCreate: undefined;
  SpecialOffers: undefined;
  Interest: undefined;
  PostSubmit: {selectImages: any};
  MainTab: undefined;
  LanguageSelect: undefined;
  Filter: undefined;
  ProfileSetting: undefined;
  SetLocation: undefined;
  StoryScreen: undefined;
  AccountCreated: undefined;
  OthersStory: undefined;
  Splash: undefined;
  EditProfile: undefined;
  Search: undefined;
  Logout: undefined;
  NearByYou: undefined;
  TrendingMeals: undefined;
  PopularRestaurant: undefined;
  OfferAndBenefit: undefined;
  CancelOrder: undefined;
  DriverReview: undefined;
  TrackOrder: undefined;
  NotificationOption: undefined;
  ThankYou: undefined;
  Language: undefined;
  EditAddress: undefined;
  AddNewAddress: undefined;
  MyAddress: undefined;
  PaymentOptions: undefined;
  AboutUs: undefined;
  FAQs: undefined;
  PaymentMethod: undefined;
  ContactUs: undefined;
  InviteFriends: undefined;
  MyOrders: undefined;
  MyWallet: undefined;
  SingleRestaurant: undefined;
  SingleItem: undefined;
  DeliveryAddress: undefined;
  DriverTip: undefined;
  AddNewCard: undefined;
  LeaveReview: undefined;
  Notification: undefined;
  SingleResDineOut: undefined;
  BookTable: undefined;
  BookingDetails: undefined;
  BookingSuccessfull: undefined;
  PremiumMembership: undefined;
  Call: undefined;
  WaitlistStatus: undefined;
  TermsAndCondition: undefined;
};

// TABS ====>
export type TabNavigatorParams = {
  HomeTab: undefined;
  WishlistTab: undefined;
  CartTab: undefined;
  NotificationTab: undefined;
  ProfileTab: undefined;
};

export type HomeStackParams = {
  Home: undefined;
  StoryScreen: undefined;
  Activity: undefined;
  Message: undefined;
  Search: undefined;
  ChatScreen: undefined;
  SingleItem: undefined;
  OtherUserProfile: {otherUserId: string};

};

export type WishlistStackParams = {
  Wishlist: undefined;
};

export type NotificationStackParams = {
  Notification: undefined;
};

export type CartStackParams = {
  Cart: undefined;
  ThankYou: undefined;
  TrackOrder: undefined;
  DriverInformation: undefined;
  DriverRating: undefined;
  CancelOrder: undefined;
};

export type ProfileStackParams = {
  Profile: {postId: string};
  EditProfile: undefined;
};
