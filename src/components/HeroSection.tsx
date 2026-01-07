import { Sparkles, Upload, FileSearch, Lightbulb } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto text-center max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <Sparkles className="h-4 w-4" />
          AI-Powered Plant Analysis
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
          Detect Nutrient Deficiencies
          <br />
          <span className="text-primary">In Seconds</span>
        </h1>
        
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          Upload a photo of your plant's leaves and get instant analysis with personalized fertilizer recommendations.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="flex flex-col items-center gap-3 p-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Upload className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Upload</p>
              <p className="text-sm text-muted-foreground">Take or upload a leaf photo</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-3 p-4">
            <div className="p-3 rounded-full bg-primary/10">
              <FileSearch className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Analyze</p>
              <p className="text-sm text-muted-foreground">AI scans for deficiencies</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-3 p-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Get Results</p>
              <p className="text-sm text-muted-foreground">Receive treatment advice</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
