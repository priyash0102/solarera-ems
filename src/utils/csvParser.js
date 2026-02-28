
import Papa from 'papaparse'

export function parseCSV(filePath) {
  return new Promise((resolve, reject) => {
    Papa.parse(filePath, {
      download: true,
      header: true,
      complete: (results) => resolve(results.data),
      error: (err) => reject(err),
    })
  })
}
