import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ImageUploader } from '@/components/ImageUploader';
import { ResultsDisplay } from '@/components/ResultsDisplay';
import { analyzeLeafImage, type DeficiencyResult } from '@/lib/mockDetection';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';

const Index = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DeficiencyResult | null>(null);

  const handleImageSelect = useCallback((file: File) => {
    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
  }, []);

  const handleClear = useCallback(() => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
  }, [previewUrl]);

  const handleAnalyze = useCallback(async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    try {
      const analysisResult = await analyzeLeafImage(selectedImage);
      setResult(analysisResult);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }, [selectedImage]);

  const handleReset = useCallback(() => {
    handleClear();
  }, [handleClear]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {!result && <HeroSection />}
      
      {!result && (
        <ImageUploader
          onImageSelect={handleImageSelect}
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
          selectedImage={selectedImage}
          previewUrl={previewUrl}
          onClear={handleClear}
        />
      )}
      
      {result && (
        <>
          <div className="pt-8 px-4">
            <div className="container mx-auto max-w-2xl">
              <Button variant="outline" onClick={handleReset} className="mb-4">
                <RotateCcw className="h-4 w-4 mr-2" />
                Analyze Another Image
              </Button>
            </div>
          </div>
          <ResultsDisplay result={result} />
        </>
      )}
      
      <footer className="py-8 text-center text-sm text-muted-foreground">
        <p>PlantCare AI — Helping farmers grow healthier crops</p>
      </footer>
    </div>
  );
};

export default Index;
