import { Page, Button, wrap } from '../components/Ui';

export default function NotFound() {
  return (<Page><div className={`${wrap} py-32`}><h1 className="font-display text-5xl">Page not found.</h1><div className="mt-8"><Button href="/">Back home</Button></div></div></Page>);
}
