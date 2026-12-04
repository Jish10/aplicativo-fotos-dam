import React, { useState } from 'react';
import { Alert, SafeAreaView, StatusBar, View } from 'react-native';

import AppHeader from './src/components/AppHeader';
import PhotoActions from './src/components/PhotoActions';
import PhotoGallery from './src/components/PhotoGallery';
import StorageNotice from './src/components/StorageNotice';
import { takePhotoWithCamera } from './src/services/cameraService';
import { choosePhotosFromGallery } from './src/services/galleryService';
import { addNewPhotos } from './src/utils/photoUtils';
import styles from './src/styles/appStyles';

export default function App() {
  // A lista começa vazia sempre que a aplicação é aberta.
  // O armazenamento permanente será acrescentado numa etapa posterior.
  const [fotos, setFotos] = useState([]);
  const [aProcessar, setAProcessar] = useState(false);

  function adicionarFotos(assets) {
    if (!assets || assets.length === 0) {
      return;
    }

    setFotos((fotosAtuais) => addNewPhotos(fotosAtuais, assets));
  }

  async function executarAcao(acao, mensagemErro) {
    if (aProcessar) {
      return;
    }

    setAProcessar(true);

    try {
      const assets = await acao();
      adicionarFotos(assets);
    } catch (erro) {
      console.error(mensagemErro, erro);
      Alert.alert('Ocorreu um erro', mensagemErro);
    } finally {
      setAProcessar(false);
    }
  }

  function abrirCamera() {
    executarAcao(
      takePhotoWithCamera,
      'Não foi possível abrir a câmara. Tenta novamente.',
    );
  }

  function abrirGaleria() {
    executarAcao(
      choosePhotosFromGallery,
      'Não foi possível abrir a galeria. Tenta novamente.',
    );
  }

  return (
    <SafeAreaView style={styles.areaSegura}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FB" />

      <View style={styles.conteudo}>
        <AppHeader />

        <PhotoActions
          onTakePhoto={abrirCamera}
          onChoosePhotos={abrirGaleria}
          loading={aProcessar}
        />

        <PhotoGallery photos={fotos} />

        <StorageNotice />
      </View>
    </SafeAreaView>
  );
}
