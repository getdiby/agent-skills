// Lunchbell's look for every VRD, read once from its design system. Put it into every VRD of the project:
// node <vrd skill>/scripts/vrd.mjs sync docs/vrd/*.html --theme docs/vrd/theme.js
const THEME={
  source:"app/globals.css, components/ui/button.tsx, components/ui/card.tsx, ios/Lunchbell/Assets.xcassets/AccentColor.colorset/Contents.json, android/app/src/main/res/values/colors.xml, android/app/src/main/java/example/lunchbell/ui/theme/Theme.kt",
  app:{name:"Lunchbell",mark:"L"},
  font:{family:'"Manrope",system-ui,sans-serif',url:"https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap",heading:800},
  radius:{control:10,button:12,card:16},
  space:4,
  color:{
    light:{bg:"#fff8f2",card:"#ffffff",surface:"#fbede3",text:"#1f1a17",muted:"#7a6a60",line:"#f0e0d4",primary:"#c9461d",onPrimary:"#ffffff",ok:"#2e7d4f",warn:"#b86e00",bad:"#b3261e"},
    dark:{bg:"#17120f",card:"#221b17",surface:"#2b221d",text:"#f7eee8",muted:"#b5a69c",line:"#3a2f28",primary:"#ff7a5c",onPrimary:"#1a0e0a",ok:"#5cc48a",warn:"#f2b34c",bad:"#f07a6e"}},
  nav:{web:["Restaurants","Orders","Account"],ios:["Home","Search","Orders","Account"],android:["Home","Search","Orders","Account"]},
  web:{},
  ios:{},
  android:{radius:{button:999}},
  css:`.ours .a-btn{min-height:44px;padding-inline:20px;font-weight:700}
.ours .a-card{border:0;padding:16px;box-shadow:0 1px 3px rgba(60,30,10,.08)}`,
  ui:{}
};
