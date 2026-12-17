import DubaiArticle from '@/components/dubai/DubaiArticle';
import { guideMetadata } from '@/lib/dubai-guides';

const PATH = '/dubai/high-risk-pregnancy-management-guide';

export const metadata = guideMetadata(PATH);

export default function Page() {
  return <DubaiArticle path={PATH} />;
}
