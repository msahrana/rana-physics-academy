import type { ShortQuestionContent } from './types';

export const extractText = (
    value: ShortQuestionContent | undefined,
): string => {
    if (!value) return '';

    return typeof value.content === 'string' ? value.content.trim() : '';
};

export const getQuestionText = (
    question: ShortQuestionContent | undefined,
    questionText?: string | null,
): string => {
    return questionText?.trim() || extractText(question);
};

export const getAnswerText = (
    answer: ShortQuestionContent | undefined,
    answerText?: string | null,
): string => {
    return answerText?.trim() || extractText(answer);
};

export const getExplanationText = (
    explanation: ShortQuestionContent | undefined,
    explanationText?: string | null,
): string => {
    return explanationText?.trim() || extractText(explanation);
};

export const getDifficultyLabel = (difficulty?: string | null): string => {
    const labels: Record<string, string> = {
        EASY: 'সহজ',
        MEDIUM: 'মধ্যম',
        HARD: 'কঠিন',
    };

    if (!difficulty) return '';

    return labels[difficulty] ?? difficulty;
};
