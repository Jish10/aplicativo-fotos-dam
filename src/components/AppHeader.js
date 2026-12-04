import React from 'react';
import { Text, View } from 'react-native';
import styles from '../styles/appStyles';

export default function AppHeader() {
  return (
    <View style={styles.topo}>
      <View style={styles.marcaLinha}>
        <View style={styles.iconeMarca}>
          <Text style={styles.emojiMarca}>📷</Text>
        </View>
        <Text style={styles.nomeAplicacao}>FOTO APP</Text>
      </View>

      <Text style={styles.titulo}>A tua galeria</Text>
      <Text style={styles.subtitulo}>
        Tira fotografias ou escolhe imagens do teu telemóvel.
      </Text>
    </View>
  );
}
