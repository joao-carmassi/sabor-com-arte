import { Carousel, CarouselContent, CarouselItem } from '../ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { getIcone } from '@/utils/icones';

// Items come from src/conteudo/inicio/destaques.json.
interface Item {
  icone: string;
  titulo?: string;
  descricao?: string;
}

const HomeTrustStrip = ({ itens }: { itens: Item[] }) => {
  const ITEMS = itens.map((item) => {
    const Icone = getIcone(item.icone);
    return {
      icon: <Icone className='size-5' />,
      title: item.titulo,
      description: item.descricao,
    };
  });

  return (
    <section className='border-y py-6 dark bg-card text-card-foreground'>
      <div className='container'>
        <div className='hidden md:grid grid-cols-2 gap-6 lg:grid-cols-4'>
          {ITEMS.map((item, index) => (
            <div key={index} className='flex items-center gap-3'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary'>
                {item.icon}
              </div>
              <div>
                <p className='leading-tight font-medium'>{item.title}</p>
                {item.description && (
                  <p className='text-sm text-muted-foreground'>
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
        <Carousel
          opts={{
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className='md:hidden'
        >
          <CarouselContent>
            {ITEMS.map((item, index) => (
              <CarouselItem
                key={index}
                className='flex items-center justify-center gap-3'
              >
                <div className='flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary'>
                  {item.icon}
                </div>
                <div>
                  <p className='leading-tight font-medium'>{item.title}</p>
                  {item.description && (
                    <p className='text-sm text-muted-foreground'>
                      {item.description}
                    </p>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export { HomeTrustStrip };
