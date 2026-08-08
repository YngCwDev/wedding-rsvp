import CoverSection from '@/components/guest/CoverSection'
import StorySection from '@/components/guest/StorySection'
import GallerySection from '@/components/guest/GallerySection'
import EventDetailsSection from '@/components/guest/EventDetailsSection'
import FinalMessageSection from '@/components/guest/FinalMessageSection'
import RsvpForm from '@/components/guest/RsvpForm'

export default function PreviewPage() {
  const dummyInvite = {
    id: 'dummy-id',
    code: 'PREVIEW',
    guest_name: 'Convidado de Teste',
    status: 'pendente' as const,
    type: 'liberal' as const,
    max_guests: null,
    bride_name: 'Elias',
    groom_name: 'Judite',
    event_date: '2025-10-15T16:30:00.000Z',
    event_location: 'Quinta das Palmeiras',
    event_address: 'Estrada do Sol Nascente, 1234 - Vale dos Vinhedos, RS',
    map_url: 'https://maps.google.com',
    story: 'Tudo começou em uma tarde chuvosa de outono, onde o acaso nos colocou no mesmo café, no mesmo instante. Entre olhares trocados sobre livros abertos e xícaras fumegantes, o mundo ao redor pareceu desacelerar.\n\nO que se seguiu foram anos de cumplicidade, risos compartilhados e o crescimento de um amor que se tornou nosso porto seguro. Agora, estamos prontos para escrever o próximo capítulo, juntos, e queremos que você faça parte deste momento.',
    cover_photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop',
    gallery_urls: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop',
    ],
    message_template: 'Cada momento que compartilhamos nos trouxe até aqui. A presença de vocês neste dia não é apenas um detalhe, é a essência do que torna esta celebração completa. Mal podemos esperar para criar novas memórias juntos, envoltos em amor e alegria.',
  }

  return (
    <main className="w-full max-w-[640px] mx-auto flex flex-col items-center overflow-x-hidden min-h-screen">
      <CoverSection
        bride={dummyInvite.bride_name}
        groom={dummyInvite.groom_name}
        date={dummyInvite.event_date}
        coverPhotoUrl={dummyInvite.cover_photo_url}
      />

      <div className="w-full px-6 py-20 md:py-32 space-y-24 md:space-y-40 flex flex-col items-center">
        <StorySection
          story={dummyInvite.story}
          coverPhotoUrl={dummyInvite.cover_photo_url}
        />

        <GallerySection photos={dummyInvite.gallery_urls} />

        <EventDetailsSection
          date={dummyInvite.event_date}
          location={dummyInvite.event_location}
          address={dummyInvite.event_address}
          mapUrl={dummyInvite.map_url}
        />

        <FinalMessageSection
          template={dummyInvite.message_template}
          guestName={dummyInvite.guest_name}
          date={dummyInvite.event_date}
          location={dummyInvite.event_location}
          brideName={dummyInvite.bride_name}
          groomName={dummyInvite.groom_name}
        />

        {/* Note: RSVP submission won't work in preview since invite_id is fake, 
            but it renders visually perfectly */}
        <RsvpForm invite={dummyInvite} />
      </div>
    </main>
  )
}
