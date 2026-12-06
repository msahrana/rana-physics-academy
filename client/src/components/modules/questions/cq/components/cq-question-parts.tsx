'use client';

import { useState } from 'react';

import type { CQQuestionPartsProps } from '../types';

import { getPartLabel } from '../utils';

const getContent = (value: unknown): string => {
    if (typeof value === 'string') {
        return value;
    }

    if (typeof value === 'number') {
        return String(value);
    }

    if (
        value &&
        typeof value === 'object' &&
        'content' in value &&
        typeof value.content === 'string'
    ) {
        return value.content;
    }

    return '';
};

const CQQuestionParts = ({ parts }: CQQuestionPartsProps) => {
    const [visibleAnswers, setVisibleAnswers] = useState<
        Record<string, boolean>
    >({});

    const toggleAnswer = (key: string) => {
        setVisibleAnswers((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    if (!parts?.length) return null;

    return (
        <div className="cq-parts">
            {parts.map((part, index) => {
                const key = part.id ?? `${part.type}-${index}`;

                const questionText = getContent(
                    part.question ?? part.questionText,
                );

                const answerText = getContent(
                    part.answer ?? part.answerText,
                );

                const isAnswerVisible = !!visibleAnswers[key];

                return (
                    <div className="cq-part-wrapper" key={key}>
                        <div className="cq-part-row">
                            <div className="cq-part">
                                <span className="cq-part-label">
                                    {getPartLabel(
                                        { label: part.label },
                                        index,
                                    )}
                                </span>

                                <p className="cq-part-text">
                                    {questionText}
                                </p>
                            </div>

                            {answerText && (
                                <button
                                    type="button"
                                    className="cq-answer-toggle"
                                    onClick={() => toggleAnswer(key)}
                                    aria-expanded={isAnswerVisible}
                                >
                                    {isAnswerVisible
                                        ? 'উত্তর লুকান'
                                        : 'উত্তর দেখুন'}
                                </button>
                            )}
                        </div>

                        {answerText && isAnswerVisible && (
                            <div className="cq-part-answer">
                                <strong>উত্তর:</strong>

                                <p>{answerText}</p>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default CQQuestionParts;