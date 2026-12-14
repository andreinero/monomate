import { useEffect } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { router } from 'expo-router';
import { completeWebLogin } from '../lib/lichess/session';
import { C } from '../lib/theme';

/**
 * Lichess sends the browser back here after login. On the web and in the Windows app this page
 * finishes the login. On phones the login is completed by expo-auth-session (Android just also
 * opens com.andrej.monomate://oauth), so there we only return to where we were.
 */
export default function OAuthReturn() {
  useEffect(() => {
    if (Platform.OS === 'web') {
      completeWebLogin(window.location.search).then((popup) => {
        if (popup) window.close(); // the Windows app's login window: the main window takes over
        router.replace('/online');
      });
      return;
    }
    const t = setTimeout(() => (router.canGoBack() ? router.back() : router.replace('/online')), 50);
    return () => clearTimeout(t);
  }, []);
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: C.bg }}>
      <ActivityIndicator color={C.ink} />
    </View>
  );
}
