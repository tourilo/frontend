// src/app/questionnaires/plans/page.tsx  (Server Component)
import HeaderPlans from "@/components/questionnaires/plans/HeaderPlans";
import ShowPlans from "@/components/questionnaires/plans/ShowPlans";
import { getPageSectionsSSR } from "@/api/pageSection/pageSectionService";
import type { GetPageSectionsResponse, PageSection } from "@/types/types";

export default async function PlansPage() {
    let sections: Record<string, unknown> = {};
    try {
        const res: GetPageSectionsResponse = await getPageSectionsSSR({
            title: "questionnaires",
            page: 1,
            page_size: 1,
        });
        const item: PageSection | undefined = res.content?.[0];
        sections = (item?.sections ?? {}) as Record<string, unknown>;
    } catch {}

    return (
        <main dir="rtl">
            <HeaderPlans data={sections?.plans} />
            <ShowPlans data={sections?.loading}/>
        </main>
    );
}
