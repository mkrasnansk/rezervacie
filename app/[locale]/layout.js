import { MainLayout } from "@/components/MainLayout";
import { I18nProviderClient } from "@/locales/client";

export default function layout({ session, params: { locale }, children }) {
  return (
    <I18nProviderClient locale={locale}>
      <MainLayout>{children}</MainLayout>
    </I18nProviderClient>
  );
}
