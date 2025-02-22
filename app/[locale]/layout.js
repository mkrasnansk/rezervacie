import { MainLayout } from "@/components/MainLayout";
import { I18nProviderClient } from "@/locales/client";

export default async function layout({ session, params, children }) {
  const { locale } = await params;
  return (
    <I18nProviderClient locale={locale}>
      <MainLayout>{children}</MainLayout>
    </I18nProviderClient>
  );
}
