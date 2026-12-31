// Validation for both demo forms. Values stay in React state: nothing is stored or sent.
export const rules = {
  name: (v) => (v.trim().length < 2 ? 'Enter a name, so we know how to address you.' : ''),
  email: (v) => (!v.trim() ? 'Enter an email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Check the email address. It should look like name@example.com.'),
  phone: (v) => {
    const digits = v.replace(/\D/g, '')
    if (!digits) return 'Enter a phone number.'
    return /^[+\d\s().-]+$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15 ? '' : 'Check the phone number. Use 7 to 15 digits.'
  },
  treatment: (v) => (v ? '' : 'Choose a treatment, or “Not sure yet”.'),
  date: (v) => (v ? '' : 'Choose a day.'),
  time: (v) => (v ? '' : 'Choose a time.'),
  topic: (v) => (v.trim().length < 5 ? 'Write a short message.' : ''),
}

export const check = (values, keys) =>
  Object.fromEntries(keys.map((k) => [k, rules[k](values[k] ?? '')]).filter(([, m]) => m))
