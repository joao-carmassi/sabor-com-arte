import type { ReactNode } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// Questions come from src/conteudo/inicio/perguntas-frequentes.json; the title is passed as children.
const HomeFaq = ({
  perguntas,
  children,
}: {
  perguntas: { pergunta: string; resposta: string }[];
  children?: ReactNode;
}) => {
  return (
    <section className='py-12 md:py-24'>
      <div className='container'>
        {children}
        <Accordion type='single'>
          {perguntas.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className='mb-2 rounded-md border-b-0 bg-muted px-5 py-2 md:mb-4'
            >
              <AccordionTrigger className='text-left text-lg font-semibold'>
                {faq.pergunta}
              </AccordionTrigger>
              <AccordionContent>{faq.resposta}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export { HomeFaq };
