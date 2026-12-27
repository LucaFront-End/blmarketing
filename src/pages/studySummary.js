import { studyData, studyCSV, studyDate, count } from './studyData.js'
import { studyUsage } from './studyUsage.js'

// The router needs the dataset schema on every page. Only the Observatory
// needs the individual records. Vite serializes this summary at build time.
const languages = [false, true]
const summarize = rows => ({ n: rows.length, counts: count(rows) })

export const studySummary = {
  date: studyDate,
  licenses: languages.map(studyUsage),
  studies: Object.fromEntries(Object.entries(studyData).map(([id, study]) => [id, {
    districts: study.districts,
    labels: study.labels,
    csv: languages.map(en => studyCSV(id, en)),
    sample: summarize(study.rows),
    byDistrict: Object.fromEntries(study.districts.map(district => [
      district, summarize(study.rows.filter(row => row.district === district)),
    ])),
  }])),
}
