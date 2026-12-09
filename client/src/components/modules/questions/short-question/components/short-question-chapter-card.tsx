import Link from 'next/link';

import { BookOpen, ArrowRight } from 'lucide-react';

type ShortQuestionChapterCardProps = {
    chapterId: string;
    title: string;
    questionCount: number;
    courseSlug: string;
};

const ShortQuestionChapterCard = ({
    chapterId,
    title,
    questionCount,
    courseSlug,
}: ShortQuestionChapterCardProps) => {
    return (
        <div className="rounded-xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex items-center justify-between">
                <span className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <BookOpen size={24} />
                </span>

                <span className="text-sm text-gray-500">
                    {questionCount} টি প্রশ্ন
                </span>
            </div>

            <h3 className="mb-4 text-lg font-semibold text-gray-800">
                {title}
            </h3>

            <Link
                href={`/courses/${courseSlug}/short-questions/${chapterId}`}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
                সকল প্রশ্ন দেখুন
                <ArrowRight size={16} />
            </Link>
        </div>
    );
};

export default ShortQuestionChapterCard;
