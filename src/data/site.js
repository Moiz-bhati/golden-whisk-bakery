export const site={name:'The Golden Whisk',tagline:'A Little Taste of Happiness.',
whatsapp:'923341608186', // PLACEHOLDER: replace with the client's number, digits only
phone:'+92 334 1608186',email:'Devora@example.com',address:'Shop address placeholder, your city',
hours:['Monday to Saturday: 8am to 10pm','Sunday: 9am to 9pm'],
social:{Instagram:'https://instagram.com',Facebook:'https://facebook.com'},
mapEmbed:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13282.558955674333!2d73.07315545!3d33.6664955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df9544389abb3f%3A0x8ea6e9c4c6afe851!2sI-8%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1797338252010!5m2!1sen!2s', // paste a Google Maps embed URL
portfolioUrl:'https://devora-technologis.vercel.app/'}; // your Devora portfolio
export const wa=text=>window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,'_blank','noopener');