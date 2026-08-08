const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

async function seed() {
  console.log('🌱 Starting Supabase seed process...')

  // 1. Create a dummy auth user (if not exists)
  const email = 'admin@midnightgilded.com'
  const password = 'password123'
  
  let { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (authError) {
    if (authError.message.includes('already registered')) {
      console.log('Auth user already exists, signing in...')
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      authData = data
    } else {
      throw authError
    }
  }

  const userId = authData.user.id
  console.log(`✅ Auth user ready: ${userId}`)

  // 2. Create a couple record
  const coupleData = {
    auth_user_id: userId,
    bride_name: 'Elias',
    groom_name: 'Judite',
    event_date: '2025-10-15T16:30:00.000Z',
    event_location: 'Quinta das Palmeiras',
    event_address: 'Estrada do Sol Nascente, 1234 - Vale dos Vinhedos, RS',
    map_url: 'https://maps.google.com',
    story: 'Tudo começou em uma tarde chuvosa de outono...',
    cover_photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop',
    message_template: 'Cada momento que compartilhamos nos trouxe até aqui. A presença de vocês neste dia não é apenas um detalhe, é a essência do que torna esta celebração completa. Mal podemos esperar para criar novas memórias juntos, envoltos em amor e alegria.',
  }

  const { data: couple, error: coupleError } = await supabase
    .from('couples')
    .upsert(coupleData, { onConflict: 'auth_user_id' })
    .select()
    .single()

  if (coupleError) throw coupleError
  console.log(`✅ Couple record created/updated: ${couple.id}`)

  // 3. Create dummy invites
  const invitesToCreate = [
    { couple_id: couple.id, code: 'MG-7A9B', guest_name: 'Família Silva e Oliveira', status: 'confirmado', type: 'fechado', max_guests: 4 },
    { couple_id: couple.id, code: 'MG-2X4F', guest_name: 'Dr. Roberto Almeida e Acompanhante', status: 'pendente', type: 'fechado', max_guests: 2 },
    { couple_id: couple.id, code: 'MG-9K1L', guest_name: 'Carlos Eduardo Mendes', status: 'recusado', type: 'liberal', max_guests: 1 },
    { couple_id: couple.id, code: 'MG-5P8Q', guest_name: 'Mariana Costa & Thiago Neves', status: 'confirmado', type: 'liberal', max_guests: 2 },
  ]

  for (const invite of invitesToCreate) {
    // Check if invite exists
    const { data: existing } = await supabase.from('invites').select('id').eq('code', invite.code).single()
    
    if (!existing) {
      const { error: inviteError } = await supabase.from('invites').insert(invite)
      if (inviteError) console.error('Error inserting invite:', inviteError)
      else console.log(`✅ Invite ${invite.code} created.`)
    } else {
      console.log(`ℹ️ Invite ${invite.code} already exists.`)
    }
  }

  console.log('🎉 Seed complete! You can login with admin@midnightgilded.com / password123')
}

seed().catch(console.error)
