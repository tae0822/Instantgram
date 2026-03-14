import TimeAgo from 'javascript-time-ago';
import en from 'javascript-time-ago/locale/en.json'

TimeAgo.addDefaultLocale(en)
const timeAgo = new TimeAgo('en')

export function parseDate(date: string) {
//   return format(date);


  return timeAgo.format(new Date(date))
}
