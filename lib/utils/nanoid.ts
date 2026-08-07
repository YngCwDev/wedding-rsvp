import { customAlphabet } from 'nanoid'

// We use an alphabet without ambiguous characters (like 0/O, 1/I/l)
const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
export const generateInviteCode = customAlphabet(alphabet, 8)
