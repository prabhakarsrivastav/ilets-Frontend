const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
}

// Transform examType to backend format
const normalizeExamType = (examType: string): string => {
    const normalized = examType.toLowerCase().replace(/\s+/g, '-');
    if (normalized === 'general-education') return 'general';
    if (normalized === 'academic') return 'academic';
    return 'general';
};

// Listening content interfaces
interface BackendQuestion {
    questionNumber: number;
    type: string;
    questionText: string;
    options?: string[];
    correctAnswer: string;
    instruction?: string;
}

interface BackendListeningPart {
    partNumber: number;
    questions: BackendQuestion[];
}

interface BackendListeningContent {
    listeningAudioUrl?: string;
    listeningParts: BackendListeningPart[];
    sectionType: string;
    examType: string;
}

// Reading content interfaces
interface BackendReadingPassage {
    passageNumber: number;
    title: string;
    content: string;
    imageUrl?: string;
    questions: BackendQuestion[];
}

interface BackendReadingContent {
    readingPassages: BackendReadingPassage[];
    sectionType: string;
    examType: string;
}

// Writing content interfaces
interface BackendWritingTask {
    taskNumber: number;
    taskType: string;
    title: string;
    prompt: string;
    description?: string;
    imageUrl?: string;
    minWords: number;
    timeAllocation: number;
}

interface BackendWritingContent {
    writingTasks: BackendWritingTask[];
    sectionType: string;
    examType: string;
}

// Frontend format interfaces
export interface FrontendQuestion {
    id: string;
    text: string;
    type: 'text' | 'radio' | 'select' | 'checkbox';
    options?: string[];
    correctAnswer?: string;
    instruction?: string;
    displayNumber?: number;
}

export interface FrontendSection {
    id: number;
    title: string;
    text: string;
    imageUrl?: string;
    questions: FrontendQuestion[];
}

export interface FrontendListeningData {
    title: string;
    audioUrl?: string;
    sections: FrontendSection[];
}

export interface FrontendReadingData {
    title: string;
    sections: FrontendSection[];
}

export interface FrontendWritingTask {
    id: number;
    title: string;
    instruction: string;
    prompt: string;
    minWords: number;
    imageUrl?: string;
    timeAllocation: number; // Time in minutes for this task
}

export interface FrontendWritingData {
    title: string;
    tasks: FrontendWritingTask[];
}

// Transform question type from backend to frontend
const mapQuestionType = (backendType: string): 'text' | 'radio' | 'select' => {
    switch (backendType) {
        case 'mcq':
        case 'true-false-ng':
        case 'true-false':
        case 'yes-no-ng':
        case 'yes-no':
            return 'radio';
        case 'matching':
        case 'matching-sections':
            return 'select';
        case 'fill-blank':
        case 'short-answer':
        case 'summary-completion':
        default:
            return 'text';
    }
};

const getDefaultOptions = (type: string): string[] | undefined => {
    switch (type) {
        case 'true-false-ng':
            return ['TRUE', 'FALSE', 'NOT GIVEN'];
        case 'true-false':
            return ['TRUE', 'FALSE'];
        case 'yes-no-ng':
            return ['YES', 'NO', 'NOT GIVEN'];
        case 'yes-no':
            return ['YES', 'NO'];
        case 'matching':
        case 'matching-sections':
            return ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
        default:
            return undefined;
    }
};

// Transform backend listening to frontend format
const transformListeningContent = (data: BackendListeningContent): FrontendListeningData => {
    let globalQuestionIndex = 0;

    const sections: FrontendSection[] = data.listeningParts.map((part) => {
        const questions: FrontendQuestion[] = part.questions
            .filter(q => q.type !== 'instruction')
            .map((q) => {
                globalQuestionIndex++;
                return {
                    id: `lis_p${part.partNumber}_q${q.questionNumber}`,
                    text: q.questionText,
                    type: mapQuestionType(q.type),
                    options: q.options && q.options.length > 0 ? q.options : getDefaultOptions(q.type),
                    correctAnswer: q.correctAnswer,
                    instruction: q.instruction,
                    displayNumber: globalQuestionIndex
                };
            });

        // Get instruction from first question if exists
        const firstInstruction = part.questions.find(q => q.type === 'instruction' || q.instruction);
        const sectionText = firstInstruction?.instruction || firstInstruction?.questionText || '';

        // Determine number range for title using the questions we just processed
        const startNum = questions.length > 0 ? questions[0].displayNumber : 0;
        const endNum = questions.length > 0 ? questions[questions.length - 1].displayNumber : 0;

        return {
            id: part.partNumber,
            title: `Section ${part.partNumber}: Questions ${startNum}-${endNum}`,
            text: sectionText,
            questions,
        };
    });

    return {
        title: 'IELTS Listening Test',
        audioUrl: data.listeningAudioUrl,
        sections,
    };
};

// Transform backend reading to frontend format
const transformReadingContent = (data: BackendReadingContent): FrontendReadingData => {
    let globalQuestionIndex = 0;

    const sections: FrontendSection[] = data.readingPassages.map((passage) => {
        const questions: FrontendQuestion[] = passage.questions
            .filter(q => q.type !== 'instruction')
            .map((q) => {
                globalQuestionIndex++;
                return {
                    id: `read_p${passage.passageNumber}_q${q.questionNumber}`,
                    text: q.questionText,
                    type: mapQuestionType(q.type),
                    options: q.options && q.options.length > 0 ? q.options : getDefaultOptions(q.type),
                    correctAnswer: q.correctAnswer,
                    instruction: q.instruction,
                    displayNumber: globalQuestionIndex
                };
            });

        return {
            id: passage.passageNumber,
            title: passage.title,
            text: passage.content,
            imageUrl: passage.imageUrl,
            questions,
        };
    });

    return {
        title: `${data.examType === 'academic' ? 'Academic' : 'General Training'} Reading Test`,
        sections,
    };
};

// Transform backend writing to frontend format
const transformWritingContent = (data: BackendWritingContent): FrontendWritingData => {
    const tasks: FrontendWritingTask[] = data.writingTasks.map((task) => ({
        id: task.taskNumber, // Kept as number for existing logic, but key collision unlikely within Writing alone
        title: task.title,
        instruction: task.description || '',
        prompt: task.prompt,
        minWords: task.minWords,
        imageUrl: task.imageUrl,
        timeAllocation: task.timeAllocation || 20, // Default 20 minutes if not set
    }));

    return {
        title: `${data.examType === 'academic' ? 'Academic' : 'General Training'} Writing Test`,
        tasks,
    };
};

// API fetch functions
export const getListeningContent = async (examType: string): Promise<FrontendListeningData> => {
    const normalizedType = normalizeExamType(examType);
    const response = await fetch(`${API_URL}/api/free-assessment-content/active/listening?examType=${normalizedType}`);

    if (!response.ok) {
        throw new Error('Failed to fetch listening content');
    }

    const result: ApiResponse<BackendListeningContent> = await response.json();

    if (!result.success || !result.data) {
        throw new Error(result.message || 'No listening content available');
    }

    return transformListeningContent(result.data);
};

export const getReadingContent = async (examType: string): Promise<FrontendReadingData> => {
    const normalizedType = normalizeExamType(examType);
    const response = await fetch(`${API_URL}/api/free-assessment-content/active/reading?examType=${normalizedType}`);

    if (!response.ok) {
        throw new Error('Failed to fetch reading content');
    }

    const result: ApiResponse<BackendReadingContent> = await response.json();

    if (!result.success || !result.data) {
        throw new Error(result.message || 'No reading content available');
    }

    return transformReadingContent(result.data);
};

export const getWritingContent = async (examType: string): Promise<FrontendWritingData> => {
    const normalizedType = normalizeExamType(examType);
    const response = await fetch(`${API_URL}/api/free-assessment-content/active/writing?examType=${normalizedType}`);

    if (!response.ok) {
        throw new Error('Failed to fetch writing content');
    }

    const result: ApiResponse<BackendWritingContent> = await response.json();

    if (!result.success || !result.data) {
        throw new Error(result.message || 'No writing content available');
    }

    return transformWritingContent(result.data);
};

// Assessment session interfaces
export interface AssessmentSession {
    id: string;  // Backend returns 'id' not '_id'
    personalInfo?: {
        fullName: string;
        email: string;
        phone: string;
    };
    status: 'in-progress' | 'completed';
    progress: {
        currentStep: number;
        completedSections: string[];
        startedAt?: string;
        lastUpdatedAt?: string;
    };
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateAssessmentData {
    fullName: string;
    email: string;
    phone: string;
    examType: string;
}

export interface UpdateProgressData {
    currentStep: number;
    completedSection: 'listening' | 'reading' | 'writing' | 'speaking';
    answers?: Record<string, string> | Record<number, string>;
    booking?: {
        date: string;
        time: string;
        type: string;
    };
}

// Create a new assessment session
export const createAssessmentSession = async (data: CreateAssessmentData): Promise<AssessmentSession> => {
    const response = await fetch(`${API_URL}/api/free-assessments`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            // Backend expects personalInfo object with all these fields
            personalInfo: {
                fullName: data.fullName,
                email: data.email,
                phone: data.phone,
                country: 'Not specified',  // Will be collected later in booking
                age: 'Not specified',
                preferredLanguage: 'English',
                purpose: data.examType,  // Use examType as purpose for now
            }
        }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to create assessment session');
    }

    const result: ApiResponse<AssessmentSession> = await response.json();

    if (!result.success || !result.data) {
        throw new Error(result.message || 'Failed to create assessment session');
    }

    return result.data;
};

// Update assessment progress
export const updateAssessmentProgress = async (
    assessmentId: string,
    progressData: UpdateProgressData
): Promise<AssessmentSession> => {
    const response = await fetch(`${API_URL}/api/free-assessments/${assessmentId}/progress`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(progressData),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to update assessment progress');
    }

    const result: ApiResponse<AssessmentSession> = await response.json();

    if (!result.success || !result.data) {
        throw new Error(result.message || 'Failed to update assessment progress');
    }

    return result.data;
};

// Get assessment by ID
export const getAssessmentById = async (assessmentId: string): Promise<AssessmentSession> => {
    const response = await fetch(`${API_URL}/api/free-assessments/${assessmentId}`);

    if (!response.ok) {
        throw new Error('Failed to fetch assessment');
    }

    const result: ApiResponse<AssessmentSession> = await response.json();

    if (!result.success || !result.data) {
        throw new Error(result.message || 'Assessment not found');
    }

    return result.data;
};
