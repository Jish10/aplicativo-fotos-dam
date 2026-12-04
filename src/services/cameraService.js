import * as ImagePicker from 'expo-image-picker';
import { showPermissionDeniedAlert } from './permissionService';

/** Abre a câmara e devolve as fotografias capturadas. */
export async function takePhotoWithCamera() {
  const permission = await ImagePicker.requestCameraPermissionsAsync();

  if (!permission.granted) {
    showPermissionDeniedAlert('à câmara', permission);
    return [];
  }

  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ['images'],
    allowsEditing: false,
    quality: 1,
  });

  if (result.canceled) {
    return [];
  }

  return result.assets ?? [];
}
