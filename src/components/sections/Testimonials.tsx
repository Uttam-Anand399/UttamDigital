import { Star } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function Testimonials() {
  return (
    <section className="section-padding bg-navy-50/40">
      <div className="container-px">
        <SectionHeading
          eyebrow="Client Stories"
          title="What Our Clients Say"
          subtitle="Genuine feedback from businesses we have worked with."
        />

        <div className="mx-auto mt-12 max-w-2xl text-center">
          <div className="card-premium p-12">
            <div className="mb-4 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="h-6 w-6 text-navy-200"
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <p className="text-xl font-semibold text-navy-900">
              Client stories coming soon.
            </p>
            <p className="mt-3 text-[15px] text-navy-600">
              We believe in honest representation. As we work with more businesses in
              Bettiah and across India, genuine client testimonials will be shared here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
