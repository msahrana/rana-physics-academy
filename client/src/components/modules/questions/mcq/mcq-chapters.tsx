'use client';

import {
    useSuspenseGetAllChapters,
    useSuspenseGetAllMCQQuestions,
} from '@/hooks';

import MCQChapterCard from './components/mcq-chapter-card';

type MCQChaptersProps = {
    courseSlug: string;
};

const COURSE_SLUG_MAP: Record<string, string> = {
    'secondary-physics': 'ssc-physics',
    'higher-secondary-physics-1st-paper': 'hsc-physics-1st-paper',
    'higher-secondary-physics-2nd-paper': 'hsc-physics-2nd-paper',
};

export function MCQChapters({ courseSlug }: MCQChaptersProps) {
    const { data: chapterResponse } = useSuspenseGetAllChapters();

    const { data: mcqResponse } = useSuspenseGetAllMCQQuestions({
        page: 1,
        limit: 1000,
        status: 'PUBLISHED',
    });

    const chapters = chapterResponse?.data ?? [];
    const questions = mcqResponse?.data?.data ?? [];

    // Frontend slug থেকে Database slug নির্ধারণ
    const databaseCourseSlug = COURSE_SLUG_MAP[courseSlug];

    // Debug
    console.log('Received Course Slug:', courseSlug);
    console.log('Database Course Slug:', databaseCourseSlug);
    console.log('Available Slugs:', Object.keys(COURSE_SLUG_MAP));

    // নির্দিষ্ট Course-এর Chapter filter
    const filteredChapters = databaseCourseSlug
        ? chapters.filter(
              (chapter) => chapter.course?.slug === databaseCourseSlug,
          )
        : [];

    return (
        <section className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold">MCQ প্রশ্ন অনুশীলন</h1>

                <p className="text-muted-foreground">
                    আপনার পছন্দের অধ্যায় নির্বাচন করুন এবং সকল MCQ প্রশ্ন
                    অনুশীলন করুন।
                </p>
            </div>

            {/* Chapter Cards */}
            {filteredChapters.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredChapters.map((chapter) => {
                        const questionCount = questions.filter(
                            (question) => question.chapterId === chapter.id,
                        ).length;

                        return (
                            <MCQChapterCard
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

export default MCQChapters;
