import { StyleSheet } from 'react-native';

const colors = {
  background: '#F5F7FB',
  primary: '#3559D8',
  title: '#17213B',
  text: '#69738A',
  muted: '#8992A5',
  white: '#FFFFFF',
  border: '#DCE3F2',
  paleBlue: '#E5EBFF',
  paleBlueStrong: '#E9EEFC',
  paleGrey: '#EDF1FA',
  photoPlaceholder: '#E4E9F2',
};

const styles = StyleSheet.create({
  // Estrutura principal
  areaSegura: {
    flex: 1,
    backgroundColor: colors.background,
  },
  conteudo: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  // Cabeçalho
  topo: {
    paddingBottom: 24,
  },
  marcaLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  iconeMarca: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.paleBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  emojiMarca: {
    fontSize: 19,
  },
  nomeAplicacao: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },
  titulo: {
    color: colors.title,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  subtitulo: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
    maxWidth: 330,
  },

  // Botões da câmara e da galeria
  areaAcoes: {
    marginTop: -2,
    marginBottom: 24,
  },
  botoesLinha: {
    flexDirection: 'row',
  },
  botao: {
    flex: 1,
    minHeight: 54,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  botaoPrincipal: {
    backgroundColor: colors.primary,
    marginRight: 8,
  },
  botaoSecundario: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    marginLeft: 8,
  },
  botaoPressionado: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  botaoDesativado: {
    opacity: 0.55,
  },
  emojiBotao: {
    fontSize: 18,
    marginRight: 8,
  },
  textoBotaoPrincipal: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  textoBotaoSecundario: {
    color: '#263452',
    fontSize: 15,
    fontWeight: '700',
  },
  estadoProcessamento: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 13,
  },
  textoProcessamento: {
    color: colors.text,
    fontSize: 12,
    marginLeft: 8,
  },

  // Grelha de fotografias
  areaGaleria: {
    flex: 1,
  },
  cabecalhoGaleria: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  tituloGaleria: {
    color: colors.title,
    fontSize: 19,
    fontWeight: '800',
  },
  contagemFotos: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 3,
  },
  etiquetaGrelha: {
    backgroundColor: colors.paleBlueStrong,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },
  textoEtiqueta: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  conteudoGrelha: {
    paddingBottom: 14,
  },
  grelhaVazia: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 18,
  },
  linhaGrelha: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cartaoFoto: {
    width: '31.8%',
    aspectRatio: 1,
    borderRadius: 13,
    overflow: 'hidden',
    backgroundColor: colors.photoPlaceholder,
  },
  imagemFoto: {
    width: '100%',
    height: '100%',
  },

  // Estado sem fotografias
  estadoVazio: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  iconeVazio: {
    width: 82,
    height: 82,
    borderRadius: 27,
    backgroundColor: colors.paleBlueStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emojiVazio: {
    fontSize: 34,
  },
  tituloVazio: {
    color: '#27334E',
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
  },
  textoVazio: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 280,
  },

  // Nota sobre armazenamento
  notaArmazenamento: {
    backgroundColor: colors.paleGrey,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginTop: 8,
    marginBottom: 10,
  },
  textoNota: {
    color: '#68748C',
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
  },
});

export default styles;
