import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { height } = Dimensions.get('window');

export default function AuthScreen() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSocialLogin = async (provider: string) => {
    setLoading(provider);
    
    // Simulate login process
    setTimeout(() => {
      setLoading(null);
      if (Math.random() > 0.8) {
        // Simulate 20% chance of login failure
        Alert.alert(
          'Login Failed',
          `Failed to sign in with ${provider}. Please try again.`,
          [{ text: 'OK' }]
        );
      } else {
        // Successful login
        router.replace('/(tabs)');
      }
    }, 2000);
  };

  const handleDemoLogin = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* App Icon */}
        <View style={styles.iconContainer}>
          <LinearGradient
            colors={['#60A5FA', '#EF4444']}
            style={styles.iconGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.iconInner}>
              <Text style={styles.checkmark}>✓</Text>
            </View>
          </LinearGradient>
        </View>
        
        <Text style={styles.appName}>Todo Task</Text>
        <Text style={styles.tagline}>your personal task companion</Text>
      </View>

      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>Welcome Buddy</Text>
        <Text style={styles.welcomeSubtitle}>
          Sign in to manage your task and Stay organized
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.socialButton, loading === 'google' && styles.loadingButton]}
          onPress={() => handleSocialLogin('google')}
          disabled={loading === 'google'}
        >
          <Text style={styles.googleIcon}>G</Text>
          <Text style={styles.buttonText}>
            {loading === 'google' ? 'Signing in...' : 'Continue with Google'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.socialButton, loading === 'facebook' && styles.loadingButton]}
          onPress={() => handleSocialLogin('facebook')}
          disabled={loading === 'facebook'}
        >
          <Text style={styles.facebookIcon}>f</Text>
          <Text style={styles.buttonText}>
            {loading === 'facebook' ? 'Signing in...' : 'Continue with Facebook'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.socialButton, loading === 'github' && styles.loadingButton]}
          onPress={() => handleSocialLogin('github')}
          disabled={loading === 'github'}
        >
          <Text style={styles.githubIcon}>⚈</Text>
          <Text style={styles.buttonText}>
            {loading === 'github' ? 'Signing in...' : 'Continue with GitHub'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.orText}>or</Text>

        <TouchableOpacity style={styles.demoButton} onPress={handleDemoLogin}>
          <Text style={styles.demoButtonText}>Continue as Demo user</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.termsText}>
        By Continuing you agree to our Terms of Service and Privacy Policy
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: height * 0.08,
  },
  header: {
    alignItems: 'center',
    marginBottom: 60,
  },
  iconContainer: {
    marginBottom: 16,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconInner: {
    width: 76,
    height: 76,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    fontSize: 32,
    color: '#8B5CF6',
    fontWeight: 'bold',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: '#6B7280',
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    flex: 1,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  loadingButton: {
    opacity: 0.6,
  },
  googleIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#EA4335',
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  facebookIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1877F2',
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  githubIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  buttonText: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  orText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#6B7280',
    marginVertical: 20,
  },
  demoButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    alignItems: 'center',
  },
  demoButtonText: {
    fontSize: 16,
    color: '#8B5CF6',
    fontWeight: '500',
  },
  termsText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 40,
  },
});