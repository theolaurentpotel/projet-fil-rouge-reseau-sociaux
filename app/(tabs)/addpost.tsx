import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Cet écran d'onglet est une simple redirection vers le modal /add-post.
 * L'onglet central affiche un bouton "+" qui pousse directement le modal,
 * mais s'il est activé autrement, on redirige gracieusement.
 */
export default function AddPostTab() {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      router.replace('/add-post');
    }, [router]),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.text}>Ouverture…</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { color: '#666' },
});
