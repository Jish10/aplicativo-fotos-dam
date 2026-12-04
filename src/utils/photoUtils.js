/**
 * Converte os resultados do expo-image-picker para o formato usado na grelha.
 * Evita repetir fotografias que já tenham sido adicionadas.
 */
export function addNewPhotos(currentPhotos, assets) {
  const urisAlreadyAdded = new Set(currentPhotos.map((photo) => photo.uri));
  const newPhotos = [];

  assets.forEach((asset, index) => {
    if (!asset?.uri || urisAlreadyAdded.has(asset.uri)) {
      return;
    }

    urisAlreadyAdded.add(asset.uri);

    newPhotos.push({
      id: `${asset.assetId || asset.uri}-${Date.now()}-${index}`,
      uri: asset.uri,
      nome: asset.fileName || `Fotografia ${currentPhotos.length + index + 1}`,
    });
  });

  return [...newPhotos, ...currentPhotos];
}
