import { Suspense } from 'react';

import GlobalLoading from '@/app/loading';
import ShortQuestions from '@/components/modules/questions/short-question/short-questions';

interface PageProps {
    params: Promise<{
        chapterId: string;
    }>;
}

async function ShortChapterContent({ params }: PageProps) {
    const { chapterId } = await params;

    return (
        <ShortQuestions
            courseSlug="hsc-physics-1st-paper"
            chapterId={chapterId}
        />
    );
}

export default function ShortChapterPage({ params }: PageProps) {
    return (
        <Suspense fallback={<GlobalLoading />}>
            <ShortChapterContent params={params} />
        </Suspense>
    );
}
