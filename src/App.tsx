import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './components/Accordion';

export function App() {
  return (
    <main style={{ maxWidth: 640, margin: '40px auto', padding: 16 }}>
      <h1>FAQ</h1>

      <Accordion type="single" collapsible defaultValue="shipping">
        <AccordionItem value="shipping">
          <AccordionTrigger>How long does shipping take?</AccordionTrigger>
          <AccordionContent>
            Standard shipping takes 3–5 business days within the US.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="returns">
          <AccordionTrigger>What is your return policy?</AccordionTrigger>
          <AccordionContent>
            You can return any item within 30 days for a full refund.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="warranty" disabled>
          <AccordionTrigger>Do you offer extended warranties?</AccordionTrigger>
          <AccordionContent>
            Extended warranty information is currently being updated.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="support">
          <AccordionTrigger>How do I contact support?</AccordionTrigger>
          <AccordionContent>
            Email support@example.com or call 1-800-555-0100.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </main>
  );
}
