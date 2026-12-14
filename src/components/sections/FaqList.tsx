const FaqList = ({ faqs }: { faqs: { question: string; answer: string }[] }) => (
  <div className="faq-list">
    {faqs.map((faq) => (
      <article key={faq.question} className="info-card">
        <h3>{faq.question}</h3>
        <p>{faq.answer}</p>
      </article>
    ))}
  </div>
);

export default FaqList;
