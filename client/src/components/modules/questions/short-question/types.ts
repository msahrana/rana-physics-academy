export type ShortQuestionContent = {
    type?: string;
    content?: string | null;
    language?: string;
} | null;

export type ShortQuestionChapter = {
    id: string;
    chapterNo: number;
    title: string;
    course?: {
        id: string;
        title: string;
        slug: string;
    };
};

export type ShortQuestionCreator = {
    id: string;
    name?: string;
} | null;

export type ShortQuestionMeta = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type ShortQuestionResponse = {
    success: boolean;
    statusCode: number;
    message: string;
    data: ShortQuestion[];
    meta: ShortQuestionMeta;
};

export interface IChapter {
    id: string;
    title: string;
    slug: string;
    chapterNo: number;
    courseId: string;

    course?: {
        id: string;
        title: string;
        slug: string;
    };
}

export type ShortQuestion = {
    id: string;
    chapterId: string;

    question: ShortQuestionContent;
    questionText?: string | null;

    answer?: ShortQuestionContent;
    answerText?: string | null;

    explanation?: ShortQuestionContent;
    explanationText?: string | null;

    difficulty?: string;
    status?: string;

    isPremium: boolean;
    sortOrder: number;
    photoUrl?: string | null;

    chapter?: ShortQuestionChapter;
    createdBy?: ShortQuestionCreator;
};
