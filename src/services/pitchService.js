import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc,
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';
import { db } from '../config/firebase';

export const savePitch = async (userId, pitchData) => {
  try {
    const pitchRef = await addDoc(collection(db, 'pitches'), {
      userId,
      ...pitchData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return pitchRef.id;
  } catch (error) {
    throw error;
  }
};

export const getUserPitches = async (userId) => {
  try {
    const q = query(
      collection(db, 'pitches'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw error;
  }
};

export const updatePitch = async (pitchId, updatedData) => {
  try {
    const pitchRef = doc(db, 'pitches', pitchId);
    await updateDoc(pitchRef, {
      ...updatedData,
      updatedAt: new Date()
    });
  } catch (error) {
    throw error;
  }
};

export const deletePitch = async (pitchId) => {
  try {
    const pitchRef = doc(db, 'pitches', pitchId);
    await deleteDoc(pitchRef);
  } catch (error) {
    throw error;
  }
};

export const getPitch = async (pitchId) => {
  try {
    const pitchRef = doc(db, 'pitches', pitchId);
    const pitchDoc = await getDoc(pitchRef);
    if (pitchDoc.exists()) {
      return { id: pitchDoc.id, ...pitchDoc.data() };
    } else {
      throw new Error('Pitch not found');
    }
  } catch (error) {
    throw error;
  }
};