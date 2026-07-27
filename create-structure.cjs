const fs = require("fs");
const path = require("path");

const folders = [
  "public",
  "public/images",
  "public/images/logo",
  "public/images/team",
  "public/images/practice",
  "public/images/icons",
  "public/locales",
  "public/locales/en",
  "public/locales/pt",
  "public/locales/es",

  "src",
  "src/app",
  "src/assets",
  "src/components",
  "src/components/common",
  "src/components/layout",
  "src/components/ui",
  "src/components/home",
  "src/components/about",
  "src/components/contact",
  "src/components/practice",
  "src/components/team",
  "src/components/testimonials",
  "src/components/resources",

  "src/pages",

  "src/layouts",

  "src/routes",

  "src/hooks",

  "src/context",

  "src/services",

  "src/utils",

  "src/lib",

  "src/styles",

  "src/types",

  "src/constants",

  "src/data",

  "src/i18n",

  "src/seo",

  "src/config",

  "src/forms"
];

folders.forEach(folder => {
    fs.mkdirSync(path.join(__dirname, folder), { recursive: true });
});

const files = [

"src/main.tsx",
"src/App.tsx",

"src/routes/router.tsx",

"src/layouts/MainLayout.tsx",

"src/styles/globals.css",

"src/styles/theme.css",

"src/styles/animations.css",

"src/config/site.ts",

"src/config/navigation.ts",

"src/config/theme.ts",

"src/i18n/index.ts",

"src/seo/defaultSeo.ts",

"src/context/LanguageContext.tsx",

"src/services/formspree.ts",

"src/utils/helpers.ts",

"src/hooks/useLanguage.ts",

"src/types/index.ts",

"src/data/navigation.ts",

"src/constants/colors.ts"

];

files.forEach(file => {

const full = path.join(__dirname,file);

if(!fs.existsSync(full)){
fs.writeFileSync(full,"");
}

});

console.log("");

console.log("===================================");

console.log(" Vogler Project Structure Created ");

console.log("===================================");

console.log("");