import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';

export const ecApi = createApi({
  reducerPath: 'ecApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Usuarios', 'Publicaciones', 'PerfilLaboral', 'Postulaciones'],

  endpoints: (builder) => ({

    // =========================
    // USUARIOS
    // =========================

    getUsuarioById: builder.query({
      async queryFn(userId) {
        try {
          const snap = await getDoc(doc(db, 'usuarios', userId));
          if (!snap.exists()) return { data: null };
          return { data: { id: snap.id, ...snap.data() } };
        } catch (error) {
          return { error };
        }
      },
      providesTags: ['Usuarios'],
    }),

    // =========================
    // PUBLICACIONES
    // =========================

    getPublicaciones: builder.query({
      async queryFn() {
        try {
          const snapshot = await getDocs(collection(db, 'publicaciones'));
          const publicaciones = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          return { data: publicaciones };
        } catch (error) {
          return { error };
        }
      },
      providesTags: ['Publicaciones'],
    }),

    getPublicacionesByUser: builder.query({
      async queryFn(userId) {
        try {
          const q = query(
            collection(db, 'publicaciones'),
            where('userId', '==', userId)
          );
          const snapshot = await getDocs(q);
          const data = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          return { data };
        } catch (error) {
          return { error };
        }
      },
      providesTags: ['Publicaciones'],
    }),

    addPublicacion: builder.mutation({
      async queryFn(publicacion) {
        try {
          const ref = await addDoc(collection(db, 'publicaciones'), publicacion);
          return { data: { id: ref.id, ...publicacion } };
        } catch (error) {
          return { error };
        }
      },
      invalidatesTags: ['Publicaciones'],
    }),

    deletePublicacion: builder.mutation({
      async queryFn(publicacionId) {
        try {
          await deleteDoc(doc(db, 'publicaciones', publicacionId));
          return { data: publicacionId };
        } catch (error) {
          return { error };
        }
      },
      invalidatesTags: ['Publicaciones'],
    }),

    // =========================
    // PERFIL LABORAL (AT)
    // =========================

    getPerfilesLaborales: builder.query({
      async queryFn() {
        try {
          const snapshot = await getDocs(collection(db, 'perfilLaboral'));
          const perfiles = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          return { data: perfiles };
        } catch (error) {
          return { error };
        }
      },
      providesTags: ['PerfilLaboral'],
    }),

    getPerfilLaboralByUser: builder.query({
      async queryFn(userId) {
        try {
          const snap = await getDoc(doc(db, 'perfilLaboral', userId));
          if (!snap.exists()) return { data: null };
          return { data: { id: snap.id, ...snap.data() } };
        } catch (error) {
          return { error };
        }
      },
      providesTags: ['PerfilLaboral'],
    }),

    savePerfilLaboral: builder.mutation({
      async queryFn({ userId, data }) {
        try {
          await updateDoc(doc(db, 'perfilLaboral', userId), data);
          return { data: true };
        } catch (error) {
          return { error };
        }
      },
      invalidatesTags: ['PerfilLaboral'],
    }),

    // =========================
    // POSTULACIONES / MAILS ENVIADOS
    // =========================

    getPostulacionesByUser: builder.query({
      async queryFn(userIdUsers) {
        try {
          const q = query(
            collection(db, 'mailEnviadosPostulado'),
            where('userIdUsers', '==', userIdUsers)
          );
          const snapshot = await getDocs(q);
          const data = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          return { data };
        } catch (error) {
          return { error };
        }
      },
      providesTags: ['Postulaciones'],
    }),

    addPostulacion: builder.mutation({
      async queryFn(postulacion) {
        try {
          const ref = await addDoc(
            collection(db, 'mailEnviadosPostulado'),
            {
              ...postulacion,
              fechaEnvio: new Date(),
              estado: 'Enviado',
            }
          );
          return { data: { id: ref.id } };
        } catch (error) {
          return { error };
        }
      },
      invalidatesTags: ['Postulaciones'],
    }),

    updateEstadoPostulacion: builder.mutation({
      async queryFn({ postId, estado }) {
        try {
          await updateDoc(
            doc(db, 'mailEnviadosPostulado', postId),
            { estado }
          );
          return { data: true };
        } catch (error) {
          return { error };
        }
      },
      invalidatesTags: ['Postulaciones'],
    }),

  }),
});

// =========================
// HOOKS
// =========================

export const {
  useGetUsuarioByIdQuery,

  useGetPublicacionesQuery,
  useGetPublicacionesByUserQuery,
  useAddPublicacionMutation,
  useDeletePublicacionMutation,

  useGetPerfilesLaboralesQuery,
  useGetPerfilLaboralByUserQuery,
  useSavePerfilLaboralMutation,

  useGetPostulacionesByUserQuery,
  useAddPostulacionMutation,
  useUpdateEstadoPostulacionMutation,
} = ecApi;
