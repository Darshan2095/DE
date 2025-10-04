import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

interface FAQPageProps {
  onNavigate: (page: 'home' | 'room-detail' | 'faq' | 'explore' | 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => void;
}

export function FAQPage({ onNavigate }: FAQPageProps) {
  const faqData = [
    {
      id: "booking",
      category: "Booking & Reservations",
      questions: [
        {
          question: "How do I book a PG room?",
          answer: "You can browse available rooms on our website, view detailed information, and contact us directly through the inquiry form on each room's detail page. We'll get back to you within 24 hours to confirm availability and arrange a visit."
        },
        {
          question: "What documents are required for booking?",
          answer: "You'll need a valid photo ID (Aadhar card, passport, or driver's license), passport-size photographs, and proof of employment or college admission. Some properties may require additional documentation."
        },
        {
          question: "Is there an advance deposit required?",
          answer: "Yes, most PG accommodations require a security deposit (usually 1-2 months' rent) and the first month's rent in advance. The security deposit is refundable when you move out, subject to property conditions."
        },
        {
          question: "Can I visit the room before booking?",
          answer: "Absolutely! We encourage all potential tenants to visit and inspect the room before making any commitment. Contact us to schedule a convenient viewing time."
        }
      ]
    },
    {
      id: "amenities",
      category: "Amenities & Facilities",
      questions: [
        {
          question: "What amenities are typically included?",
          answer: "Most PG accommodations include furnished rooms, meals (breakfast and dinner), Wi-Fi, laundry facilities, housekeeping, and 24/7 security. Specific amenities vary by property and are listed on each room's detail page."
        },
        {
          question: "Are meals provided?",
          answer: "Yes, most PG accommodations provide home-cooked meals including breakfast and dinner. Some also offer lunch. Meal timings and menu details are provided during the booking process."
        },
        {
          question: "Is Wi-Fi available?",
          answer: "Yes, high-speed Wi-Fi is available in most PG accommodations. Internet connectivity details and speed information are mentioned in the room specifications."
        },
        {
          question: "What about laundry facilities?",
          answer: "Laundry facilities are typically included. Some PGs have in-house washing machines, while others may have tie-ups with local laundry services."
        }
      ]
    },
    {
      id: "policies",
      category: "Policies & Rules",
      questions: [
        {
          question: "What are the visiting hours for guests?",
          answer: "Guest visiting hours vary by property but typically allow visitors between 10 AM to 8 PM. Some PGs may have restrictions on opposite gender visitors. Specific policies will be shared during booking."
        },
        {
          question: "Is smoking/drinking allowed?",
          answer: "Most PG accommodations have strict no-smoking and no-alcohol policies. Violation of these rules may result in immediate termination of accommodation."
        },
        {
          question: "What is the notice period for moving out?",
          answer: "Standard notice period is 30 days. However, this may vary by property. Early termination may result in forfeiture of security deposit or additional charges."
        },
        {
          question: "Are there any curfew timings?",
          answer: "Some PG accommodations may have curfew timings for security reasons, typically between 10 PM to 6 AM. Specific timings vary by location and property policies."
        }
      ]
    },
    {
      id: "pricing",
      category: "Pricing & Payments",
      questions: [
        {
          question: "What is included in the monthly rent?",
          answer: "Monthly rent typically includes accommodation, meals, utilities (electricity, water), Wi-Fi, housekeeping, and security. Any additional charges will be clearly mentioned in the agreement."
        },
        {
          question: "Are there any hidden charges?",
          answer: "No, we believe in transparent pricing. All charges including rent, security deposit, and any additional fees are clearly mentioned upfront. There are no hidden costs."
        },
        {
          question: "What payment methods are accepted?",
          answer: "We accept various payment methods including bank transfers, online payments, cash, and cheques. Specific payment options will be discussed during the booking process."
        },
        {
          question: "When is rent due each month?",
          answer: "Rent is typically due on the 1st of each month or on the date you moved in. Late payment may attract penalty charges as per the agreement terms."
        }
      ]
    },
    {
      id: "location",
      category: "Location & Transport",
      questions: [
        {
          question: "How do I choose the right location?",
          answer: "Consider proximity to your workplace/college, public transport connectivity, local amenities like markets and hospitals, and the neighborhood's safety. Our team can help you choose based on your requirements."
        },
        {
          question: "Is public transport easily accessible?",
          answer: "Most of our PG locations are strategically located near metro stations, bus stops, or major transport hubs. Transport connectivity information is provided for each property."
        },
        {
          question: "What about parking facilities?",
          answer: "Parking availability varies by property. Some PGs offer dedicated parking spaces for bikes/cars, while others may have street parking. Check the amenities list for specific parking information."
        }
      ]
    },
    {
      id: "support",
      category: "Support & Maintenance",
      questions: [
        {
          question: "Who do I contact for maintenance issues?",
          answer: "Each PG has a dedicated caretaker or property manager for maintenance issues. Contact details will be provided during check-in. For urgent issues, 24/7 support numbers are available."
        },
        {
          question: "What if I have issues with roommates?",
          answer: "Our property managers are trained to handle roommate conflicts. Contact the property manager immediately if you face any issues. We strive to maintain a harmonious living environment for all residents."
        },
        {
          question: "How quickly are maintenance requests resolved?",
          answer: "Routine maintenance requests are typically resolved within 24-48 hours. Emergency issues like electrical or plumbing problems are addressed immediately."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-semibold mb-4">Frequently Asked Questions</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our PG accommodation services. 
            Can't find what you're looking for? Feel free to contact us directly.
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="max-w-4xl mx-auto space-y-8">
          {faqData.map((category) => (
            <div key={category.id} className="space-y-4">
              <h2 className="text-xl font-medium text-primary mb-4">
                {category.category}
              </h2>
              
              <Accordion type="single" collapsible className="space-y-2">
                {category.questions.map((faq, index) => (
                  <AccordionItem 
                    key={`${category.id}-${index}`} 
                    value={`${category.id}-${index}`}
                    className="border rounded-lg px-4"
                  >
                    <AccordionTrigger className="text-left hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="max-w-2xl mx-auto mt-16 text-center p-8 bg-muted/50 rounded-lg">
          <h2 className="text-xl font-medium mb-4">Still have questions?</h2>
          <p className="text-muted-foreground mb-6">
            Our team is here to help you find the perfect PG accommodation. 
            Get in touch with us for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onNavigate('home')}
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Browse Rooms
            </button>
            <button className="inline-flex items-center justify-center rounded-md border border-input px-6 py-2 hover:bg-accent hover:text-accent-foreground transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}