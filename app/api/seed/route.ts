import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: 'Missing Supabase env vars' }, { status: 500 })
  }

  const supabase = createClient(supabaseUrl, supabaseKey)

  try {
    const email = 'admin@midnightgilded.com'
    const password = 'password123'
    
    let { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (authError && authError.message.includes('already registered')) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      authData = data
    } else if (authError) {
      throw authError
    }

    const userId = authData.user?.id
    if (!userId) throw new Error('No user ID found')

    const coupleData = {
      auth_user_id: userId,
      bride_name: 'Elias',
      groom_name: 'Judite',
      event_date: '2025-10-15T16:30:00.000Z',
      event_location: 'Quinta das Palmeiras',
      event_address: 'Estrada do Sol Nascente, 1234 - Vale dos Vinhedos, RS',
      map_url: 'https://maps.google.com',
      story: 'Tudo começou em uma tarde chuvosa de outono, onde o acaso nos colocou no mesmo café, no mesmo instante. Entre olhares trocados sobre livros abertos e xícaras fumegantes, o mundo ao redor pareceu desacelerar.\n\nO que se seguiu foram anos de cumplicidade, risos compartilhados e o crescimento de um amor que se tornou nosso porto seguro. Agora, estamos prontos para escrever o próximo capítulo, juntos, e queremos que você faça parte deste momento.',
      cover_photo_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop',
      message_template: 'Cada momento que compartilhamos nos trouxe até aqui. A presença de vocês neste dia não é apenas um detalhe, é a essência do que torna esta celebração completa. Mal podemos esperar para criar novas memórias juntos, envoltos em amor e alegria.',
    }

    const { data: couple, error: coupleError } = await supabase
      .from('couples')
      .upsert(coupleData, { onConflict: 'auth_user_id' })
      .select()
      .single()

    if (coupleError) throw coupleError

    const invitesToCreate = [
      { couple_id: couple.id, code: 'MG-7A9B', guest_name: 'Família Silva e Oliveira', status: 'confirmado', type: 'fechado', max_guests: 4 },
      { couple_id: couple.id, code: 'MG-2X4F', guest_name: 'Dr. Roberto Almeida e Acompanhante', status: 'pendente', type: 'fechado', max_guests: 2 },
      { couple_id: couple.id, code: 'MG-9K1L', guest_name: 'Carlos Eduardo Mendes', status: 'recusado', type: 'liberal', max_guests: 1 },
      { couple_id: couple.id, code: 'MG-5P8Q', guest_name: 'Mariana Costa & Thiago Neves', status: 'confirmado', type: 'liberal', max_guests: 2 },
    ]

    const results = []
    for (const invite of invitesToCreate) {
      const { data: existing } = await supabase.from('invites').select('id').eq('code', invite.code).single()
      if (!existing) {
        const { error: inviteError } = await supabase.from('invites').insert(invite)
        if (inviteError) results.push({ code: invite.code, error: inviteError })
        else results.push({ code: invite.code, status: 'created' })
      } else {
        results.push({ code: invite.code, status: 'exists' })
      }
    }

    return NextResponse.json({ success: true, coupleId: couple.id, results })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
