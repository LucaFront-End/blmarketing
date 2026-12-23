import { strToU8, zipSync } from 'fflate'
import { publicOrigin, href, title } from '../src/pages/routes.js'
import { studyCSV, studyDate, studyRows } from '../src/pages/studyData.js'
import { findings, pairedFinding } from '../src/pages/studyFindings.js'
import { studyCitation, studyLimits, studyUsage } from '../src/pages/studyUsage.js'
import { csv } from '../src/tools/csv.js'

function report(study, en) {
  const { id, rows, districts, labels, totals } = study
  const { finding, method, rules, disclosure } = findings(study, en)
  const pair = pairedFinding(id, rows, en)
  const url = publicOrigin + href(id, en)
  const t = (es, eng) => en ? eng : es
  const section = (heading, ...lines) => [heading, ...lines].join('\r\n')
  const local = districts.map(district => {
    const sample = rows.filter(row => row.district === district)
    return district + ' · ' + pairedFinding(id, sample, en).hits + '/' + sample.length
  })

  const parts = [
    section(title(id, en).split(' | ')[0], 'BL Marketing · Buenos Aires · ' + studyDate),
    finding,
    section(t('Resultados', 'Results'),
      ...labels.map((label, i) => label[+en] + ' · ' + totals[i] + '/' + rows.length)),
    section(t('En la misma página', 'On the same page') + ' · ' + pair.label,
      t('Total', 'Overall') + ' · ' + pair.hits + '/' + rows.length, ...local,
      t('Cada cifra cuenta las páginas donde verificamos ambas señales. Las categorías se superponen.',
        'Each figure counts pages where we verified both signals. Categories overlap.')),
    section(t('Cómo lo medimos', 'Method'), method),
    ...labels.map((label, i) => label[+en] + '. ' + rules[i]),
    section(t('Límites del estudio', 'Limitations'), studyLimits(en)),
    disclosure,
    section(t('Referencia para citar', 'Suggested citation'), studyCitation(study, en)),
    section(t('Fichas y fuentes', 'Records and sources'), url + '#fuentes'),
    section(t('Método', 'Method online'), url + '#metodo'),
    section(t('Uso de los datos', 'Data use'), publicOrigin + studyUsage(en).path),
  ]
  return '\uFEFF' + parts.filter(Boolean).join('\r\n\r\n') + '\r\n'
}

// Build both downloads from the same CSV, without reading any local files.
export function studyDownload(study, en) {
  const name = studyCSV(study.id, en).split('/').at(-1)
  const data = csv(studyRows(study.id, en), en)
  const zip = zipSync({
    [name]: strToU8(data),
    [name.replace(/\.csv$/, '.txt')]: strToU8(report(study, en)),
  }, { mtime: new Date(studyDate + 'T00:00:00') })
  return { data, zip }
}
