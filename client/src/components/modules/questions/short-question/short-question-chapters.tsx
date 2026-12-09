
'use client';

import {
    useSuspenseGetAllChapters,
    useSuspenseGetAllShortQuestions,
} from '@/hooks';

import ShortQuestionChapterCard from './components/short-question-chapter-card';

type ShortQuestionChaptersProps = {
    courseSlug: string;
};

const COURSE_SLUG_MAP: Record<string, string> = {
    'secondary-physics': 'ssc-physics',
    'higher-secondary-physics-1st-paper': 'hsc-physics-1st-paper',
    'higher-secondary-physics-2nd-paper': 'hsc-physics-2nd-paper',
};

export function ShortQuestionChapters({
    courseSlug,
}: ShortQuestionChaptersProps) {
    const { data: chapterResponse } = useSuspenseGetAllChapters();

    const { data: shortQuestionResponse } =
        useSuspenseGetAllShortQuestions();

    const chapters = chapterResponse?.data ?? [];
    const questions = shortQuestionResponse?.data ?? [];

    // Frontend slug থেকে Database slug নির্ধারণ
    const databaseCourseSlug = COURSE_SLUG_MAP[courseSlug];

    // নির্দিষ্ট Course-এর Chapter filter
    const filteredChapters = chapters
        .filter(
            (chapter) => chapter.course?.slug === databaseCourseSlug,
        )
        .sort((a, b) => a.chapterNo - b.chapterNo);

    return (
        <section className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold">
                    সংক্ষিপ্ত প্রশ্ন (Short Questions)
                </h1>

                <p className="text-muted-foreground">
                    আপনার পছন্দের অধ্যায় নির্বাচন করুন এবং সকল
                    সংক্ষিপ্ত প্রশ্ন অনুশীলন করুন।
                </p>
            </div>

            {/* Chapter Cards */}
            {filteredChapters.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredChapters.map((chapter) => {
                        const questionCount = questions.filter(
                            (question) =>
                                question.chapterId === chapter.id,
                        ).length;

                        return (
                            <ShortQuestionChapterCard
                                key={chapter.id}
                                chapterId={chapter.id}
                                title={chapter.title}
                                questionCount={questionCount}
                                courseSlug={courseSlug}
                            />
                        );
                    })}
                </div>
            ) : (
                <p className="py-10 text-center text-muted-foreground">
                    {databaseCourseSlug
                        ? 'এই কোর্সের জন্য কোনো অধ্যায় পাওয়া যায়নি।'
                        : 'এই কোর্সের Slug configuration পাওয়া যায়নি।'}
                </p>
            )}
        </section>
    );
}

export default ShortQuestionChapters;
