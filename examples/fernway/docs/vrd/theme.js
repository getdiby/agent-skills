// Fernway's look for every VRD, read once from its design system. Put it into every VRD of the project:
// node <vrd skill>/scripts/vrd.mjs sync docs/vrd/*.html --theme docs/vrd/theme.js
const THEME={
  source:"app/globals.css, components/ui/button.tsx and card.tsx, the iOS AccentColor and Android colors.xml",
  app:{name:"Fernway",mark:"F"},
  font:{family:'"Nunito",ui-rounded,system-ui,sans-serif',url:"https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap",heading:800},
  radius:{control:12,button:999,card:24},
  space:4,
  color:{
    light:{bg:"#fbfaf5",card:"#ffffff",surface:"#eef1e6",text:"#1d2b22",muted:"#5d6b60",line:"#dde3d3",primary:"#2f7d4f",onPrimary:"#ffffff",ok:"#2f7d4f",warn:"#b86e00",bad:"#c2410c"},
    dark:{bg:"#0f1611",card:"#18221b",surface:"#1f2b22",text:"#e9f0e6",muted:"#9fb0a2",line:"#2a382e",primary:"#6fcf8f",onPrimary:"#0d1f13",ok:"#6fcf8f",warn:"#f0b24a",bad:"#f2875c"}},
  nav:{web:["Home","Plants","Sitters","Settings"],ios:["Home","Plants","Feed","Profile"],android:["Home","Plants","Feed","Profile"]},
  web:{},
  ios:{},
  android:{},
  css:`.ours .a-btn{min-height:44px;padding-inline:20px;font-weight:700}
.ours .a-card{border:0;padding:16px;box-shadow:0 1px 2px rgba(0,0,0,.06)}`,
  ui:{}
};
