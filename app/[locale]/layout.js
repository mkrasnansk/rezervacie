"use client";
import { MainLayout } from "@/components/MainLayout";
import { I18nProviderClient } from "@/locales/client";
import { use } from "react";

export default function layout({ session, params: paramsPromise, children }) {
  const params = use(paramsPromise);
  const { locale } = params;
  return (
    <I18nProviderClient locale={locale}>
      <MainLayout>{children}</MainLayout>
    </I18nProviderClient>
  );
}
