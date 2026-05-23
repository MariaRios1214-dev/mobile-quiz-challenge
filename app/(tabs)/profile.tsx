import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from 'react-native';

import { COLORS } from '../../constants/colors';
import AppHeader from '../../src/components/AppHeader';
import PrimaryButton from '../../src/components/PrimaryButton';
import StatusMessage from '../../src/components/StatusMessage';
import { initDatabase } from '../../src/database/database';
import {
  getProfile,
  saveProfile,
} from '../../src/database/profileRepository';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [avatar, setAvatar] = useState('Jugador');
  const [message, setMessage] = useState('');

  useEffect(() => {
    initDatabase();

    const profile = getProfile();

    if (profile) {
      setName(profile.name);
      setNickname(profile.nickname);
      setAvatar(profile.avatar);
    }
  }, []);

  function handleSaveProfile() {
    if (!name.trim() || !nickname.trim()) {
      setMessage(
        'Nombre y alias son obligatorios'
      );

      return;
    }

    saveProfile({
      name,
      nickname,
      avatar: avatar.trim() || 'Jugador',
    });

    setMessage(
      'Perfil guardado correctamente'
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >
      <AppHeader title="Perfil" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <StatusMessage message={message} />
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          value={name}
          placeholder="Escribe tu nombre"
          placeholderTextColor={COLORS.inactive}
          onChangeText={setName}
        />
        <Text style={styles.label}>Alias</Text>
        <TextInput
          style={styles.input}
          value={nickname}
          placeholder="Escribe tu alias"
          placeholderTextColor={COLORS.inactive}
          onChangeText={setNickname}
        />
        <Text style={styles.label}>Avatar</Text>
        <TextInput
          style={styles.input}
          value={avatar}
          placeholder="Ej: ninja, robot, capitan"
          placeholderTextColor={COLORS.inactive}
          onChangeText={setAvatar}
        />
        <PrimaryButton
          title="Guardar perfil"
          onPress={handleSaveProfile}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    flex: 1,
    padding: 24,
    gap: 14,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: COLORS.white,
    color: COLORS.text,
  },
});
