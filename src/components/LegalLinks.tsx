export function LegalLinks({ english = false }: { english?: boolean }) {
  return (
    <nav className="legal-links" aria-label={english ? 'Legal documents' : 'Правовые документы'}>
      <a href="/terms">{english ? 'User Agreement' : 'Пользовательское соглашение'}</a>
      <a href="/privacy">{english ? 'Privacy Policy' : 'Политика конфиденциальности'}</a>
    </nav>
  );
}
