const fs = require("fs");
const path = require("path");

const folders = [

"public",
"public/images",
"public/images/logo",
"public/images/hero",
"public/images/team",
"public/images/practice",
"public/images/testimonials",
"public/images/resources",
"public/images/icons",

"public/locales",
"public/locales/en",
"public/locales/pt",
"public/locales/es",

"src",

"src/app",

"src/assets",

"src/config",

"src/constants",

"src/context",

"src/data",

"src/forms",

"src/hooks",

"src/i18n",

"src/layouts",

"src/lib",

"src/pages",

"src/pages/home",
"src/pages/about",
"src/pages/contact",
"src/pages/practice-areas",
"src/pages/team",
"src/pages/testimonials",
"src/pages/resources",

"src/components",

"src/components/layout",
"src/components/navigation",
"src/components/footer",
"src/components/buttons",
"src/components/cards",
"src/components/forms",
"src/components/common",

"src/components/home",
"src/components/about",
"src/components/contact",
"src/components/team",
"src/components/practice",
"src/components/resources",
"src/components/testimonials",

"src/routes",

"src/services",

"src/seo",

"src/styles",

"src/types",

"src/utils"

];

folders.forEach(folder=>{
fs.mkdirSync(path.join(__dirname,folder),{recursive:true});
});

console.log("");
console.log("=======================================");
console.log(" VOGLER LAW PROJECT STRUCTURE CREATED ");
console.log("=======================================");
console.log("");
console.log("Folders:",folders.length);