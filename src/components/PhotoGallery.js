import React from 'react';
import { FlatList, Text, View } from 'react-native';
import EmptyGallery from './EmptyGallery';
import PhotoItem from './PhotoItem';
import styles from '../styles/appStyles';

export default function PhotoGallery({ photos }) {
  const quantidade = photos.length;
  const textoContagem = quantidade === 1
    ? '1 fotografia'
    : `${quantidade} fotografias`;

  return (
    <View style={styles.areaGaleria}>
      <View style={styles.cabecalhoGaleria}>
        <View>
          <Text style={styles.tituloGaleria}>Fotografias</Text>
          <Text style={styles.contagemFotos}>{textoContagem}</Text>
        </View>

        <View style={styles.etiquetaGrelha}>
          <Text style={styles.textoEtiqueta}>3 colunas</Text>
        </View>
      </View>

      <FlatList
        data={photos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PhotoItem photo={item} />}
        numColumns={3}
        columnWrapperStyle={styles.linhaGrelha}
        contentContainerStyle={
          quantidade === 0 ? styles.grelhaVazia : styles.conteudoGrelha
        }
        ListEmptyComponent={<EmptyGallery />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
