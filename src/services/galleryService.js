import * as ImagePicker from 'expo-image-picker';
import { showPermissionDeniedAlert } from './permissionService';

/** Abre a galeria e devolve uma ou várias fotografias selecionadas. */
export async function choosePhotosFromGallery() {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    showPermissionDeniedAlert('à galeria de fotografias', permission);
    return [];
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: true,
    selectionLimit: 0,
    quality: 1,
  });

  if (result.canceled) {
    return [];
  }

  return result.assets ?? [];
}
