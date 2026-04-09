/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    fontWeight: {
      thin: '100',
      hairline: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      'extra-bold': '800',
      black: '900',
    },
    extend: {
      colors: {
        Primary:"#34485c",
        Coral:"#FF4D72",
        Turquoise:"#19D3C5",
        Black:"#20262c",
        F3A153:"#F3A153",
        Yellow:"#ffc844",
        Fadedwhite:"#f4f6f8",
        Red:"#d72121",
        Green:"#68c23d",
        Link:"#447cd0",
        Gray:"#edf0ed",
        Gray2:"#D9DED9",
        Gray3: "#8F948F",
        Gray4:"#c1c1c1",
        Gray5:"#6c726c",
        808080:"#808080"
        // Border:"#d8ded8",
        // insidePlace:"#b0b3b3",
      },
      height: {
        '4': '12px',  // Retained from the first two configs
        '5': '20px',
        '14': '53px',
        '0.5': '0.5px',
        'screen': '100vh',
        '40':'40px',
        'xl':'223px',
      },
      width: {
        '97':'97px',
        '1170':'1218px',
        'full': '100%',
        '516':'516px',
        'md': '392px',
        'xl':"609px",
        'lg': '468px',
      },
      maxWidth: {
        'md': '192px',
      },
      spacing: {
        '3': '12px',  // Retained from the first two configs
        '4': '16px',
        '18': '18px',
        '5': '20px',
        '6': '24px',
        '7': '32px',  // Retained from the first two configs
        '10': '42px',
        '41': '41px',
        '98':'98px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '30px',
        
      },
      lineHeight: {
        '5': '19.5px',
        '5.5': '21px',
        '6': '22.5px',
        '7': '24px',
        '8': '30px',
        'xl': '60px',
      },
      fontSize: {
        '13': ['13px', '17.73px'],
        '12':['12px', '16.37px'],
        'XS': ['12px', '20px'],
        'XS2': ['14px', '19px'],
        '16-22':['16px','22px'],
        'XS3': ['18px', '20px'],
        'SM': ['20px', '27.28px'],
        // 'base': ['15px', '22.5px'],
        // 'lg': ['16px', '24px'],
        // '2lg': ['24px', '36px'],  // Retained from the first two configs
        // '2xl': ['40px', '60px'],
      },
      padding: {
        '4-12':'4px 12px',
        '4-16':'4px 16px',
        '10-8':'10px 8px',
        'es':'10px 16px',
        'xs':'10px 20px',
        '8-20':'8px 20px',
        'md':'12px 16px',
        'md2':'12px 24px',
        'md3': '16px 24px',
        'base': '24px',
        'xl':'8px 40px',
        '2xl': '12px 98px',

      },
      boxShadow: {
        'md': '0 4px 19px 0 rgba(52, 72, 92, 0.41)',
        'yellow':'0 12px 13.8px 0 #F3A15321',
        'lightYellow':'0 4px 6.9px 0 ##F3A1532B',
      },
      outline: {
        'Turquoise': '2px solid #19D3C5',
      },
      accentColor: {
        'accent': '#19D3C5',
      },
    },
  },
  plugins: [],
}