import { SHELL } from './shell';
import Boot from './Boot';

export default function Page() {
  return (
    <>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: SHELL }} />
      <Boot />
    </>
  );
}
