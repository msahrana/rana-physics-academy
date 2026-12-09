'use client';

import { useMemo } from 'react';

import './short-questions.css';

import {
    useSuspenseGetAllChapters,
    useSuspenseGetAllShortQuestions,
} from '@/hooks';
import ShortQuestionChapterCard from './components/short-question-chapter-card';

type ShortQuestionChaptersProps = {
    courseSlug: string;
};

const ShortQuestionChapters = ({ courseSlug }: ShortQuestionChaptersProps) => {
    const { data: chapterResponse } = useSuspenseGetAllChapters();

    const { data: questionResponse } = useSuspenseGetAllShortQuestions();

    const allChapters = chapterResponse?.data ?? [];
    const questions = questionResponse?.data ?? [];

    // Filter and sort chapters by course
    const chapters = useMemo(() => {
        return allChapters
            .filter((chapter) => chapter.course?.slug === courseSlug)
            .sort((a, b) => a.chapterNo - b.chapterNo);
    }, [allChapters, courseSlug]);

    // Count questions chapter-wise
    const questionCounts = useMemo(() => {
        const counts = new Map<string, number>();

        questions.forEach((question) => {
            counts.set(
                question.chapterId,
                (counts.get(question.chapterId) ?? 0) + 1,
            );
        });

        return counts;
    }, [questions]);

    return (
        <section className="short-question-chapters">
            {/* Header */}
            <div className="short-question-chapters__header">
                <div>
                    <h2>অধ্যায়ভিত্তিক সংক্ষিপ্ত প্রশ্ন</h2>
                    <p>আপনার পছন্দের অধ্যায় নির্বাচন করুন।</p>
                </div>

                <span>মোট {chapters.length} টি অধ্যায়</span>
            </div>

            {/* Chapter Cards */}
            {chapters.length === 0 ? (
                <div className="short-question-chapters__empty">
                    <h3>কোনো অধ্যায় পাওয়া যায়নি।</h3>
                    <p>এই কোর্সে এখনো কোনো অধ্যায় যুক্ত করা হয়নি।</p>
                </div>
            ) : (
                <div className="short-question-chapters__grid">
                    {chapters.map((chapter) => (
                        <ShortQuestionChapterCard
                            key={chapter.id}
                            chapter={chapter}
                            questionCount={questionCounts.get(chapter.id) ?? 0}
                            courseSlug={courseSlug}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default ShortQuestionChapters;
