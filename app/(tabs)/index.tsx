import { useState } from "react";
import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View, useColorScheme, } from "react-native";

import { Colors } from "../../constants/theme";

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: any;
  cantidad: number;
}

export default function Index() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === "dark" ? Colors.dark : Colors.light;

  const [productos, setProductos] = useState<Producto[]>([
    {
      id: 1,
      nombre: "Galaxy S24 Ultra",
      descripcion: "Smarphone premium con cámara de alta resolución y pantalla brillante.",
      precio: 14.99,
      imagen: require("../../assets/images/s24.png"),
      cantidad: 10,
    },
    {
      id: 2,
      nombre: "Redmi Note 14",
      descripcion: "Teléfono económico con buen rendimiento y batería duradera.",
      precio: 20.99,
      imagen: require("../../assets/images/redmi14.png"),
      cantidad: 1,
    },
    {
      id: 3,
      nombre: "Moto G15",
      descripcion: "Móvil versátil, ideal para uso diario con gran autonomía.",
      precio: 30.99,
      imagen: require("../../assets/images/motorola.png"),
      cantidad: 1,
    },
    {
      id: 4,
      nombre: "Google Pixel 10 Pro",
      descripcion: "Smartphone Android desbloqueado, asistente Gemini AI, batería de carga rápida de 24 horas.",
      precio: 30.99,
      imagen: require("../../assets/images/pixel.png"),
      cantidad: 1,
    }
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProducto, setSelectedProducto] = useState<Producto | null>(null);


  const ConsultarProducto = (id: number) => {
    const producto = productos.find((p) => p.id === id);
    if (!producto) return;

    setSelectedProducto(producto);
    setModalVisible(true);
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }}>
      <View style={styles.ViewTop}>
        <Text style={{ color: colors.text, fontSize: 48 }}>Productos</Text>
        {productos.length > 0 && (
          <Text style={{ color: colors.text, fontSize: 18, marginTop: 10 }}>
            {productos.length} productos
          </Text>
        )}
      </View>

      {productos.length === 0 ? (
        <View style={styles.emptyCart}>
          <Text
            style={{ color: colors.text, fontSize: 18, textAlign: "center" }}
          >
            Lista vacía
          </Text>
        </View>
      ) : (
        productos.map((producto) => (
          <View
            key={producto.id}
            style={[styles.viewCard, { backgroundColor: colors.background }]}
          >
            <View style={styles.ImageContainer}>
              <Image source={producto.imagen} style={styles.productImage} />
            </View>
            <View style={styles.productDetails}>
              <Text style={[styles.productName, { color: colors.text }]}>
                {producto.nombre}
              </Text>
              <Text
                style={[styles.productDescription, { color: colors.text }]}
              >
                {producto.descripcion}
              </Text>
              <Text style={[styles.productPrice, { color: colors.text }]}>
                ${producto.precio.toFixed(2)}
              </Text>

              <View style={styles.buttonContainer}>
                <Pressable
                  style={({ pressed }) => [
                    styles.buttonDelete,
                    { backgroundColor: pressed ? "#2b71c7ff" : "#0e58c6ff" },
                  ]}
                  onPress={() => ConsultarProducto(producto.id)}
                >
                  <Text style={styles.SelectIcon}></Text>
                  <Text style={styles.buttonText}>Ver detalle</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
            {selectedProducto && (
              <>
                <Image
                  source={selectedProducto.imagen}
                  style={styles.modalImage}
                />
                <Text style={[styles.modalName, { color: colors.text }]}>
                  {selectedProducto.nombre}
                </Text>
                <Text style={[styles.modalDescription, { color: colors.text }]}>
                  {selectedProducto.descripcion}
                </Text>
                <Text style={[styles.modalPrice, { color: colors.text }]}>
                  ${selectedProducto.precio.toFixed(2)}
                </Text>
                <Text style={[styles.modalCantidad, { color: colors.text }]}>
                  Cantidad: {selectedProducto.cantidad}
                </Text>
              </>
            )}
            <Pressable
              style={({ pressed }) => [
                styles.buttonClose,
                { backgroundColor: pressed ? "#2b71c7ff" : "#0e58c6ff" },
              ]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ViewTop: {
    marginTop: 30,
    marginLeft: 25,
    marginRight: 25,
  },
  emptyCart: {
    marginTop: 50,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  viewCard: {
    marginTop: 20,
    borderRadius: 10,
    marginLeft: 20,
    marginRight: 20,
    height: "auto",
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  ImageContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  productDetails: {
    flex: 2,
    paddingLeft: 15,
    justifyContent: "space-between",
  },
  productName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  productDescription: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 5,
    lineHeight: 20,
    color: "#666",
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonDelete: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    paddingHorizontal: 15,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  SelectIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    width: "80%",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  modalImage: {
    width: 150,
    height: 150,
    borderRadius: 8,
    marginBottom: 15,
  },
  modalName: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  modalDescription: {
    fontSize: 16,
    marginBottom: 5,
    textAlign: "center",
  },
  modalPrice: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  modalCantidad: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  buttonClose: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
});