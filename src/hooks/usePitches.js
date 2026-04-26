import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserPitches, savePitch, updatePitch, deletePitch } from '../services/pitchService';
import { message } from 'antd';

export const usePitches = () => {
  const [pitches, setPitches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      fetchPitches();
    }
  }, [currentUser]);

  const fetchPitches = async () => {
    try {
      setLoading(true);
      const userPitches = await getUserPitches(currentUser.uid);
      setPitches(userPitches);
    } catch (error) {
      console.error('Error fetching pitches:', error);
      message.error('Failed to load pitches');
    } finally {
      setLoading(false);
    }
  };

  const saveNewPitch = async (pitchData) => {
    try {
      setSaving(true);
      const pitchId = await savePitch(currentUser.uid, pitchData);
      const newPitch = { id: pitchId, ...pitchData, createdAt: new Date() };
      setPitches(prev => [newPitch, ...prev]);
      message.success('Pitch saved successfully!');
      return pitchId;
    } catch (error) {
      console.error('Error saving pitch:', error);
      message.error('Failed to save pitch');
      throw error;
    } finally {
      setSaving(false);
    }
  };

  const updateExistingPitch = async (pitchId, updatedData) => {
    try {
      setSaving(true);
      await updatePitch(pitchId, updatedData);
      setPitches(prev => 
        prev.map(pitch => 
          pitch.id === pitchId 
            ? { ...pitch, ...updatedData, updatedAt: new Date() }
            : pitch
        )
      );
      message.success('Pitch updated successfully!');
    } catch (error) {
      console.error('Error updating pitch:', error);
      message.error('Failed to update pitch');
      throw error;
    } finally {
      setSaving(false);
    }
  };

  const removePitch = async (pitchId) => {
    try {
      await deletePitch(pitchId);
      setPitches(prev => prev.filter(pitch => pitch.id !== pitchId));
      message.success('Pitch deleted successfully');
    } catch (error) {
      console.error('Error deleting pitch:', error);
      message.error('Failed to delete pitch');
      throw error;
    }
  };

  const getPitchById = (pitchId) => {
    return pitches.find(pitch => pitch.id === pitchId);
  };

  return {
    pitches,
    loading,
    saving,
    fetchPitches,
    saveNewPitch,
    updateExistingPitch,
    removePitch,
    getPitchById
  };
};


