export type MaterialSuggestion = {
  name: string
  category: string
  reason: string
  quantityHint: string
}

export function generateMaterialPlan(input: string): MaterialSuggestion[] {
  const text = input.toLowerCase()
  const suggestions: MaterialSuggestion[] = []

  function add(name: string, category: string, reason: string, quantityHint: string) {
    if (!suggestions.some((item) => item.name === name)) {
      suggestions.push({ name, category, reason, quantityHint })
    }
  }

  if (text.includes('daž') || text.includes('sien') || text.includes('lub')) {
    add('Giluminis gruntas', 'Gruntai', 'Prieš dažymą reikia paruošti paviršių.', '1L ~ 8–12 m² pagal pagrindą')
    add('Vidaus dažai', 'Dažai', 'Sienų/lubų galutiniam sluoksniui.', '1L ~ 7–10 m² vienam sluoksniui')
    add('Dažymo juosta', 'Įrankiai', 'Apsaugai ir lygioms linijoms.', 'Pagal perimetrą')
    add('Voleliai ir teptukai', 'Įrankiai', 'Dažymo darbams.', 'Pagal brigados dydį')
  }

  if (text.includes('glaist') || text.includes('lyg') || text.includes('nelyg')) {
    add('Lengvas glaistas', 'Glaistai', 'Paviršiaus lyginimui prieš dažymą.', '20kg ~ 20–40 m² pagal sluoksnį')
    add('Šlifavimo popierius / abrazyvai', 'Abrazyvai', 'Glaisto šlifavimui.', 'P80–P240 pagal etapą')
    add('Gruntas po glaistymo', 'Gruntai', 'Suriša dulkes ir pagerina dažų sukibimą.', '1L ~ 8–12 m²')
  }

  if (text.includes('lang') || text.includes('dur')) {
    add('Montavimo putos PRO', 'Putos', 'Langų/durų sandarinimui.', '1 balionas ~ 1–3 langai pagal tarpą')
    add('Silikonas / hermetikas', 'Chemija', 'Siūlių sandarinimui.', 'Pagal siūlių metrus')
    add('Garų izoliacinė juosta', 'Sandarinimas', 'Sandariam montavimui.', 'Pagal langų perimetrą')
  }

  if (text.includes('med') || text.includes('restaur') || text.includes('fasad')) {
    add('Medienos impregnantas', 'Mediena', 'Medienos apsaugai nuo drėgmės.', '1L ~ 8–12 m²')
    add('Medienos glaistas', 'Mediena', 'Įtrūkimų ir defektų užtaisymui.', 'Pagal defektus')
    add('Šlifavimo diskai medienai', 'Abrazyvai', 'Senų sluoksnių nuėmimui ir paruošimui.', 'P40–P180')
  }

  if (text.includes('fasad') || text.includes('lauko')) {
    add('Fasadinis gruntas', 'Gruntai', 'Lauko pagrindo paruošimui.', '1L ~ 6–10 m²')
    add('Fasadiniai dažai', 'Dažai', 'Atsparumui oro sąlygoms.', '1L ~ 6–9 m²')
    add('Apsauginė plėvelė', 'Apsauga', 'Langų, durų ir aplinkos apsaugai.', 'Pagal plotą')
  }

  if (!suggestions.length) {
    add('Objekto medžiagų analizė', 'B2B', 'Reikia daugiau informacijos apie darbų tipą.', 'Įkelkite sąrašą arba aprašymą')
  }

  return suggestions
}

export function generateProductDescription(name: string, category: string, features: string) {
  const cleanName = name || 'Produktas'
  const cleanCategory = category || 'Statybinės medžiagos'
  const cleanFeatures = features || 'profesionaliam naudojimui'

  return `${cleanName} – ${cleanCategory.toLowerCase()} kategorijos produktas, skirtas profesionaliems statybos ir remonto darbams. Produktas tinka ${cleanFeatures}. Rekomenduojama naudoti pagal gamintojo techninį aprašymą ir pasirinkti kiekį pagal objekto apimtį. Dėl didmeninių kiekių ir B2B kainos galima pateikti atskirą užklausą.`
}
