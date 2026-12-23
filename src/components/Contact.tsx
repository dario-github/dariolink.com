import type { Locale } from "@/i18n/config";
import { CV, EMAIL, GITHUB, LINKEDIN } from "@/data/cv";

export default function Contact({ locale }: { locale: Locale }) {
  const cv = CV[locale];
  const t = cv.labels;
  return (
    <dl>
      <dt>{t.education}</dt><dd>{cv.education}</dd>
      <dt>{t.email}</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
      <dt>GitHub</dt><dd><a href={GITHUB}>github.com/dario-github</a></dd>
      <dt>LinkedIn</dt><dd><a href={LINKEDIN}>linkedin.com/in/dongcheng-dario-z-033637a0</a></dd>
    </dl>
  );
}
