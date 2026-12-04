import { Alert, Linking } from 'react-native';

/**
 * Mostra uma mensagem quando a permissão da câmara ou da galeria é recusada.
 * Se o sistema já não permitir perguntar novamente, sugere abrir as definições.
 */
export function showPermissionDeniedAlert(resourceName, permission) {
  const mensagem = permission.canAskAgain
    ? `Precisamos de acesso ${resourceName} para continuar. Podes permitir o acesso quando o telemóvel perguntar novamente.`
    : `O acesso ${resourceName} foi bloqueado. Abre as definições da aplicação e permite o acesso.`;

  const botoes = [{ text: 'OK', style: 'cancel' }];

  if (!permission.canAskAgain) {
    botoes.push({
      text: 'Abrir definições',
      onPress: async () => {
        try {
          await Linking.openSettings();
        } catch (erro) {
          Alert.alert(
            'Não foi possível abrir as definições',
            'Abre manualmente as definições da aplicação no telemóvel.',
          );
        }
      },
    });
  }

  Alert.alert('Permissão necessária', mensagem, botoes);
}
