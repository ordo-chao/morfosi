import 'react-native-gesture-handler';
import React, { useState , useEffect } from 'react';
import { useDynamicIcon } from './src/hooks/use-dynamic-icon.js';
import { LoginContext } from './loginContext.jsx';
import ErrorBoundary from './errorBoundary.jsx';
import {
  requestNotificationPermission,
  createNotificationChannels,
} from './src/notifications';
import { ThemeProvider } from './src/theme/themeContext.jsx';
import Navigator from './src/routes/index.js'

export default function AppWrapper() {
  useDynamicIcon(); 

useEffect(() => {
  const initializeNotifications = async () => {
    try {
      await createNotificationChannels();

      await requestNotificationPermission();

    } catch (error) {
      console.error('Notification initialization failed:', error);
    }
  };

  initializeNotifications();
}, []);
  
  const [userName, setUserName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [token, setToken] = useState('');
  const [serverIp, setServerIp] = useState('192.168.1.1');
  const [user_id, setUser_id] = useState('');
  const [profile_pic, setProfile_pic] = useState('');
  const [national_id, setNational_id] = useState('');
  const [errorToken, setErrorToken] = useState('');
  const [form, setForm] = useState({});

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LoginContext.Provider
          value={{
            userName, setUserName,
            phone, setPhone,
            email, setEmail,
            role, setRole,
            firstName, setFirstName,
            lastName, setLastName,
            token, setToken,
            serverIp, setServerIp,
            user_id, setUser_id,
            profile_pic, setProfile_pic,
            national_id, setNational_id,
            errorToken, setErrorToken,
            form, setForm,
          }}
        >
          <Navigator />
        </LoginContext.Provider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}