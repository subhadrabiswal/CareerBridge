export const DISTRICTS = {
  Cuttack: ['Buxi Bazar', 'Badambadi', 'Link Road', 'Jobra', 'Choudhury Bazar'],
  Bhubaneswar: ['Patia', 'Nayapalli', 'Saheed Nagar', 'Jaydev Vihar', 'Chandrasekharpur'],
  Dhenkanal: ['Kunjakanta', 'Kamakhyanagar', 'Bhuban', 'Gondia', 'Hindol'],
  Nayagarh: ['Nayagarh Town', 'Odagaon', 'Ranpur', 'Khandapada', 'Daspalla'],
  Angul: ['Angul Town', 'Talcher', 'Athamallik', 'Chhendipada', 'Pallahara'],
  Sambalpur: ['Burla', 'Ainthapali', 'Dhanupali', 'Modipara', 'Jyoti Vihar'],
  Balasore: ['Balasore Town', 'Remuna', 'Soro', 'Nilagiri', 'Jaleswar'],
  Bhadrak: ['Bhadrak Town', 'Chandbali', 'Basudevpur', 'Dhamnagar', 'Tihidi'],
}

export function getDistrictDisplayLabel(district, tCity) {
  if (district === 'Bhubaneswar') {
    const translated = tCity ? tCity('Bhubaneswar') : 'Bhubaneswar'
    return translated === 'Bhubaneswar' ? 'Bhubaneswar (Khordha)' : `${translated} (Khordha)`
  }
  return tCity ? tCity(district) : district
}





/*
  FILE: Static map of the 8 supported Odisha districts and their 5 areas each.
  CONTAINS: DISTRICTS dictionary and getDistrictDisplayLabel helper formatting Bhubaneswar as Bhubaneswar (Khordha).
  IMPORTS FROM: None.
  USED BY: src/pages/Register.jsx, src/pages/student/FindTutor.jsx, src/components/TutorCard.jsx, src/pages/tutor/Dashboard.jsx, src/pages/admin/TutorApproval.jsx.
*/

