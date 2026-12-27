export const PageTop = ({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) => (
  <section className="bg-utu">
    <div className="wrap pt-8 pb-14 md:pt-12 md:pb-20">
      <h1 className="h1 max-w-[18ch]">{title}</h1>
      {text && <p className="lead mt-6 max-w-[52ch]">{text}</p>}
      {children}
    </div>
  </section>
);
