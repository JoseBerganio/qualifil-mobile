import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PrototypeProvider, usePrototype } from './src/context/PrototypeContext';
import { LoginScreen } from './src/screens/LoginScreen';
import { SignUpScreen } from './src/screens/SignUpScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { ProgramsCatalogScreen } from './src/screens/ProgramsCatalogScreen';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { ActionPlanScreen } from './src/screens/ActionPlanScreen';
import { SubmissionScreen } from './src/screens/SubmissionScreen';
import { SubmissionSuccessModal } from './src/screens/SubmissionSuccessModal';
import { ChatDiscoveryModal } from './src/screens/ChatDiscoveryModal';
import { DocumentPreviewModal } from './src/components/DocumentPreviewModal';
import { ProfileEditModal } from './src/components/ProfileEditModal';
import { FloatingNavBar } from './src/components/FloatingNavBar';
import { FloatingChatWidget } from './src/components/FloatingChatWidget';

const AuthFlow: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return mode === 'login' ? (
    <LoginScreen onGoToSignUp={() => setMode('signup')} />
  ) : (
    <SignUpScreen onGoToLogin={() => setMode('login')} />
  );
};

const MainNavigator: React.FC = () => {
  const { activeTab, activeFlow } = usePrototype();

  const renderScreen = () => {
    if (activeFlow === 'ActionPlan') return <ActionPlanScreen />;
    if (activeFlow === 'Submission') return <SubmissionScreen />;

    switch (activeTab) {
      case 'Programs':
        return <ProgramsCatalogScreen />;
      case 'History':
        return <HistoryScreen />;
      case 'Profile':
        return <ProfileScreen />;
      case 'Home':
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <View style={styles.root}>
      {renderScreen()}
      {!activeFlow ? (
        <>
          <FloatingNavBar />
          {activeTab === 'Home' || activeTab === 'Programs' ? (
            <FloatingChatWidget />
          ) : null}
        </>
      ) : null}
      <ChatDiscoveryModal />
      <DocumentPreviewModal />
      <SubmissionSuccessModal />
      <ProfileEditModal />
    </View>
  );
};

const Root: React.FC = () => {
  const { isAuthenticated } = usePrototype();
  return isAuthenticated ? <MainNavigator /> : <AuthFlow />;
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <PrototypeProvider>
        <Root />
      </PrototypeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
