export interface DeficiencyResult {
  type: 'nitrogen' | 'phosphorus' | 'potassium' | 'healthy';
  confidence: number;
  description: string;
  symptoms: string[];
  solution: string;
  fertilizers: string[];
}

const deficiencyData: Record<string, Omit<DeficiencyResult, 'confidence'>> = {
  nitrogen: {
    type: 'nitrogen',
    description: 'Nitrogen deficiency causes yellowing of older leaves starting from the tips.',
    symptoms: [
      'Pale green to yellow leaves',
      'Yellowing starts from older leaves',
      'Stunted plant growth',
      'Reduced leaf size'
    ],
    solution: 'Apply nitrogen-rich fertilizers to restore healthy growth. Split applications work best for sustained nutrition.',
    fertilizers: ['Urea (46-0-0)', 'Ammonium Sulfate', 'Organic Compost', 'Blood Meal']
  },
  phosphorus: {
    type: 'phosphorus',
    description: 'Phosphorus deficiency causes purple or reddish discoloration in leaves.',
    symptoms: [
      'Purple or reddish leaf color',
      'Dark green older leaves',
      'Delayed maturity',
      'Poor root development'
    ],
    solution: 'Apply phosphorus fertilizers, preferably at planting time for better root uptake.',
    fertilizers: ['Bone Meal', 'Rock Phosphate', 'DAP (18-46-0)', 'Superphosphate']
  },
  potassium: {
    type: 'potassium',
    description: 'Potassium deficiency shows as browning and curling of leaf edges.',
    symptoms: [
      'Brown leaf margins',
      'Leaf edge curling',
      'Weak stems',
      'Poor fruit quality'
    ],
    solution: 'Apply potassium-rich fertilizers to strengthen plant structure and improve fruit quality.',
    fertilizers: ['Potash (MOP)', 'Sulfate of Potash', 'Wood Ash', 'Kelp Meal']
  },
  healthy: {
    type: 'healthy',
    description: 'Your plant appears healthy with no visible nutrient deficiencies!',
    symptoms: [
      'Vibrant green color',
      'Strong stem structure',
      'Normal leaf size',
      'Good overall growth'
    ],
    solution: 'Continue your current care routine. Regular monitoring helps catch issues early.',
    fertilizers: ['Balanced NPK (10-10-10)', 'Organic Compost (for maintenance)']
  }
};

export async function analyzeLeafImage(_imageFile: File): Promise<DeficiencyResult> {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
  
  // Random selection for demo (weighted towards deficiencies for demo purposes)
  const types: DeficiencyResult['type'][] = ['nitrogen', 'phosphorus', 'potassium', 'healthy'];
  const weights = [0.3, 0.25, 0.25, 0.2];
  
  const random = Math.random();
  let cumulative = 0;
  let selectedType = types[0];
  
  for (let i = 0; i < types.length; i++) {
    cumulative += weights[i];
    if (random <= cumulative) {
      selectedType = types[i];
      break;
    }
  }
  
  const data = deficiencyData[selectedType];
  const confidence = 75 + Math.random() * 20; // 75-95% confidence
  
  return {
    ...data,
    confidence: Math.round(confidence)
  };
}
