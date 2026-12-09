import type { ScanResult } from './types'

export const RESULTS: ScanResult[] = [
  { name: 'Minor cut', sev: 'low', label: 'Low', steps: ['Wash your hands with soap.', 'Press a clean cloth on the cut for 5 minutes.', 'Rinse gently with clean running water.', 'Apply antiseptic and cover with a sterile bandage.', 'Change the bandage daily and watch for redness or pus.'] },
  { name: 'First-degree burn', sev: 'mod', label: 'Moderate', steps: ['Cool under cool running water for 10–20 minutes.', 'Remove rings or tight items near the burn.', 'Do not apply ice, butter or toothpaste.', 'Cover loosely with a clean, non-stick dressing.', 'See a doctor if larger than your palm.'] },
  { name: 'Bruise or swelling', sev: 'low', label: 'Low', steps: ['Rest the area.', 'Apply a cold pack wrapped in cloth for 15 minutes.', 'Raise the injured area above heart level.', 'See a doctor if you cannot move it.'] },
  { name: 'Deep wound', sev: 'high', label: 'High', steps: ['Call 112 or go to the nearest hospital.', 'Press firmly on the wound with clean cloth.', 'Keep the person still and the wound raised.', 'Do not remove objects stuck in the wound.'] },
]

export const KB: { re: RegExp; reply: string }[] = [
  { re: /chest|heart attack|breath/, reply: 'Chest pain or trouble breathing can be serious. Call 112 now and sit upright.' },
  { re: /fever|temperature/, reply: 'Rest, drink fluids and take paracetamol as per the label. See a doctor if fever lasts over 3 days.' },
  { re: /head/, reply: 'Rest in a quiet room and drink water. Seek urgent help if sudden and severe, or with vomiting or confusion.' },
  { re: /cough|cold|throat/, reply: 'Drink warm fluids and rest. See a doctor if cough lasts over 2 weeks.' },
  { re: /stomach|vomit|diarr/, reply: 'Sip oral rehydration solution often. See a doctor if there is blood or severe pain.' },
  { re: /dizz|faint/, reply: 'Sit or lie down and drink water. Get help if it keeps happening.' },
]

export const AID: [string, string[]][] = [
  ['CPR (adult)', ['Call 112 and send someone for an AED.', 'Place the heel of your hand on the centre of the chest.', 'Push hard and fast, 5–6 cm deep, 100–120 times a minute.', 'Continue until help arrives.']],
  ['Choking', ['Ask "Are you choking?" If they cannot speak or cough, act.', 'Give 5 back blows between the shoulder blades.', 'Give 5 abdominal thrusts and repeat.', 'Call 112 if they pass out.']],
  ['Burns', ['Cool under running water for 10–20 minutes.', 'Do not use ice or ointments.', 'Cover loosely with a clean dressing.']],
  ['Severe bleeding', ['Press firmly with a clean cloth.', 'Add more cloth on top if soaked.', 'Raise the limb and call 112.']],
  ['Fracture', ['Keep the area still.', 'Support it with a splint or sling.', 'Apply a cold pack wrapped in cloth.', 'Get medical help.']],
  ['Nosebleed', ['Sit up and lean forward.', 'Pinch the soft part of the nose for 10 minutes.', 'Seek help if over 20 minutes.']],
]

export const HR_WEEK = [74, 78, 72, 80, 76, 82, 76]
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
