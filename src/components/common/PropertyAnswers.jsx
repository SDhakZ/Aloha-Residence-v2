// Visible question-and-answer copy drawn from existing property descriptions.
// No commercial FAQ rich-result claims or unverified operating policies.
const questions = {
  residence: [
    { question: "Where is Aloha Residence located?", answer: "Aloha Residence is in Jawalakhel, Lalitpur, Nepal." },
    { question: "What apartment layouts can I explore?", answer: "The floor plans show two-bedroom Type A and Type B apartments, a three-bedroom residence and a four-bedroom penthouse. Contact the team to discuss current availability." },
    { question: "Can I book a serviced stay or rent long term?", answer: "Aloha Residence offers serviced stays and long-term rentals in fully furnished residences. Contact the team with your dates and preferred layout to discuss availability, services and rental terms." },
  ],
  amenities: [
    { question: "What shared amenities are available?", answer: "Aloha Residence has a garden courtyard, a gym and secure on-site parking." },
    { question: "What equipment do the kitchens include?", answer: "The kitchen equipment includes a stove, refrigerator, microwave, toaster, electric hotpot, cookware, cutlery, crockery and glassware." },
    { question: "How can I ask about a residence?", answer: "Use the contact page to send the team your enquiry. You can ask about apartment layouts, amenities and planning a visit." },
  ],
};

export default function PropertyAnswers({ page }) {
  return (
    <section className="site-container section-space property-answers" aria-labelledby={`${page}-questions-title`}>
      <h2 id={`${page}-questions-title`}>Useful questions</h2>
      <div>{questions[page].map(({ question, answer }) => (
        <article key={question}><h3>{question}</h3><p>{answer}</p></article>
      ))}</div>
    </section>
  );
}
