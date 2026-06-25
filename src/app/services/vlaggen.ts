const landCodes: Record<string, string> = {
  'Algeria': 'DZ',
  'Angola': 'AO',
  'Argentina': 'AR',
  'Australia': 'AU',
  'Austria': 'AT',
  'Belgium': 'BE',
  'Bolivia': 'BO',
  'Bosnia and Herzegovina': 'BA',
  'Brazil': 'BR',
  'Bulgaria': 'BG',
  'Cameroon': 'CM',
  'Canada': 'CA',
  'Chile': 'CL',
  'China PR': 'CN',
  'Colombia': 'CO',
  'Costa Rica': 'CR',
  'Croatia': 'HR',
  'Cuba': 'CU',
  'Czech Republic': 'CZ',
  'Denmark': 'DK',
  'Ecuador': 'EC',
  'England': 'GB',
  'France': 'FR',
  'Germany': 'DE',
  'Germany FR': 'DE',
  'Ghana': 'GH',
  'Greece': 'GR',
  'Haiti': 'HT',
  'Honduras': 'HN',
  'Hungary': 'HU',
  'Iran': 'IR',
  'IR Iran': 'IR',
  'Iraq': 'IQ',
  'Italy': 'IT',
  'Jamaica': 'JM',
  'Japan': 'JP',
  'Korea DPR': 'KP',
  'Korea Republic': 'KR',
  'Mexico': 'MX',
  'Morocco': 'MA',
  'Netherlands': 'NL',
  'New Zealand': 'NZ',
  'Nigeria': 'NG',
  'Northern Ireland': 'GB',
  'Norway': 'NO',
  'Paraguay': 'PY',
  'Peru': 'PE',
  'Poland': 'PL',
  'Portugal': 'PT',
  'Republic of Ireland': 'IE',
  'Romania': 'RO',
  'Russia': 'RU',
  'Saudi Arabia': 'SA',
  'Scotland': 'GB',
  'Senegal': 'SN',
  'Serbia': 'RS',
  'Slovakia': 'SK',
  'Slovenia': 'SI',
  'South Africa': 'ZA',
  'Spain': 'ES',
  'Sweden': 'SE',
  'Switzerland': 'CH',
  'Togo': 'TG',
  'Trinidad and Tobago': 'TT',
  'Tunisia': 'TN',
  'Turkey': 'TR',
  'Ukraine': 'UA',
  'United Arab Emirates': 'AE',
  'Uruguay': 'UY',
  'USA': 'US',
  'Wales': 'GB'
};

function maakSchoon(naam: string): string {
  return naam.replace('rn">', '').trim();
}

export function vlagUrl(landnaam: string | null | undefined, grootte: 32 | 64 = 64): string | null {
  if (!landnaam) {
    return null;
  }
  const code = landCodes[maakSchoon(landnaam)];
  if (!code) {
    return null;
  }
  return `https://flagsapi.com/${code}/flat/${grootte}.png`;
}
