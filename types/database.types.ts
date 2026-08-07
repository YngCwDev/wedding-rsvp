export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      couples: {
        Row: {
          id: string
          auth_user_id: string
          bride_name: string
          groom_name: string
          story: string | null
          cover_photo_url: string | null
          gallery_urls: string[] | null
          event_date: string
          event_location: string
          event_address: string | null
          map_url: string | null
          message_template: string
          created_at: string | null
        }
        Insert: {
          id?: string
          auth_user_id: string
          bride_name: string
          groom_name: string
          story?: string | null
          cover_photo_url?: string | null
          gallery_urls?: string[] | null
          event_date: string
          event_location: string
          event_address?: string | null
          map_url?: string | null
          message_template: string
          created_at?: string | null
        }
        Update: {
          id?: string
          auth_user_id?: string
          bride_name?: string
          groom_name?: string
          story?: string | null
          cover_photo_url?: string | null
          gallery_urls?: string[] | null
          event_date?: string
          event_location?: string
          event_address?: string | null
          map_url?: string | null
          message_template?: string
          created_at?: string | null
        }
      }
      invites: {
        Row: {
          id: string
          couple_id: string
          code: string
          guest_name: string
          type: 'liberal' | 'fechado'
          max_guests: number | null
          status: 'pendente' | 'confirmado' | 'recusado'
          created_at: string | null
        }
        Insert: {
          id?: string
          couple_id: string
          code: string
          guest_name: string
          type: 'liberal' | 'fechado'
          max_guests?: number | null
          status?: 'pendente' | 'confirmado' | 'recusado'
          created_at?: string | null
        }
        Update: {
          id?: string
          couple_id?: string
          code?: string
          guest_name?: string
          type?: 'liberal' | 'fechado'
          max_guests?: number | null
          status?: 'pendente' | 'confirmado' | 'recusado'
          created_at?: string | null
        }
      }
      rsvps: {
        Row: {
          id: string
          invite_id: string
          confirmed: boolean
          num_guests: number
          dietary_notes: string | null
          message: string | null
          responded_at: string | null
        }
        Insert: {
          id?: string
          invite_id: string
          confirmed: boolean
          num_guests?: number
          dietary_notes?: string | null
          message?: string | null
          responded_at?: string | null
        }
        Update: {
          id?: string
          invite_id?: string
          confirmed?: boolean
          num_guests?: number
          dietary_notes?: string | null
          message?: string | null
          responded_at?: string | null
        }
      }
    }
    Views: {
      invite_stats: {
        Row: {
          couple_id: string
          total: number
          confirmados: number
          pendentes: number
          recusados: number
          total_pessoas_confirmadas: number
        }
      }
    }
    Functions: {
      get_invite_by_code: {
        Args: { invite_code: string }
        Returns: {
          id: string
          guest_name: string
          type: 'liberal' | 'fechado'
          max_guests: number | null
          status: 'pendente' | 'confirmado' | 'recusado'
          bride_name: string
          groom_name: string
          story: string | null
          cover_photo_url: string | null
          gallery_urls: string[] | null
          event_date: string
          event_location: string
          event_address: string | null
          map_url: string | null
          message_template: string
        }[]
      }
    }
  }
}
