import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import SearchScreen from './screens/SearchScreen';
import SearchResultScreen from './screens/SearchResultScreen';
import FavoritesScreen from './screens/FavoritesScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const sharedHeaderOptions = {
  headerStyle: { backgroundColor: '#00b894' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

function HomeStackNavigator({ favorites, toggleFavorite }) {
  return (
    <Stack.Navigator screenOptions={sharedHeaderOptions}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: '🏠 TravelBuddy' }}
      />
      <Stack.Screen name="Detail" options={{ title: '📍 Destination Detail' }}>
        {(props) => (
          <DetailScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function SearchStackNavigator({ favorites, toggleFavorite }) {
  return (
    <Stack.Navigator screenOptions={sharedHeaderOptions}>
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ title: '🔍 Search' }}
      />
      <Stack.Screen
        name="SearchResults"
        component={SearchResultScreen}
        options={{ title: '📋 Search Results' }}
      />
      <Stack.Screen name="Detail" options={{ title: '📍 Destination Detail' }}>
        {(props) => (
          <DetailScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function FavoritesStackNavigator({ favorites, toggleFavorite }) {
  return (
    <Stack.Navigator screenOptions={sharedHeaderOptions}>
      <Stack.Screen name="Favorites" options={{ title: '❤️ Favorites' }}>
        {(props) => (
          <FavoritesScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Detail" options={{ title: '📍 Destination Detail' }}>
        {(props) => (
          <DetailScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function App() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (destination) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === destination.id);
      if (exists) {
        return prev.filter((item) => item.id !== destination.id);
      }
      return [...prev, destination];
    });
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'HomeTab') iconName = focused ? 'home' : 'home-outline';
              if (route.name === 'SearchTab') iconName = focused ? 'search' : 'search-outline';
              if (route.name === 'FavoritesTab') iconName = focused ? 'heart' : 'heart-outline';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#00b894',
            tabBarInactiveTintColor: '#888',
            tabBarStyle: { backgroundColor: '#fff', height: 60, paddingBottom: 8, paddingTop: 4 },
          })}
        >
          <Tab.Screen name="HomeTab" options={{ title: 'Home' }}>
            {() => (
              <HomeStackNavigator
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            )}
          </Tab.Screen>

          <Tab.Screen name="SearchTab" options={{ title: 'Search' }}>
            {() => (
              <SearchStackNavigator
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            )}
          </Tab.Screen>

          <Tab.Screen
            name="FavoritesTab"
            options={{
              title: 'Favorites',
              tabBarBadge: favorites.length > 0 ? favorites.length : undefined,
              tabBarBadgeStyle: { backgroundColor: '#d63031', color: '#fff' },
            }}
          >
            {() => (
              <FavoritesStackNavigator
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            )}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}