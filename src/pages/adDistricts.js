import { restaurantDistrictRows } from './studyUsage.js'

// The production bundle only needs these eight totals, not the individual records.
export const adDistricts = restaurantDistrictRows(false).slice(1).map(row => ({
  name: row[1],
  total: row[2],
  chat: row[7],
  booking: row[8],
  anchor: row[11].slice(row[11].indexOf('#')),
}))
