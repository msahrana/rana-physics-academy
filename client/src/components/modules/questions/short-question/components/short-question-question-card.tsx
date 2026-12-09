'use client';

import Image from 'next/image';

import type { ShortQuestion } from '../types';

import { getQuestionText, getAnswerText } from '../utils';

type ShortQuestionCardProps = {
    question: ShortQuestion;
    index: number;
};

const ShortQuestionCard = ({ question, index }: ShortQuestionCardProps) => {
    const questionText = getQuestionText(
        question.question,
        question.questionText,
    );

    const answerText = getAnswerText(question.answer, question.answerText);

    return (
        <article className="short-question-card pt-2 pl-1">
            <div className="short-question-card__header flex font-bold">
                <span className="short-question-card__number pr-1">
                    {index + 1}. প্রশ্ন:
                </span>

                <div className="short-question-card__content">
                    <div className="short-question-card__meta">
                        {question.isPremium && (
                            <span className="short-question-card__premium">
                                Premium
                            </span>
                        )}
                    </div>

                    <div className="short-question-card__question">
                        {questionText || 'প্রশ্ন পাওয়া যায়নি।'}
                    </div>
                </div>
            </div>

            {/* Question Image */}
            {question.photoUrl && (
                <div className="relative mt-4 w-full max-w-md overflow-hidden rounded-lg">
                    <Image
                        src={question.photoUrl}
                        alt={`প্রশ্ন ${index + 1} এর ছবি`}
                        width={600}
                        height={400}
                        className="h-auto max-h-80 w-auto object-contain"
                        unoptimized
                    />
                </div>
            )}

            {/* Answer */}
            {answerText && (
                <div className="short-question-card__answer flex">
                    <strong>উত্তর:</strong>
                    <p className="pl-1">{answerText}</p>
                </div>
            )}
        </article>
    );
};

export default ShortQuestionCard;
