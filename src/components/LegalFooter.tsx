export function LegalFooter({ english = false }: { english?: boolean }) {
  return (
    <div className="legal-footer">
      <div className="legal-company" lang="ru">
        <strong>ООО «SARMETIS»</strong>
        <span>ИНН 313445181</span>
        <address>
          Республика Узбекистан, город Ташкент, Янгихаётский район, м-в Бинокор, улица Шоликор Шох,
          2-й переулок, дом 8
        </address>
      </div>
      <nav
        className="legal-links"
        aria-label={english ? 'Documents and contacts' : 'Документы и контакты'}
      >
        <a href="/terms">{english ? 'User Agreement' : 'Пользовательское соглашение'}</a>
        <a href="/privacy">{english ? 'Privacy Policy' : 'Политика конфиденциальности'}</a>
        <a href="mailto:support@fapixracing.com">support@fapixracing.com</a>
      </nav>
    </div>
  );
}
