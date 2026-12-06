import type { ICQQuestionItem, ICQResponsePart } from '@/interface';

export type CQQuestion = ICQQuestionItem;

export type CQPart = ICQResponsePart;

export type CQStimulusProps = {
    stimulus?: unknown;
    photoUrl?: string | null;
    questionNo: number;
};

export type CQQuestionPartsProps = {
    parts: CQPart[];
};

export type CQQuestionCardProps = {
    question: CQQuestion;
    index: number;
};
