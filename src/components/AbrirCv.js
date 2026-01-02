import { Linking, Alert } from 'react-native';
import { getDownloadURL, ref } from "firebase/storage";
import { storage } from '../firebaseConfg/firebase';

const AbrirCv = async (cvPath) => {
  if (!cvPath) return;

  try {
    // Si es un path de Firebase Storage
    const cvRef = ref(storage, cvPath);
    const url = await getDownloadURL(cvRef);
    Linking.openURL(url);
  } catch (error) {
    console.log('Error al abrir CV:', error);
    Alert.alert('Error', 'No se pudo abrir el CV.');
  }
};

export default AbrirCv;
