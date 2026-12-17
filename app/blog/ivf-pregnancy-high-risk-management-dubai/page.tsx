import DubaiArticle from '@/components/dubai/DubaiArticle';
import { guideMetadata } from '@/lib/dubai-guides';

const PATH = '/blog/ivf-pregnancy-high-risk-management-dubai';

export const metadata = guideMetadata(PATH);

export default function Page() {
  return <DubaiArticle path={PATH} />;
}
