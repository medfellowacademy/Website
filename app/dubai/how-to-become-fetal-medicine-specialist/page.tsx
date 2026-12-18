import DubaiArticle from '@/components/dubai/DubaiArticle';
import { guideMetadata } from '@/lib/dubai-guides';

const PATH = '/dubai/how-to-become-fetal-medicine-specialist';

export const metadata = guideMetadata(PATH);

export default function Page() {
  return <DubaiArticle path={PATH} />;
}
