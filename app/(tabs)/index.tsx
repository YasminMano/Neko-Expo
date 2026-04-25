import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

// IA: usei para entender como organizar fetch, carregando, erro, favoritos e modal em React
// Além disso a IA me ajudou a pensar em algo legal para fazer com a API de gatos.

// Professor eu fiz o projeto em react, não em react native, então para poupar tempo e não me perder, 
// usei a IA para me ajudar a organizar o código que eu tinha e o CSS, 
// então ela adaptou o código que eu tinha feito em react para react native, 
// e me ajudou a organizar o CSS usando o StyleSheet do react native.
// Tambem me ajudou a entender como usar o Modal e o useWindowDimensions, 
// que são coisas que eu nunca tinha usado antes, 
// achei que seriam legais para deixar a aplicação mais interessante e responsiva.

export default function HomeScreen() {
  // Estados para armazenar o gato atual,
  // status de carregamento,
  // mensagens de erro,
  // lista de favoritos e controle do modal
  const [neko, setNeko] = useState<any>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [favoritos, setFavorito] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  // Uso de IA para utilizar o Modal: Explicação do Modal:
  // O modal é uma janela que aparece sobre a interface principal para mostrar informações adicionais ou opções.
  // No código, o estado showModal controla se o modal de detalhes do gatinho está visível ou não.
  // Quando o usuário clica no botão "Ver detalhes", showModal é definido como true, fazendo com que o modal seja exibido.
  // O modal mostra informações detalhadas sobre a imagem do gatinho, como ID, largura, altura e um link para a imagem.
  // O usuário pode fechar o modal clicando no botão "Fechar", que define showModal como false, ocultando o modal novamente.

  // Uso de IA para entender: O hook useWindowDimensions é usado para obter as dimensões da janela do dispositivo, 
  // permitindo que o layout seja adaptado para diferentes tamanhos de tela, como web grande ou tablet.
  const { width } = useWindowDimensions();
  const isWebGrande = width >= 900;
  const isTablet = width >= 600;

  // Função para buscar um gatinho aleatório da API
  const fetchNeko = async () => {
    // Uso de IA para entender: O bloco try-catch-finally é usado para lidar com operações assíncronas,
    // como a chamada à API.
    // O código dentro do bloco try é executado primeiro.
    // Se ocorrer um erro durante a execução, o controle é transferido para o bloco catch,
    // onde o erro pode ser tratado.
    // O bloco finally é executado independentemente de o try ter sido bem-sucedido ou se um erro foi capturado,
    // garantindo que certas ações sejam realizadas, como definir o estado de carregamento para false.
    try {
      setCarregando(true); // Definição do estado de carregamento para true, indicando que a busca por um gatinho está em andamento
      setErro(""); // Limpeza de mensagens de erro anteriores, garantindo que o estado de erro esteja vazio antes de iniciar uma nova busca

      const response = await fetch("https://api.thecatapi.com/v1/images/search");

      // Verificação de resposta da API
      if (!response.ok) {
        throw new Error("Erro ao buscar imagem");
      }

      // Processamento dos dados retornados pela API
      const dados = await response.json();

      if (!dados || dados.length === 0) {
        throw new Error("Nenhuma imagem encontrada");
      }

      // Atualização do estado com a imagem do gatinho
      setNeko(dados[0]);
    } catch (err) {
      // Tratamento de erros, definindo a mensagem de erro e limpando o estado do gato
      setErro("Não foi possível carregar a imagem do gato.");
      setNeko(null);
    } finally {
      // Garantia de que o estado de carregamento seja atualizado, independentemente do sucesso ou falha da operação
      setCarregando(false);
    }
  };

  // Uso de IA para entender: O hook useEffect é usado para executar a função fetchNeko quando o componente é montado pela primeira vez.
  useEffect(() => {
    fetchNeko();
  }, []);

  // Função para adicionar o gatinho atual aos favoritos, verificando se já está na lista antes de adicionar
  const addFavorito = () => {
    if (!neko) return;

    // Verificação para evitar duplicatas na lista de favoritos
    if (favoritos.some((item) => item.id === neko.id)) {
      Alert.alert("Aviso", "Esse gatinho já está nos favoritos.");
      return;
    }

    // Adição do gatinho à lista de favoritos
    setFavorito([...favoritos, neko]);
  };

  const abrirImagem = async () => {
    if (!neko?.url) return;
    const canOpen = await Linking.canOpenURL(neko.url);
    if (canOpen) {
      Linking.openURL(neko.url);
    } else {
      Alert.alert("Erro", "Não foi possível abrir a imagem.");
    }
  };

  return (
    // Nosso querido html
    // Daqui em diante parei de comentar, pois não lembrava como comentar sem mostrar na tela,
    // e achei que o código estava bem organizado e fácil de entender,
    // então decidi deixar sem comentários.

    // Pra avisar, usei IA para fazer a telinha de carregamento enquanto a imagem do gatinho está sendo buscada,
    // e para organizar o código de forma mais clara, separando as seções de busca, favoritos e modal.

    // PS: Me recusei a trabalhar com o CSS sem IA, sinto muito, não sou front-end, e o CSS é um bicho de sete cabeças pra mim,
    // então usei a IA para me ajudar a organizar o CSS também.
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.app}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Neko API</Text>
            <Text style={styles.headerSubtitle}>
              Busque por imagens de gatos! E adicione os seus favoritos!
            </Text>
          </View>

          <View style={[styles.mainCard, isWebGrande && styles.mainCardWeb]}>
            <Text style={styles.sectionTitle}>Gatinho aleatório ❤️</Text>

            {carregando && (
              <View style={styles.loadingBox}>
                <Text style={styles.loadingCat}>🐱</Text>
                <Text style={styles.status}>Buscando um gatinho fofo...</Text>
              </View>
            )}

            {!!erro && <Text style={styles.error}>{erro}</Text>}

            {!carregando && !erro && neko && (
              <>
                <Image
                  source={{ uri: neko.url }}
                  style={[
                    styles.nekoImage,
                    isWebGrande && styles.nekoImageWeb,
                    isTablet && !isWebGrande && styles.nekoImageTablet,
                  ]}
                  resizeMode="cover"
                />

                <View style={styles.info}>
                  <Text style={styles.infoText}>
                    <Text style={styles.bold}>ID:</Text> {neko.id}
                  </Text>
                  <Text style={styles.infoText}>
                    <Text style={styles.bold}>Largura:</Text>{" "}
                    {neko.width || "Não informado"} px
                  </Text>
                  <Text style={styles.infoText}>
                    <Text style={styles.bold}>Altura:</Text>{" "}
                    {neko.height || "Não informado"} px
                  </Text>
                </View>

                <View style={[styles.buttons, isWebGrande && styles.buttonsWeb]}>
                  <TouchableOpacity style={[styles.button, isWebGrande && styles.buttonWeb]} onPress={fetchNeko}>
                    <Text style={styles.buttonText}>Buscar outro gatinho</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={[styles.button, isWebGrande && styles.buttonWeb]} onPress={addFavorito}>
                    <Text style={styles.buttonText}>Favoritar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={[styles.button, isWebGrande && styles.buttonWeb]} onPress={() => setShowModal(true)}>
                    <Text style={styles.buttonText}>Ver detalhes</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>

          <View style={[styles.favoritesSection, isWebGrande && styles.favoritesSectionWeb]}>
            <Text style={styles.favoritesTitle}>Favoritos</Text>

            {favoritos.length === 0 ? (
              <Text style={styles.emptyText}>
                Nenhum gatinho favoritado ainda.
              </Text>
            ) : (
              <View style={[styles.favoritesList, isWebGrande && styles.favoritesListWeb]}>
                {favoritos.map((item) => (
                  <View style={[styles.favoriteCard, isWebGrande && styles.favoriteCardWeb]} key={item.id}>
                    <Image
                      source={{ uri: item.url }}
                      style={[styles.favoriteImage, isWebGrande && styles.favoriteImageWeb]}
                      resizeMode="cover"
                    />
                    <View style={styles.favoriteInfo}>
                      <Text style={styles.infoText}>
                        <Text style={styles.bold}>ID:</Text> {item.id}
                      </Text>
                      <Text style={styles.infoText}>
                        <Text style={styles.bold}>Tamanho:</Text> {item.width} x{" "}
                        {item.height}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>

        <Modal visible={showModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={[styles.modal, isWebGrande && styles.modalWeb]}>
              <Text style={styles.modalTitle}>Detalhes do gatinho</Text>

              {neko && (
                <>
                  <Text style={styles.modalText}>
                    <Text style={styles.bold}>ID:</Text> {neko.id}
                  </Text>
                  <Text style={styles.modalText}>
                    <Text style={styles.bold}>Largura:</Text>{" "}
                    {neko.width || "Não informado"} px
                  </Text>
                  <Text style={styles.modalText}>
                    <Text style={styles.bold}>Altura:</Text>{" "}
                    {neko.height || "Não informado"} px
                  </Text>

                  <TouchableOpacity onPress={abrirImagem}>
                    <Text style={styles.modalLink}>Abrir imagem</Text>
                  </TouchableOpacity>
                </>
              )}

              <TouchableOpacity
                style={styles.button}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.buttonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff7fb",
  },

  app: {
    minHeight: "100%",
  },

  header: {
    backgroundColor: "#f8bbd0",
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#f2a7c4",
  },

  headerTitle: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#1f2937",
    textAlign: "center",
  },

  headerSubtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#1f2937",
    maxWidth: 700,
  },

  container: {
    paddingBottom: 30,
  },

  mainCard: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 16,
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },

  mainCardWeb: {
    maxWidth: 1000,
    width: "92%",
    alignSelf: "center",
    padding: 24,
  },

  favoritesSection: {
    marginHorizontal: 16,
    marginTop: 22,
  },

  favoritesSectionWeb: {
    maxWidth: 1000,
    width: "92%",
    alignSelf: "center",
  },

  sectionTitle: {
    marginBottom: 18,
    color: "#d14d72",
    fontSize: 24,
    fontWeight: "bold",
  },

  favoritesTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 12,
  },

  nekoImage: {
    width: "100%",
    height: 250,
    borderRadius: 16,
    marginBottom: 16,
    alignSelf: "center",
    backgroundColor: "#fce7f3",
  },

  nekoImageTablet: {
    maxWidth: 520,
    height: 300,
  },

  nekoImageWeb: {
    maxWidth: 460,
    height: 300,
  },

  info: {
    marginBottom: 18,
  },

  infoText: {
    fontSize: 16,
    lineHeight: 28,
    color: "#333",
  },

  bold: {
    fontWeight: "bold",
  },

  buttons: {
    gap: 12,
  },

  buttonsWeb: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
  },

  button: {
    backgroundColor: "#ff8fb1",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: "center",
  },

  buttonWeb: {
    minWidth: 220,
    flexGrow: 1,
    flexBasis: 220,
    maxWidth: 300,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  status: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#d14d72",
    textAlign: "center",
  },

  error: {
    color: "#d11a2a",
    fontWeight: "bold",
    marginTop: 8,
    fontSize: 16,
  },

  favoritesList: {
    gap: 14,
  },

  favoritesListWeb: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },

  favoriteCard: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
    backgroundColor: "#fff2f7",
    borderRadius: 14,
    padding: 12,
  },

  favoriteCardWeb: {
    width: 320,
  },

  favoriteInfo: {
    flex: 1,
  },

  favoriteImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: "#fce7f3",
  },

  favoriteImageWeb: {
    width: 100,
    height: 100,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modal: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 22,
    width: "100%",
  },

  modalWeb: {
    maxWidth: 520,
  },

  modalTitle: {
    marginBottom: 16,
    color: "#d14d72",
    fontSize: 22,
    fontWeight: "bold",
  },

  modalText: {
    marginBottom: 12,
    lineHeight: 24,
    fontSize: 16,
    color: "#333",
  },

  modalLink: {
    color: "#d14d72",
    fontWeight: "bold",
    marginBottom: 16,
    fontSize: 16,
  },

  loadingBox: {
    width: "100%",
    height: 250,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: "#ffe4ef",
    justifyContent: "center",
    alignItems: "center",
    gap: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
    alignSelf: "center",
  },

  loadingCat: {
    fontSize: 64,
  },

  emptyText: {
    fontSize: 16,
    color: "#333",
  },
});