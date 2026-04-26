import { useState } from 'react';
import { generatePitch, generateVariations, generateLandingPage } from '../services/geminiService';
import { message } from 'antd';

export const usePitchGeneration = () => {
  const [loading, setLoading] = useState(false);
  const [generatedPitch, setGeneratedPitch] = useState(null);
  const [landingPageCode, setLandingPageCode] = useState(null);
  const [variations, setVariations] = useState([]);

  const generateNewPitch = async (idea, tone = 'professional') => {
    try {
      setLoading(true);
      setGeneratedPitch(null);
      setLandingPageCode(null);
      
      const pitchData = await generatePitch(idea, tone);
      setGeneratedPitch(pitchData);
      message.success('Pitch generated successfully!');
      
      return pitchData;
    } catch (error) {
      console.error('Error generating pitch:', error);
      message.error('Failed to generate pitch. Please try again.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const generateNewLandingPage = async (pitchData) => {
    try {
      setLoading(true);
      const landingPage = await generateLandingPage(pitchData);
      setLandingPageCode(landingPage);
      message.success('Landing page generated successfully!');
      return landingPage;
    } catch (error) {
      console.error('Error generating landing page:', error);
      message.error('Failed to generate landing page. Please try again.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const generatePitchVariations = async (originalPitch, variationType) => {
    try {
      setLoading(true);
      const variationsData = await generateVariations(originalPitch, variationType);
      setVariations(variationsData);
      return variationsData;
    } catch (error) {
      console.error('Error generating variations:', error);
      message.error('Failed to generate variations. Please try again.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const clearGeneratedPitch = () => {
    setGeneratedPitch(null);
    setLandingPageCode(null);
    setVariations([]);
  };

  const selectVariation = (variation) => {
    setGeneratedPitch(variation);
    setVariations([]);
  };

  return {
    loading,
    generatedPitch,
    landingPageCode,
    variations,
    generateNewPitch,
    generateNewLandingPage,
    generatePitchVariations,
    clearGeneratedPitch,
    selectVariation
  };
};


