const day = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' })
const dayAndTime = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export const formatDate = (date) => day.format(new Date(date))
export const formatDateTime = (date) => dayAndTime.format(new Date(date))
