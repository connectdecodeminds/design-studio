export interface TraitScore {
    traitId: string;
    traitName: string;
    score: number;
    maxScore: number;
    percentile?: number;
}

export interface AssessmentResponse {
    id: string; // uuid
    clientId: string;
    assessmentId: string;
    answers: Record<string, any>; // questionId -> answer value
    rawScore: number;
    traitScores: TraitScore[];
    completedAt: string;
}

export interface ClientProfile {
    id: string;
    name: string;
    age: number;
    grade?: string;
    tags: string[];
    riskScore: number; // 0-100
    careerAlignmentScore: number; // 0-100
    emotionalStabilityIndex: number; // 0-100
    assessmentHistory: AssessmentResponse[];
}

export interface ServiceReport {
    id: string;
    clientId: string;
    assessmentId: string;
    type: 'auto' | 'combined';
    aiSummary: string;
    counselorNotes?: string;
    traitAnalysis: TraitScore[];
    status: 'draft' | 'reviewed' | 'final';
    generatedAt: string;
}

export interface CombinedReport {
    id: string;
    clientId: string;
    sourceReportIds: string[];
    executiveSummary: string;
    strengthMatrix: string[]; // key strength points
    riskIndicators: {
        indicator: string;
        severity: 'low' | 'medium' | 'high' | 'critical';
        description: string;
    }[];
    careerSuggestions: {
        career: string;
        fitScore: number;
        reasoning: string;
    }[];
    status: 'draft' | 'final';
}

export interface CareerMatch {
    careerName: string;
    fitScore: number;
    requiredTraits: string[]; // traits that flagged this match
    growthProjection: 'stable' | 'growing' | 'rapid';
}
