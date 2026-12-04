import React from 'react';
import { Image, View } from 'react-native';
import styles from '../styles/appStyles';

export default function PhotoItem({ photo }) {
  return (
    <View style={styles.cartaoFoto}>
      <Image
        source={{ uri: photo.uri }}
        style={styles.imagemFoto}
        resizeMode="cover"
        accessible
        accessibilityLabel={photo.nome || 'Fotografia selecionada'}
      />
    </View>
  );
}
