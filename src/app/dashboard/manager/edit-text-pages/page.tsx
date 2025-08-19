"use client";

import { useMemo, useState } from "react";
import { Button, Card, Col, Empty, Input, Row, Skeleton, Tabs, Typography } from "antd";
import { usePageSections, useUpdatePageSection } from "@/hooks/pageSection/usePageSection";
import type { GetPageSectionsResponse, PageSection } from "@/types/types";
import { toastError, toastSuccess } from "@/utils/toast";

const { Text, Title } = Typography;
const { TextArea } = Input;

type SectionGroups = Record<string, Record<string, string>>;

/** تبدیل شکل دریافتی sections (unknown) به آبجکت دو-سطحی {group: {key: string}} فقط رشته‌ای */
function normalizeSections(raw: PageSection["sections"]): SectionGroups {
    const out: SectionGroups = {};
    if (!raw || typeof raw !== "object") return out;

    for (const [group, val] of Object.entries(raw)) {
        if (val && typeof val === "object" && !Array.isArray(val)) {
            const g: Record<string, string> = {};
            for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
                if (v == null) g[k] = "";
                else if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
                    g[k] = String(v);
                } else {
                    // اگر آبجکت/آرایه بود، JSON string کنیم تا قابل ویرایش باشد
                    try {
                        g[k] = JSON.stringify(v, null, 2);
                    } catch {
                        g[k] = String(v as unknown);
                    }
                }
            }
            out[group] = g;
        } else {
            // اگر به اشتباه value سطح اول رشته‌ای بود، تبدیلش به یک گروه تک‌فیلد
            out[group] = { value: String(val ?? "") };
        }
    }
    return out;
}

function denormalizeSections(groups: SectionGroups): Record<string, unknown> {
    const out: Record<string, unknown> = {};
    for (const [group, fields] of Object.entries(groups)) {
        const g: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(fields)) {
            const trimmed = (v ?? "").trim();
            if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
                try {
                    g[k] = JSON.parse(trimmed);
                } catch {
                    g[k] = v;
                }
            } else {
                g[k] = v;
            }
        }
        out[group] = g;
    }
    return out;
}

function SectionEditor({
                           section,
                       }: {
    section: PageSection;
}) {
    const [local, setLocal] = useState<SectionGroups>(() => normalizeSections(section.sections));
    const updateMut = useUpdatePageSection(section.id);
    const [savingGroup, setSavingGroup] = useState<string | null>(null);

    const groups = useMemo(() => Object.keys(local), [local]);

    const handleChange = (group: string, key: string, value: string) => {
        setLocal((prev) => ({
            ...prev,
            [group]: {
                ...prev[group],
                [key]: value,
            },
        }));
    };

    const saveGroup = async (group: string) => {
        try {
            setSavingGroup(group);
            // کل sections را می‌فرستیم تا تغییرات سایر گروه‌ها هم حفظ شود
            await updateMut.mutateAsync({
                title: section.title,
                sections: denormalizeSections(local),
            });
            toastSuccess("تغییرات ذخیره شد");
        } catch {
            toastError("ذخیره با خطا مواجه شد");
        } finally {
            setSavingGroup(null);
        }
    };

    return (
        <div className="space-y-6">
            {groups.length === 0 ? (
                <Empty description="سکشن قابل ویرایشی یافت نشد" />
            ) : (
                groups.map((group) => {
                    const fields = Object.entries(local[group] ?? {});
                    return (
                        <Card
                            key={group}
                            title={<span className="font-bold">{group}</span>}
                            className="rounded-2xl border-gray-200 shadow-sm"
                            extra={
                                <Button
                                    type="primary"
                                    onClick={() => saveGroup(group)}
                                    loading={savingGroup === group}
                                >
                                    ثبت این سکشن
                                </Button>
                            }
                        >
                            <Row gutter={[16, 16]}>
                                {fields.map(([key, val]) => {
                                    const isLong = (val ?? "").length > 80 || (val ?? "").includes("\n");
                                    return (
                                        <Col xs={24} md={12} key={`${group}:${key}`}>
                                            <div className="space-y-2">
                                                <Text className="font-bold">{key}</Text>
                                                {isLong ? (
                                                    <TextArea
                                                        value={val}
                                                        onChange={(e) => handleChange(group, key, e.target.value)}
                                                        autoSize={{ minRows: 3, maxRows: 10 }}
                                                    />
                                                ) : (
                                                    <Input
                                                        value={val}
                                                        onChange={(e) => handleChange(group, key, e.target.value)}
                                                    />
                                                )}
                                            </div>
                                        </Col>
                                    );
                                })}
                            </Row>
                        </Card>
                    );
                })
            )}
        </div>
    );
}

export default function EditTextPages() {
    // همه page-sections
    const { data, isLoading } = usePageSections({ page: 1, page_size: 100 });

    if (isLoading) {
        return (
            <section className="space-y-6">
                <Title level={4}>ویرایش متن صفحات</Title>
                <Skeleton active paragraph={{ rows: 4 }} />
                <Skeleton active paragraph={{ rows: 8 }} />
            </section>
        );
    }

    const resp: GetPageSectionsResponse | undefined = data;
    const list: PageSection[] = resp?.content ?? [];

    if (!list.length) {
        return (
            <section className="space-y-6">
                <Title level={4}>ویرایش متن صفحات</Title>
                <Empty description="موردی برای نمایش وجود ندارد" />
            </section>
        );
    }

    const items = list.map((sec) => ({
        key: sec.id,
        label: sec.title,
        children: <SectionEditor section={sec} />,
    }));

    return (
        <section className="space-y-6" dir="rtl">
            <Title level={4}>ویرایش متن صفحات</Title>
            <Tabs
                items={items}
                tabPosition="top"
                className="p-4 centered-tabs"
            />
            <Text type="secondary" className="block">
                نکته: در هر تب، داخل هر سکشن یک دکمه «ثبت این سکشن» وجود دارد که تغییرات همان تب را با
                شناسهٔ مربوطه ذخیره می‌کند.
            </Text>
        </section>
    );
}
