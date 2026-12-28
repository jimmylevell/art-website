import type { ReactNode } from 'react';
import Frond from './Frond';
import Page from './Page';

interface NoticeProps {
  children: ReactNode;
  loading?: boolean;
}

/** Full page message for loading, empty and error states. */
const Notice = ({ children, loading = false }: NoticeProps) => (
  <Page>
    <div role="status" className="m-auto flex flex-col items-center gap-6 px-5 pb-24 text-center">
      <div className={`h-40 w-28 bg-[#ffc533] p-3 ${loading ? 'sway' : '-rotate-3'}`}>
        <Frond color="#2438c9" className="h-full w-full" />
      </div>
      <div className="max-w-md text-xl font-semibold">{children}</div>
    </div>
  </Page>
);

export default Notice;
