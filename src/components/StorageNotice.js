import React from 'react';
import { Text, View } from 'react-native';
import styles from '../styles/appStyles';

export default function StorageNotice() {
  return (
    <View style={styles.notaArmazenamento}>
      <Text style={styles.textoNota}>
        Nesta etapa, as fotografias ficam na memória da aplicação. O armazenamento
        permanente será implementado na próxima etapa.
      </Text>
    </View>
  );
}
