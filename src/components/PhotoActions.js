import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import styles from '../styles/appStyles';

export default function PhotoActions({ onTakePhoto, onChoosePhotos, loading }) {
  return (
    <View style={styles.areaAcoes}>
      <View style={styles.botoesLinha}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Tirar fotografia com a câmara"
          disabled={loading}
          onPress={onTakePhoto}
          style={({ pressed }) => [
            styles.botao,
            styles.botaoPrincipal,
            pressed && styles.botaoPressionado,
            loading && styles.botaoDesativado,
          ]}
        >
          <Text style={styles.emojiBotao}>📸</Text>
          <Text style={styles.textoBotaoPrincipal}>Câmara</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Escolher fotografias da galeria"
          disabled={loading}
          onPress={onChoosePhotos}
          style={({ pressed }) => [
            styles.botao,
            styles.botaoSecundario,
            pressed && styles.botaoPressionado,
            loading && styles.botaoDesativado,
          ]}
        >
          <Text style={styles.emojiBotao}>🖼️</Text>
          <Text style={styles.textoBotaoSecundario}>Galeria</Text>
        </Pressable>
      </View>

      {loading ? (
        <View style={styles.estadoProcessamento}>
          <ActivityIndicator size="small" color="#3559D8" />
          <Text style={styles.textoProcessamento}>A abrir...</Text>
        </View>
      ) : null}
    </View>
  );
}
