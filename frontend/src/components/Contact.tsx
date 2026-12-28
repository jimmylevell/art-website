import { useSettings } from '../hooks';
import { EMERALD } from '../walls';
import Frond from './Frond';
import Page from './Page';

const Contact = () => {
  const { data: settings, failed } = useSettings();
  const { email, phone, address, instagram } = settings ?? {};
  const empty = failed || (settings && !email && !phone && !address && !instagram);

  return (
    <Page title="Contact" wall={EMERALD}>
      <section className="relative flex-1 overflow-hidden">
        <Frond color={EMERALD.paper} className="absolute -bottom-20 -right-8 h-[90%] rotate-12 max-md:hidden" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-4 sm:px-8">
          <h1 className="display text-[clamp(4rem,12vw,10rem)]">Contact</h1>
          <address className="mt-12 space-y-5 text-2xl font-semibold not-italic sm:text-3xl">
            {email && <p><a href={`mailto:${email}`} className="cut-link cut-link-active break-words">{email}</a></p>}
            {phone && <p><a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="cut-link cut-link-active">{phone}</a></p>}
            {instagram && <p><a href={instagram} rel="noreferrer" className="cut-link cut-link-active">Instagram</a></p>}
            {address && <p className="whitespace-pre-line">{address}</p>}
            {empty && <p>The contact details will be here soon.</p>}
          </address>
        </div>
      </section>
    </Page>
  );
};

export default Contact;
