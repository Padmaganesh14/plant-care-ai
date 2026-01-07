import { CheckCircle2, AlertTriangle, Leaf, Droplets, Flame, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { DeficiencyResult } from '@/lib/mockDetection';
import { cn } from '@/lib/utils';

interface ResultsDisplayProps {
  result: DeficiencyResult;
}

const typeConfig = {
  nitrogen: {
    icon: Leaf,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    badgeClass: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100'
  },
  phosphorus: {
    icon: Droplets,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    badgeClass: 'bg-purple-100 text-purple-800 hover:bg-purple-100'
  },
  potassium: {
    icon: Flame,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    badgeClass: 'bg-orange-100 text-orange-800 hover:bg-orange-100'
  },
  healthy: {
    icon: Heart,
    color: 'text-primary',
    bgColor: 'bg-primary/5',
    borderColor: 'border-primary/20',
    badgeClass: 'bg-primary/10 text-primary hover:bg-primary/10'
  }
};

export function ResultsDisplay({ result }: ResultsDisplayProps) {
  const config = typeConfig[result.type];
  const Icon = config.icon;
  const isHealthy = result.type === 'healthy';

  return (
    <section className="py-8 px-4">
      <div className="container mx-auto max-w-2xl space-y-4">
        {/* Main Result Card */}
        <Card className={cn("border-2", config.borderColor, config.bgColor)}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-lg", config.bgColor)}>
                  <Icon className={cn("h-6 w-6", config.color)} />
                </div>
                <div>
                  <CardTitle className="text-xl capitalize">
                    {isHealthy ? 'Healthy Plant' : `${result.type} Deficiency`}
                  </CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className={config.badgeClass}>
                      {result.confidence}% Confidence
                    </Badge>
                  </div>
                </div>
              </div>
              {isHealthy ? (
                <CheckCircle2 className="h-8 w-8 text-primary" />
              ) : (
                <AlertTriangle className={cn("h-8 w-8", config.color)} />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{result.description}</p>
          </CardContent>
        </Card>

        {/* Symptoms Card */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">
              {isHealthy ? 'Healthy Signs' : 'Common Symptoms'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {result.symptoms.map((symptom, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className={cn("h-5 w-5 mt-0.5 flex-shrink-0", isHealthy ? "text-primary" : config.color)} />
                  <span className="text-foreground">{symptom}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Solution Card */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">
              {isHealthy ? 'Maintenance Tips' : 'Recommended Solution'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">{result.solution}</p>
            
            <div>
              <p className="font-medium text-foreground mb-2">
                {isHealthy ? 'Suggested Products:' : 'Recommended Fertilizers:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {result.fertilizers.map((fertilizer, index) => (
                  <Badge key={index} variant="outline" className="text-sm">
                    {fertilizer}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
