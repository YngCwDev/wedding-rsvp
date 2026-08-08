import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import CoverSection from '@/components/guest/CoverSection'
import StorySection from '@/components/guest/StorySection'
import GallerySection from '@/components/guest/GallerySection'
import EventDetailsSection from '@/components/guest/EventDetailsSection'
import FinalMessageSection from '@/components/guest/FinalMessageSection'
import RsvpForm from '@/components/guest/RsvpForm'

interface PageProps {
  params: Promise<{ code: string }>
}

export default async function InvitePage({ params }: PageProps) {
  const { code } = await params
  const supabase = await createClient()

  // RPC to fetch invite data bypassing RLS since it's a public read
  const { data, error } = await supabase.rpc('get_invite_by_code', { invite_code: code })

  if (error || !data || data.length === 0) {
    notFound()
  }

  const invite = data[0]

  return (
    <main className="w-full max-w-[640px] mx-auto flex flex-col items-center overflow-x-hidden min-h-screen">
      <CoverSection
        bride={invite.bride_name}
        groom={invite.groom_name}
        date={invite.event_date}
        coverPhotoUrl={invite.cover_photo_url}
      />

      <div className="w-full px-6 py-20 md:py-32 space-y-24 md:space-y-40 flex flex-col items-center">
        {invite.story && (
          <StorySection
            story={invite.story}
            coverPhotoUrl={invite.cover_photo_url}
          />
        )}

        {invite.gallery_urls && invite.gallery_urls.length > 0 && (
          <GallerySection photos={invite.gallery_urls} />
        )}

        <EventDetailsSection
          date={invite.event_date}
          location={invite.event_location}
          address={invite.event_address}
          mapUrl={invite.map_url}
        />

        <FinalMessageSection
          template={invite.message_template}
          guestName={invite.guest_name}
          date={invite.event_date}
          location={invite.event_location}
          brideName={invite.bride_name}
          groomName={invite.groom_name}
        />

        <RsvpForm invite={invite} />
      </div>
    </main>
  )
}
