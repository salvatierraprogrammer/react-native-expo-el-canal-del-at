import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../redux/slice/authSlice';
import DrawerNavigation from './DrawerNavigation';
import { STORAGE_KEYS } from '../constants/storageKeys';

const MainNav = () => {
  const [loading, setLoading] = useState(true);
  const [checkedUser, setCheckedUser] = useState(null);
  const user = useSelector((state) => state.authSlice.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const session = await AsyncStorage.getItem(STORAGE_KEYS.SESSION);
        const storedEmail = await AsyncStorage.getItem(STORAGE_KEYS.USER_EMAIL);

        if (session === 'guest') {
          setCheckedUser('guest');
        } else if (storedEmail) {
          dispatch(setUser(storedEmail));
          setCheckedUser(storedEmail);
        } else if (user) {
          setCheckedUser(user);
        } else {
          setCheckedUser(null);
        }
      } catch (err) {
        console.log('❌ Error revisando sesión:', err);
        setCheckedUser(user || null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, [user, dispatch]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#32EE88" />
      </View>
    );
  }

  // Import dinámico para romper el ciclo
  const AuthNav = require('./AuthNav').default;

  return checkedUser ? <DrawerNavigation /> : <AuthNav />;
};

export default MainNav;
