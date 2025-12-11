import { createStackNavigator } from '@react-navigation/stack';
import PleGrondTourCustomLoader from '../PleGrondTourCustomUi/PleGrondTourCustomLoader';
import PleGrondTourStoreHome from '../PleGrondTourScreens/PleGrondTourStoreHome';
import PleGrondTourStoreOnboarding from '../PleGrondTourScreens/PleGrondTourStoreOnboarding';
import PleGrondTourStoreSetup from '../PleGrondTourScreens/PleGrondTourStoreSetup';
import PleGrondTourLocations from '../PleGrondTourScreens/PleGrondTourLocations';
import PleGrondTourLocationCardDetails from '../PleGrondTourScreens/PleGrondTourLocationCardDetails';
import PleGrondTourSavedLocations from '../PleGrondTourScreens/PleGrondTourSavedLocations';
import PleGrondTourBlogList from '../PleGrondTourScreens/PleGrondTourBlogList';
import PleGrondTourBlogDetails from '../PleGrondTourScreens/PleGrondTourBlogDetails';

const StarJourneyStack = createStackNavigator();

const PleGrondTourStack = () => {
  return (
    <StarJourneyStack.Navigator screenOptions={{ headerShown: false }}>
      <StarJourneyStack.Screen
        name="PleGrondTourCustomLoader"
        component={PleGrondTourCustomLoader}
      />
      <StarJourneyStack.Screen
        name="PleGrondTourStoreOnboarding"
        component={PleGrondTourStoreOnboarding}
      />
      <StarJourneyStack.Screen
        name="PleGrondTourStoreHome"
        component={PleGrondTourStoreHome}
      />
      <StarJourneyStack.Screen
        name="PleGrondTourStoreSetup"
        component={PleGrondTourStoreSetup}
      />
      <StarJourneyStack.Screen
        name="PleGrondTourLocations"
        component={PleGrondTourLocations}
      />
      <StarJourneyStack.Screen
        name="PleGrondTourLocationCardDetails"
        component={PleGrondTourLocationCardDetails}
      />
      <StarJourneyStack.Screen
        name="PleGrondTourSavedLocations"
        component={PleGrondTourSavedLocations}
      />
      <StarJourneyStack.Screen
        name="PleGrondTourBlogList"
        component={PleGrondTourBlogList}
      />
      <StarJourneyStack.Screen
        name="PleGrondTourBlogDetails"
        component={PleGrondTourBlogDetails}
      />
    </StarJourneyStack.Navigator>
  );
};

export default PleGrondTourStack;
