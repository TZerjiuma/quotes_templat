import { DownloadPageContent } from "@/components/section-pages/download-page-content";

export default function CareersPage() {
  return (
    <DownloadPageContent
      androidUrl={process.env.ANDROID_DOWNLOAD_URL}
      iosUrl={process.env.IOS_DOWNLOAD_URL}
      communityUrl={process.env.COMMUNITY_URL}
      developerEmail={process.env.DEVELOPER_EMAIL}
    />
  );
}
