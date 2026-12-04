import React from 'react';
import { Text, View } from 'react-native';
import styles from '../styles/appStyles';

export default function EmptyGallery() {
  return (
    <View style={styles.estadoVazio}>
      <View style={styles.iconeVazio}>
        <Text style={styles.emojiVazio}>📷</Text>
      </View>
      <Text style={styles.tituloVazio}>Ainda não tens fotografias</Text>
      <Text style={styles.textoVazio}>
        Usa os botões acima para tirar uma fotografia ou escolher imagens da galeria.
      </Text>
    </View>
  );
}
