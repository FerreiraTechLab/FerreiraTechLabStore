// O que cada permissão do Android deixa o aplicativo fazer. As que não estão aqui aparecem pelo nome.
const TEXTOS = {
  INTERNET: 'Acessar a internet',
  ACCESS_NETWORK_STATE: 'Ver se há conexão de rede',
  ACCESS_WIFI_STATE: 'Ver as conexões Wi-Fi',
  CHANGE_WIFI_STATE: 'Ligar, desligar e trocar o Wi-Fi',
  NEARBY_WIFI_DEVICES: 'Encontrar aparelhos próximos por Wi-Fi',
  BLUETOOTH: 'Usar o Bluetooth',
  BLUETOOTH_ADMIN: 'Configurar o Bluetooth',
  BLUETOOTH_CONNECT: 'Conectar a aparelhos Bluetooth',
  BLUETOOTH_SCAN: 'Procurar aparelhos Bluetooth',
  NFC: 'Usar o NFC',
  READ_EXTERNAL_STORAGE: 'Ler arquivos do aparelho',
  WRITE_EXTERNAL_STORAGE: 'Gravar arquivos no aparelho',
  MANAGE_EXTERNAL_STORAGE: 'Acessar todos os arquivos do aparelho',
  READ_MEDIA_IMAGES: 'Ver suas fotos',
  READ_MEDIA_VIDEO: 'Ver seus vídeos',
  READ_MEDIA_AUDIO: 'Ver suas músicas e áudios',
  READ_MEDIA_VISUAL_USER_SELECTED: 'Ver as fotos e os vídeos que você escolher',
  ACCESS_MEDIA_LOCATION: 'Ver onde suas fotos foram tiradas',
  USE_BIOMETRIC: 'Usar biometria',
  USE_FINGERPRINT: 'Usar biometria',
  CAMERA: 'Usar a câmera',
  RECORD_AUDIO: 'Gravar áudio',
  ACCESS_COARSE_LOCATION: 'Saber sua localização aproximada',
  ACCESS_FINE_LOCATION: 'Saber sua localização exata',
  ACCESS_BACKGROUND_LOCATION: 'Saber sua localização em segundo plano',
  READ_CONTACTS: 'Ler seus contatos',
  WRITE_CONTACTS: 'Alterar seus contatos',
  READ_CALENDAR: 'Ler sua agenda',
  WRITE_CALENDAR: 'Alterar sua agenda',
  READ_SMS: 'Ler suas mensagens SMS',
  RECEIVE_SMS: 'Receber mensagens SMS',
  SEND_SMS: 'Enviar mensagens SMS',
  READ_CALL_LOG: 'Ler seu histórico de chamadas',
  CALL_PHONE: 'Fazer ligações',
  READ_PHONE_STATE: 'Ler dados do telefone e das chamadas',
  POST_NOTIFICATIONS: 'Mostrar notificações',
  ACCESS_NOTIFICATION_POLICY: 'Controlar o modo Não perturbe',
  VIBRATE: 'Vibrar o aparelho',
  WAKE_LOCK: 'Impedir que o aparelho durma',
  RECEIVE_BOOT_COMPLETED: 'Iniciar junto com o aparelho',
  FOREGROUND_SERVICE: 'Continuar funcionando em segundo plano',
  FOREGROUND_SERVICE_DATA_SYNC: 'Transferir dados em segundo plano',
  SCHEDULE_EXACT_ALARM: 'Agendar alarmes',
  SYSTEM_ALERT_WINDOW: 'Aparecer por cima de outros aplicativos',
  REQUEST_INSTALL_PACKAGES: 'Instalar outros aplicativos',
  QUERY_ALL_PACKAGES: 'Ver todos os aplicativos instalados',
};

export function listarPermissoes(permissoes) {
  if (!Array.isArray(permissoes)) return [];
  const textos = permissoes
    // Criada pelo próprio Android para uso interno de cada app: não dá acesso a nada do aparelho
    .filter((nome) => !nome.endsWith('.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'))
    .map((nome) => nome.replace(/^android\.permission\./, ''))
    .map((nome) => (Object.hasOwn(TEXTOS, nome) ? TEXTOS[nome] : nome));
  return [...new Set(textos)];
}
