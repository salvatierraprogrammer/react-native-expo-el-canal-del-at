import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Switch,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { zona } from "../data/zona";
import { localidades } from "../data/localidades";
import {
  collection,
  addDoc,
  getDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebaseConfg/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../constants/storageKeys";
import ContactoMiniCard from "./ContactoMiniCard";

const ModalFormPublicar = ({ visible, onClose }) => {
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [publicado, setPublicado] = useState(false);

  const [esUrgente, setEsUrgente] = useState(false);
  const [urgenteUsado, setUrgenteUsado] = useState(false);

  const [form, setForm] = useState({
    paciente: "",
    edad: "",
    sexo: null,
    localidad: null,
    zona: null,
    diagnostico: "",
    generoAt: null,
    descripcion: "",
    telefono: "",
    email: "",
    photo: null,
  });

  /* 🔹 CARGAR USER + CONTACTO + USO URGENTE */
  useEffect(() => {
    if (!visible) return;

    const loadUser = async () => {
      const storedUserId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      if (!storedUserId) return onClose();

      setUserId(storedUserId);

      const snap = await getDoc(doc(db, "usuarios", storedUserId));
      if (snap.exists()) {
        const u = snap.data();

        setForm(prev => ({
          ...prev,
          telefono: u.whatsapp || u.phoneNumber || "",
          email: u.emailLaboral || u.email || "",
          photo: u.photo || null,
        }));

        setUrgenteUsado(u.usoUrgente === true);
      }
    };

    loadUser();
  }, [visible]);

  const handleChange = (field, value) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const isFormValid = () =>
    form.paciente &&
    form.edad &&
    form.sexo &&
    form.zona &&
    form.localidad &&
    form.descripcion;

  /* 🔹 PUBLICAR */
  const handleSubmit = async () => {
    if (!userId || loading) return;

    try {
      setLoading(true);

      const userSnap = await getDoc(doc(db, "usuarios", userId));
      if (!userSnap.exists()) return;

      const userData = userSnap.data();

      const fechaCreacion = new Date();
      const fechaVencimiento = new Date(
        fechaCreacion.getTime() + 2 * 24 * 60 * 60 * 1000
      );

      await addDoc(collection(db, "publicaciones"), {
        ...form,
        userId,
        userRol: userData.userRol,
        cliente:
          userData.nombreEntidad ||
          `${userData.nombre} ${userData.apellido}`,
        telefonoContacto: form.telefono,
        emailContacto: form.email,
        photo: form.photo,
        estado: esUrgente ? "Urgente" : "Disponible",
        urgente: esUrgente,
        fechaCreacion,
        fechaVencimiento,
      });

      // 🔒 marcar uso único de urgente
      if (esUrgente && !urgenteUsado) {
        await updateDoc(doc(db, "usuarios", userId), {
          usoUrgente: true,
        });
      }

      setPublicado(true);

      setTimeout(() => {
        setPublicado(false);
        setLoading(false);
        onClose();
      }, 1200);
    } catch (e) {
      console.log("Error al publicar:", e);
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Nueva publicación</Text>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* 👤 CONTACTO */}
            <ContactoMiniCard
              photo={form.photo}
              telefono={form.telefono}
              email={form.email}
            />

            {/* 🧾 FORM */}
            <Input
              label="N° Paciente"
              value={form.paciente}
              onChangeText={t => handleChange("paciente", t)}
            />
            <Input
              label="Edad"
              keyboardType="numeric"
              value={form.edad}
              onChangeText={t => handleChange("edad", t)}
            />

            <PickerBox
              value={form.sexo}
              onChange={v => handleChange("sexo", v)}
              items={[
                ["Masculino", "Masculino"],
                ["Femenino", "Femenino"],
                ["No binario", "No binario"],
              ]}
              placeholder="Género del paciente"
            />

            <PickerBox
              value={form.zona}
              onChange={v => handleChange("zona", v)}
              items={zona.map(z => [z, z])}
              placeholder="Zona"
            />

            <PickerBox
              enabled={!!form.zona}
              value={form.localidad}
              onChange={v => handleChange("localidad", v)}
              items={
                form.zona
                  ? localidades[form.zona].map(l => [l, l])
                  : []
              }
              placeholder="Localidad"
            />

            <Input
              label="Diagnóstico (opcional)"
              value={form.diagnostico}
              onChangeText={t => handleChange("diagnostico", t)}
            />

            <Input
              label="Descripción del caso"
              multiline
              height={90}
              value={form.descripcion}
              onChangeText={t => handleChange("descripcion", t)}
            />

            {/* 🔴 URGENTE */}
            <View style={styles.urgenteBox}>
              <View style={{ flex: 1 }}>
                <Text style={styles.urgenteTitle}>
                  Publicación urgente
                </Text>
                <Text style={styles.urgenteDesc}>
                  {urgenteUsado
                    ? "Ya utilizaste esta opción en otra publicación."
                    : "Destacá esta búsqueda para recibir postulaciones más rápido."}
                </Text>
              </View>

              <Switch
                value={esUrgente}
                onValueChange={setEsUrgente}
                disabled={urgenteUsado}
                trackColor={{ false: "#d1d5db", true: "#fecaca" }}
                thumbColor={esUrgente ? "#dc2626" : "#9ca3af"}
              />
            </View>

            {/* 🔘 ACCIONES */}
            <TouchableOpacity
              style={[
                styles.button,
                (!isFormValid() || loading) && styles.disabled,
              ]}
              disabled={!isFormValid() || loading}
              onPress={handleSubmit}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>
                  {publicado ? "Publicado ✓" : "Publicar"}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={onClose} style={styles.cancel}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

/* 🔹 COMPONENTES */
const Input = ({ label, height, ...props }) => (
  <TextInput
    placeholder={label}
    style={[styles.input, height && { height }]}
    {...props}
  />
);

const PickerBox = ({ placeholder, items, value, onChange, enabled = true }) => (
  <View style={styles.pickerBox}>
    <Picker enabled={enabled} selectedValue={value} onValueChange={onChange}>
      <Picker.Item label={placeholder} value={null} />
      {items.map(([l, v]) => (
        <Picker.Item key={v} label={l} value={v} />
      ))}
    </Picker>
  </View>
);

/* 🎨 STYLES */
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    padding: 15,
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    maxHeight: "90%",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 15,
  },
  input: {
    backgroundColor: "#f1f3f5",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
  },
  pickerBox: {
    backgroundColor: "#f1f3f5",
    borderRadius: 12,
    marginBottom: 12,
  },
  urgenteBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff5f5",
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#fecaca",
  },
  urgenteTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#991b1b",
  },
  urgenteDesc: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 4,
  },
  button: {
    backgroundColor: "#2b7cff",
    padding: 16,
    borderRadius: 14,
    marginTop: 10,
  },
  disabled: { opacity: 0.5 },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
  },
  cancel: {
    marginTop: 12,
    padding: 14,
  },
  cancelText: {
    textAlign: "center",
    color: "#555",
  },
});

export default ModalFormPublicar;
